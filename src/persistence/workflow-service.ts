import {
  startWorkflow,
  transitionWorkflow,
  type StartWorkflowInput,
  type TransitionWorkflowInput,
  type WorkflowSnapshot,
} from "../domain/workflow";
import type { DossierRevision, DossierRepository, PublicationVersion } from "./contracts";

export async function startAndPersistWorkflow(
  repository: DossierRepository,
  input: StartWorkflowInput & { dossierSnapshot: unknown },
): Promise<{ workflow: WorkflowSnapshot; revision: DossierRevision }> {
  const workflow = startWorkflow(input);
  const revision = await repository.saveStagingRevision({
    dossierId: workflow.subjectId,
    revision: workflow.revision,
    workflowState: workflow.state,
    snapshot: input.dossierSnapshot,
    createdBy: input.actor.id,
    createdAt: input.at,
    event: workflow.events[0]!,
  });
  return { workflow, revision };
}

export async function transitionAndPersistWorkflow(
  repository: DossierRepository,
  workflow: WorkflowSnapshot,
  input: TransitionWorkflowInput & { dossierSnapshot: unknown },
): Promise<{ workflow: WorkflowSnapshot; revision: DossierRevision; publication?: PublicationVersion }> {
  const nextWorkflow = transitionWorkflow(workflow, input);
  const revision = await repository.saveStagingRevision({
    dossierId: nextWorkflow.subjectId,
    revision: nextWorkflow.revision,
    workflowState: nextWorkflow.state,
    snapshot: input.dossierSnapshot,
    createdBy: input.actor.id,
    createdAt: input.at,
    event: nextWorkflow.events.at(-1)!,
  });

  if (nextWorkflow.state !== "published") {
    return { workflow: nextWorkflow, revision };
  }

  const publication = await repository.publish({
    dossierId: nextWorkflow.subjectId,
    revisionId: revision.id,
    snapshot: input.dossierSnapshot,
    publishedBy: input.actor.id,
    publishedAt: input.at,
  });
  return { workflow: nextWorkflow, revision, publication };
}
