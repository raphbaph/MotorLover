import { describe, expect, it } from "vitest";

import { startWorkflow } from "../src/domain/workflow.js";
import { importStagingRevision } from "../src/persistence/importer.js";
import { PostgresDossierRepository } from "../src/persistence/postgres-repository.js";
import type { PostgresExecutor, SqlQueryResult } from "../src/persistence/contracts.js";

type RevisionRow = Record<string, unknown>;

class FakePostgresDatabase {
  readonly calls: Array<{ text: string; values: readonly unknown[] }> = [];
  private readonly dossiers = new Set<string>();
  private readonly revisions: RevisionRow[] = [];
  private readonly events: RevisionRow[] = [];
  private readonly publications: RevisionRow[] = [];

  async transaction<T>(work: (executor: PostgresExecutor) => Promise<T>): Promise<T> {
    return work({ query: this.query.bind(this) });
  }

  async query<Row = Record<string, unknown>>(text: string, values: readonly unknown[] = []): Promise<SqlQueryResult<Row>> {
    this.calls.push({ text, values });
    const dossierId = String(values[0] ?? "");

    if (text.startsWith("INSERT INTO motorlover_dossiers")) {
      this.dossiers.add(dossierId);
      return { rows: [] as Row[] };
    }
    if (text.startsWith("SELECT id FROM motorlover_dossiers")) {
      return { rows: (this.dossiers.has(dossierId) ? [{ id: dossierId }] : []) as Row[] };
    }
    if (text.startsWith("SELECT revision FROM motorlover_dossier_revisions")) {
      const latest = this.revisions
        .filter((row) => row.dossier_id === dossierId)
        .sort((left, right) => Number(right.revision) - Number(left.revision))[0];
      return { rows: (latest ? [{ revision: latest.revision }] : []) as Row[] };
    }
    if (text.startsWith("INSERT INTO motorlover_dossier_revisions")) {
      this.revisions.push({
        id: values[0], dossier_id: values[1], revision: values[2], workflow_state: values[3],
        snapshot: values[4], created_by: values[5], created_at: values[6],
      });
      return { rows: [] as Row[] };
    }
    if (text.startsWith("INSERT INTO motorlover_workflow_events")) {
      this.events.push({
        id: values[0], dossier_id: values[1], from_state: values[2], to_state: values[3],
        actor_id: values[4], actor_display_name: values[5], actor_role: values[6], reason: values[7], occurred_at: values[8],
      });
      return { rows: [] as Row[] };
    }
    if (text.includes("FROM motorlover_dossier_revisions") && text.includes("WHERE id = $1")) {
      return { rows: this.revisions.filter((row) => row.id === values[0] && row.dossier_id === values[1]) as Row[] };
    }
    if (text.startsWith("SELECT version FROM motorlover_publication_versions")) {
      const latest = this.publications
        .filter((row) => row.dossier_id === dossierId)
        .sort((left, right) => Number(right.version) - Number(left.version))[0];
      return { rows: (latest ? [{ version: latest.version }] : []) as Row[] };
    }
    if (text.startsWith("UPDATE motorlover_publication_versions")) {
      this.publications.forEach((row) => {
        if (row.dossier_id === dossierId) row.is_current = false;
      });
      return { rows: [] as Row[] };
    }
    if (text.startsWith("INSERT INTO motorlover_publication_versions")) {
      this.publications.push({
        id: values[0], dossier_id: values[1], revision_id: values[2], version: values[3], snapshot: values[4],
        published_by: values[5], published_at: values[6], rollback_of_version: values[7], is_current: true,
      });
      return { rows: [] as Row[] };
    }
    if (text.includes("FROM motorlover_publication_versions") && text.includes("WHERE dossier_id = $1 AND version = $2")) {
      return { rows: this.publications.filter((row) => row.dossier_id === values[0] && row.version === values[1]) as Row[] };
    }
    if (text.startsWith("SELECT id, dossier_id, revision, workflow_state")) {
      return { rows: this.revisions.filter((row) => row.dossier_id === dossierId) as Row[] };
    }
    if (text.startsWith("SELECT id, dossier_id, from_state")) {
      return { rows: this.events.filter((row) => row.dossier_id === dossierId) as Row[] };
    }
    if (text.startsWith("SELECT id, dossier_id, revision_id")) {
      return { rows: this.publications.filter((row) => row.dossier_id === dossierId) as Row[] };
    }

    throw new Error(`Unhandled fake SQL: ${text}`);
  }
}

const dossier = {
  id: "dossier-b16a",
  subjectEntityId: "engine-variant-honda-b16a",
  slug: "honda-b16a",
  title: "Honda B16A",
  createdAt: "2026-07-24T00:00:00.000Z",
  updatedAt: "2026-07-24T00:00:00.000Z",
};

const researcher = { id: "researcher-postgres", displayName: "Researcher", role: "researcher" as const };
const owner = { id: "owner-postgres", displayName: "Owner", role: "owner" as const };

describe("Postgres dossier repository seam", () => {
  it("imports revisions, preserves event actor metadata, publishes, and rolls back", async () => {
    const database = new FakePostgresDatabase();
    const repository = new PostgresDossierRepository(database);
    const start = startWorkflow({
      subjectId: dossier.id,
      eventId: "postgres-event-start",
      actor: researcher,
      at: "2026-07-24T00:00:00.000Z",
      reason: "Import the fixture.",
    });

    const first = await importStagingRevision(repository, {
      dossier,
      snapshot: { marker: "one" },
      revision: 1,
      workflowState: start.state,
      createdBy: researcher.id,
      createdAt: "2026-07-24T00:00:00.000Z",
      event: start.events[0]!,
    });
    const second = await repository.saveStagingRevision({
      dossierId: dossier.id,
      revision: 2,
      workflowState: "published",
      snapshot: { marker: "two" },
      createdBy: owner.id,
      createdAt: "2026-07-24T01:00:00.000Z",
      event: {
        ...start.events[0]!,
        id: "postgres-event-published",
        to: "published",
        actor: owner,
        reason: "Publish the imported fixture.",
      },
    });
    await repository.publish({
      dossierId: dossier.id,
      revisionId: second.id,
      snapshot: { marker: "two" },
      publishedBy: owner.id,
      publishedAt: "2026-07-24T01:00:00.000Z",
    });
    const third = await repository.saveStagingRevision({
      dossierId: dossier.id,
      revision: 3,
      workflowState: "published",
      snapshot: { marker: "three" },
      createdBy: owner.id,
      createdAt: "2026-07-24T01:30:00.000Z",
      event: {
        ...start.events[0]!,
        id: "postgres-event-published-again",
        to: "published",
        actor: owner,
        reason: "Publish a second imported version.",
      },
    });
    await repository.publish({
      dossierId: dossier.id,
      revisionId: third.id,
      snapshot: { marker: "three" },
      publishedBy: owner.id,
      publishedAt: "2026-07-24T01:30:00.000Z",
    });
    const rollback = await repository.rollback(dossier.id, 1, owner.id, "2026-07-24T02:00:00.000Z");
    const history = await repository.history(dossier.id);

    expect(first.revision).toBe(1);
    expect(history.staging).toHaveLength(3);
    expect(history.events[0]?.actor.displayName).toBe("Researcher");
    expect(history.events[1]?.actor.role).toBe("owner");
    expect(history.publications).toHaveLength(3);
    expect(rollback.rollbackOfVersion).toBe(1);
    expect(history.publications.find((publication) => publication.isCurrent)?.snapshot).toEqual({ marker: "two" });
    expect(database.calls.some((call) => call.text.includes("actor_display_name"))).toBe(true);
  });
});
