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

export const workflowStateLabel = (state: WorkflowState) => state.replaceAll("-", " ");
