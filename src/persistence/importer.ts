import type { Actor, WorkflowState } from "../domain/common";
import type { WorkflowEvent } from "../domain/workflow";
import type {
  DossierIdentity,
  DossierRepository,
  DossierRevision,
} from "./contracts";

export type DossierImportRepository = DossierRepository & {
  ensureDossier(input: DossierIdentity): Promise<void>;
};

export type DossierImportInput = {
  dossier: DossierIdentity;
  snapshot: unknown;
  revision: number;
  workflowState: WorkflowState;
  createdBy: Actor["id"];
  createdAt: string;
  event: WorkflowEvent;
};

/**
 * Imports one immutable staging revision and its workflow event. The importer
 * deliberately does not invent workflow transitions; callers provide the
 * event produced by the workflow contract.
 */
export async function importStagingRevision(
  repository: DossierImportRepository,
  input: DossierImportInput,
): Promise<DossierRevision> {
  await repository.ensureDossier(input.dossier);
  return repository.saveStagingRevision({
    dossierId: input.dossier.id,
    revision: input.revision,
    workflowState: input.workflowState,
    snapshot: input.snapshot,
    createdBy: input.createdBy,
    createdAt: input.createdAt,
    event: input.event,
  });
}
