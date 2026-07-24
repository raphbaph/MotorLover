import { z } from "zod";

import { identifierSchema, timestampSchema, workflowStateSchema, type WorkflowState } from "../domain/common";
import { workflowEventSchema, type WorkflowEvent } from "../domain/workflow";

export const dossierRevisionSchema = z.object({
  id: identifierSchema,
  dossierId: identifierSchema,
  revision: z.number().int().positive(),
  workflowState: workflowStateSchema,
  snapshot: z.unknown(),
  createdBy: identifierSchema,
  createdAt: timestampSchema,
});

export type DossierRevision = z.infer<typeof dossierRevisionSchema>;

export const publicationVersionSchema = z.object({
  id: identifierSchema,
  dossierId: identifierSchema,
  revisionId: identifierSchema,
  version: z.number().int().positive(),
  snapshot: z.unknown(),
  publishedBy: identifierSchema,
  publishedAt: timestampSchema,
  rollbackOfVersion: z.number().int().positive().optional(),
  isCurrent: z.boolean(),
});

export type PublicationVersion = z.infer<typeof publicationVersionSchema>;

export const persistenceEventSchema = workflowEventSchema.extend({
  dossierId: identifierSchema,
});

export type PersistenceEvent = z.infer<typeof persistenceEventSchema>;

export type StagingRevisionInput = Omit<DossierRevision, "id"> & { id?: string; event: WorkflowEvent };

export type PublicationInput = {
  id?: string;
  dossierId: string;
  revisionId: string;
  snapshot: unknown;
  publishedBy: string;
  publishedAt: string;
  rollbackOfVersion?: number;
};

export type PersistenceSnapshot = {
  staging: readonly DossierRevision[];
  events: readonly PersistenceEvent[];
  publications: readonly PublicationVersion[];
};

export class PersistenceConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PersistenceConflictError";
  }
}

export type DossierIdentity = {
  id: string;
  subjectEntityId: string;
  slug: string;
  title: string;
  createdAt: string;
  updatedAt: string;
};

export type SqlQueryResult<Row> = { rows: readonly Row[] };

export type PostgresExecutor = {
  query<Row = Record<string, unknown>>(
    text: string,
    values?: readonly unknown[],
  ): Promise<SqlQueryResult<Row>>;
};

export type PostgresDatabase = {
  transaction<T>(work: (executor: PostgresExecutor) => Promise<T>): Promise<T>;
};

/**
 * The persistence port is async even for the memory adapter so the future
 * PostgreSQL implementation cannot introduce a second calling convention.
 */
export type DossierRepository = {
  saveStagingRevision(input: StagingRevisionInput): Promise<DossierRevision>;
  publish(input: PublicationInput): Promise<PublicationVersion>;
  rollback(dossierId: string, version: number, publishedBy: string, publishedAt: string): Promise<PublicationVersion>;
  history(dossierId: string): Promise<PersistenceSnapshot>;
};

export const workflowStateLabel = (state: WorkflowState) => state.replaceAll("-", " ");
