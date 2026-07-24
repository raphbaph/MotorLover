import {
  dossierRevisionSchema,
  persistenceEventSchema,
  publicationVersionSchema,
  PersistenceConflictError,
  type DossierIdentity,
  type DossierRepository,
  type DossierRevision,
  type PersistenceEvent,
  type PersistenceSnapshot,
  type PostgresDatabase,
  type PostgresExecutor,
  type PublicationInput,
  type PublicationVersion,
  type StagingRevisionInput,
} from "./contracts";

type RevisionRow = {
  id: string;
  dossier_id: string;
  revision: number;
  workflow_state: DossierRevision["workflowState"];
  snapshot: unknown;
  created_by: string;
  created_at: string | Date;
};

type EventRow = {
  id: string;
  dossier_id: string;
  from_state: PersistenceEvent["from"] | null;
  to_state: PersistenceEvent["to"];
  actor_id: string;
  actor_display_name: string;
  actor_role: PersistenceEvent["actor"]["role"];
  reason: string;
  occurred_at: string | Date;
};

type PublicationRow = {
  id: string;
  dossier_id: string;
  revision_id: string;
  version: number;
  snapshot: unknown;
  published_by: string;
  published_at: string | Date;
  rollback_of_version: number | null;
  is_current: boolean;
};

const copy = <T>(value: T): T => structuredClone(value);
const timestamp = (value: string | Date) => (value instanceof Date ? value.toISOString() : value);

const revisionFromRow = (row: RevisionRow) => dossierRevisionSchema.parse({
  id: row.id,
  dossierId: row.dossier_id,
  revision: row.revision,
  workflowState: row.workflow_state,
  snapshot: row.snapshot,
  createdBy: row.created_by,
  createdAt: timestamp(row.created_at),
});

const eventFromRow = (row: EventRow) => persistenceEventSchema.parse({
  id: row.id,
  dossierId: row.dossier_id,
  subjectId: row.dossier_id,
  ...(row.from_state ? { from: row.from_state } : {}),
  to: row.to_state,
  actor: {
    id: row.actor_id,
    displayName: row.actor_display_name,
    role: row.actor_role,
  },
  at: timestamp(row.occurred_at),
  reason: row.reason,
});

const publicationFromRow = (row: PublicationRow) => publicationVersionSchema.parse({
  id: row.id,
  dossierId: row.dossier_id,
  revisionId: row.revision_id,
  version: row.version,
  snapshot: row.snapshot,
  publishedBy: row.published_by,
  publishedAt: timestamp(row.published_at),
  ...(row.rollback_of_version === null ? {} : { rollbackOfVersion: row.rollback_of_version }),
  isCurrent: row.is_current,
});

const ensureDossierExists = async (executor: PostgresExecutor, dossierId: string) => {
  const result = await executor.query<{ id: string }>(
    "SELECT id FROM motorlover_dossiers WHERE id = $1 FOR UPDATE",
    [dossierId],
  );
  if (!result.rows[0]) {
    throw new PersistenceConflictError(`Dossier ${dossierId} is not registered.`);
  }
};

export class PostgresDossierRepository implements DossierRepository {
  constructor(private readonly database: PostgresDatabase) {}

  async ensureDossier(input: DossierIdentity): Promise<void> {
    await this.database.transaction(async (executor) => {
      await executor.query(
        `INSERT INTO motorlover_dossiers
          (id, subject_entity_id, slug, title, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (id) DO UPDATE SET
           subject_entity_id = EXCLUDED.subject_entity_id,
           slug = EXCLUDED.slug,
           title = EXCLUDED.title,
           updated_at = EXCLUDED.updated_at`,
        [input.id, input.subjectEntityId, input.slug, input.title, input.createdAt, input.updatedAt],
      );
    });
  }

  async saveStagingRevision(input: StagingRevisionInput): Promise<DossierRevision> {
    const revision = dossierRevisionSchema.parse({
      id: input.id ?? `${input.dossierId}-revision-${input.revision}`,
      dossierId: input.dossierId,
      revision: input.revision,
      workflowState: input.workflowState,
      snapshot: copy(input.snapshot),
      createdBy: input.createdBy,
      createdAt: input.createdAt,
    });
    const event = persistenceEventSchema.parse({ ...input.event, dossierId: input.dossierId });

    return this.database.transaction(async (executor) => {
      await ensureDossierExists(executor, input.dossierId);
      const latest = await executor.query<{ revision: number }>(
        `SELECT revision FROM motorlover_dossier_revisions
         WHERE dossier_id = $1 ORDER BY revision DESC LIMIT 1`,
        [input.dossierId],
      );
      const expectedRevision = (latest.rows[0]?.revision ?? 0) + 1;
      if (input.revision !== expectedRevision) {
        throw new PersistenceConflictError(
          `Expected revision ${expectedRevision} for ${input.dossierId}, received ${input.revision}.`,
        );
      }
      if (event.subjectId !== input.dossierId || event.to !== input.workflowState) {
        throw new PersistenceConflictError("Staging revision state must match the workflow event destination.");
      }

      await executor.query(
        `INSERT INTO motorlover_dossier_revisions
          (id, dossier_id, revision, workflow_state, snapshot, created_by, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [revision.id, revision.dossierId, revision.revision, revision.workflowState, revision.snapshot, revision.createdBy, revision.createdAt],
      );
      await executor.query(
        `INSERT INTO motorlover_workflow_events
          (id, dossier_id, from_state, to_state, actor_id, actor_display_name, actor_role, reason, occurred_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [event.id, input.dossierId, event.from ?? null, event.to, event.actor.id, event.actor.displayName, event.actor.role, event.reason, event.at],
      );
      return copy(revision);
    });
  }

  async publish(input: PublicationInput): Promise<PublicationVersion> {
    return this.database.transaction(async (executor) => {
      await ensureDossierExists(executor, input.dossierId);
      const revisionResult = await executor.query<RevisionRow>(
        `SELECT id, dossier_id, revision, workflow_state, snapshot, created_by, created_at
         FROM motorlover_dossier_revisions
         WHERE id = $1 AND dossier_id = $2 FOR UPDATE`,
        [input.revisionId, input.dossierId],
      );
      const revision = revisionResult.rows[0];
      if (!revision) {
        throw new PersistenceConflictError(`Cannot publish missing staging revision ${input.revisionId}.`);
      }
      if (revision.workflow_state !== "published") {
        throw new PersistenceConflictError("Only a published workflow revision can become public.");
      }

      const latest = await executor.query<{ version: number }>(
        `SELECT version FROM motorlover_publication_versions
         WHERE dossier_id = $1 ORDER BY version DESC LIMIT 1`,
        [input.dossierId],
      );
      const publication = publicationVersionSchema.parse({
        id: input.id ?? `${input.dossierId}-publication-${(latest.rows[0]?.version ?? 0) + 1}`,
        dossierId: input.dossierId,
        revisionId: input.revisionId,
        version: (latest.rows[0]?.version ?? 0) + 1,
        snapshot: copy(input.snapshot),
        publishedBy: input.publishedBy,
        publishedAt: input.publishedAt,
        ...(input.rollbackOfVersion !== undefined ? { rollbackOfVersion: input.rollbackOfVersion } : {}),
        isCurrent: true,
      });
      await executor.query(
        "UPDATE motorlover_publication_versions SET is_current = FALSE WHERE dossier_id = $1 AND is_current = TRUE",
        [input.dossierId],
      );
      await executor.query(
        `INSERT INTO motorlover_publication_versions
          (id, dossier_id, revision_id, version, snapshot, published_by, published_at, rollback_of_version, is_current)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, TRUE)`,
        [publication.id, publication.dossierId, publication.revisionId, publication.version, publication.snapshot, publication.publishedBy, publication.publishedAt, publication.rollbackOfVersion ?? null],
      );
      return copy(publication);
    });
  }

  async rollback(dossierId: string, version: number, publishedBy: string, publishedAt: string): Promise<PublicationVersion> {
    return this.database.transaction(async (executor) => {
      await ensureDossierExists(executor, dossierId);
      const targetResult = await executor.query<PublicationRow>(
        `SELECT id, dossier_id, revision_id, version, snapshot, published_by, published_at, rollback_of_version, is_current
         FROM motorlover_publication_versions
         WHERE dossier_id = $1 AND version = $2 FOR UPDATE`,
        [dossierId, version],
      );
      const target = targetResult.rows[0];
      if (!target) throw new PersistenceConflictError(`Cannot rollback missing publication version ${version}.`);

      const latest = await executor.query<{ version: number }>(
        `SELECT version FROM motorlover_publication_versions
         WHERE dossier_id = $1 ORDER BY version DESC LIMIT 1`,
        [dossierId],
      );
      const publication = publicationVersionSchema.parse({
        id: `${dossierId}-publication-${(latest.rows[0]?.version ?? 0) + 1}`,
        dossierId,
        revisionId: target.revision_id,
        version: (latest.rows[0]?.version ?? 0) + 1,
        snapshot: copy(target.snapshot),
        publishedBy,
        publishedAt,
        rollbackOfVersion: version,
        isCurrent: true,
      });
      await executor.query(
        "UPDATE motorlover_publication_versions SET is_current = FALSE WHERE dossier_id = $1 AND is_current = TRUE",
        [dossierId],
      );
      await executor.query(
        `INSERT INTO motorlover_publication_versions
          (id, dossier_id, revision_id, version, snapshot, published_by, published_at, rollback_of_version, is_current)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, TRUE)`,
        [publication.id, publication.dossierId, publication.revisionId, publication.version, publication.snapshot, publication.publishedBy, publication.publishedAt, publication.rollbackOfVersion],
      );
      return copy(publication);
    });
  }

  async history(dossierId: string): Promise<PersistenceSnapshot> {
    const [revisions, events, publications] = await Promise.all([
      this.database.transaction((executor) => executor.query<RevisionRow>(
        `SELECT id, dossier_id, revision, workflow_state, snapshot, created_by, created_at
         FROM motorlover_dossier_revisions WHERE dossier_id = $1 ORDER BY revision ASC`,
        [dossierId],
      )),
      this.database.transaction((executor) => executor.query<EventRow>(
        `SELECT id, dossier_id, from_state, to_state, actor_id, actor_display_name, actor_role, reason, occurred_at
         FROM motorlover_workflow_events WHERE dossier_id = $1 ORDER BY occurred_at ASC`,
        [dossierId],
      )),
      this.database.transaction((executor) => executor.query<PublicationRow>(
        `SELECT id, dossier_id, revision_id, version, snapshot, published_by, published_at, rollback_of_version, is_current
         FROM motorlover_publication_versions WHERE dossier_id = $1 ORDER BY version ASC`,
        [dossierId],
      )),
    ]);
    return {
      staging: revisions.rows.map(revisionFromRow),
      events: events.rows.map(eventFromRow),
      publications: publications.rows.map(publicationFromRow),
    };
  }
}
