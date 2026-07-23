import {
  dossierRevisionSchema,
  persistenceEventSchema,
  publicationVersionSchema,
  type DossierRevision,
  type PersistenceEvent,
  type PersistenceSnapshot,
  type PublicationInput,
  type PublicationVersion,
  type StagingRevisionInput,
} from "./contracts";

export class PersistenceConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PersistenceConflictError";
  }
}

const copy = <T>(value: T): T => structuredClone(value);

export class MemoryDossierRepository {
  private readonly staging = new Map<string, DossierRevision[]>();
  private readonly events = new Map<string, PersistenceEvent[]>();
  private readonly publications = new Map<string, PublicationVersion[]>();

  saveStagingRevision(input: StagingRevisionInput): DossierRevision {
    const existing = this.staging.get(input.dossierId) ?? [];
    const expectedRevision = (existing.at(-1)?.revision ?? 0) + 1;
    if (input.revision !== expectedRevision) {
      throw new PersistenceConflictError(
        `Expected revision ${expectedRevision} for ${input.dossierId}, received ${input.revision}.`,
      );
    }
    if (input.event.subjectId !== input.dossierId) {
      throw new PersistenceConflictError("Workflow event subject must match the dossier ID.");
    }
    if (input.event.to !== input.workflowState) {
      throw new PersistenceConflictError("Staging revision state must match the workflow event destination.");
    }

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
    this.staging.set(input.dossierId, [...existing, revision]);
    this.events.set(input.dossierId, [...(this.events.get(input.dossierId) ?? []), event]);
    return copy(revision);
  }

  publish(input: PublicationInput): PublicationVersion {
    const staging = this.staging.get(input.dossierId) ?? [];
    const revision = staging.find((candidate) => candidate.id === input.revisionId);
    if (!revision) {
      throw new PersistenceConflictError(`Cannot publish missing staging revision ${input.revisionId}.`);
    }
    if (revision.workflowState !== "published") {
      throw new PersistenceConflictError("Only a published workflow revision can become public.");
    }

    const existing = this.publications.get(input.dossierId) ?? [];
    const previousVersions = existing.map((candidate) => candidate.isCurrent ? { ...candidate, isCurrent: false } : candidate);
    const version = publicationVersionSchema.parse({
      id: input.id ?? `${input.dossierId}-publication-${existing.length + 1}`,
      dossierId: input.dossierId,
      revisionId: input.revisionId,
      version: existing.length + 1,
      snapshot: copy(input.snapshot),
      publishedBy: input.publishedBy,
      publishedAt: input.publishedAt,
      ...(input.rollbackOfVersion !== undefined ? { rollbackOfVersion: input.rollbackOfVersion } : {}),
      isCurrent: true,
    });
    this.publications.set(input.dossierId, [...previousVersions, version]);
    return copy(version);
  }

  rollback(dossierId: string, version: number, publishedBy: string, publishedAt: string): PublicationVersion {
    const existing = this.publications.get(dossierId) ?? [];
    const target = existing.find((candidate) => candidate.version === version);
    if (!target) throw new PersistenceConflictError(`Cannot rollback missing publication version ${version}.`);
    return this.publish({
      dossierId,
      revisionId: target.revisionId,
      snapshot: target.snapshot,
      publishedBy,
      publishedAt,
      rollbackOfVersion: version,
    });
  }

  history(dossierId: string): PersistenceSnapshot {
    return {
      staging: copy(this.staging.get(dossierId) ?? []),
      events: copy(this.events.get(dossierId) ?? []),
      publications: copy(this.publications.get(dossierId) ?? []),
    };
  }
}
