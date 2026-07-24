import { z } from "zod";

import { releasePacketSchema, type ReleasePacket } from "./release-packets";
import { actorSchema, identifierSchema, timestampSchema, workflowStateSchema, type Actor, type WorkflowState } from "./common";

export const workflowEventSchema = z.object({
  id: identifierSchema,
  subjectId: identifierSchema,
  from: workflowStateSchema.optional(),
  to: workflowStateSchema,
  actor: actorSchema,
  at: timestampSchema,
  reason: z.string().trim().min(1),
});

export type WorkflowEvent = z.infer<typeof workflowEventSchema>;

export const workflowSnapshotSchema = z.object({
  subjectId: identifierSchema,
  state: workflowStateSchema,
  revision: z.number().int().positive(),
  events: z.array(workflowEventSchema).min(1),
});

export type WorkflowSnapshot = z.infer<typeof workflowSnapshotSchema>;

export class WorkflowTransitionError extends Error {
  readonly code: "invalid-transition" | "missing-release-packet" | "release-blocked" | "invalid-owner-decision";

  constructor(code: WorkflowTransitionError["code"], message: string) {
    super(message);
    this.name = "WorkflowTransitionError";
    this.code = code;
  }
}

const transitions: Record<WorkflowState, readonly WorkflowState[]> = {
  "research-assembly": ["adversarial-review"],
  "adversarial-review": ["owner-release", "returned-for-research"],
  "owner-release": ["published", "returned-for-research", "rejected"],
  published: [],
  "returned-for-research": ["research-assembly"],
  rejected: [],
};

export type WorkflowEventInput = {
  eventId: string;
  actor: Actor;
  at: string;
  reason: string;
};

export type StartWorkflowInput = WorkflowEventInput & {
  subjectId: string;
};

export type TransitionWorkflowInput = WorkflowEventInput & {
  to: WorkflowState;
  releasePacket?: ReleasePacket;
};

export function startWorkflow(input: StartWorkflowInput): WorkflowSnapshot {
  const event = workflowEventSchema.parse({
    id: input.eventId,
    subjectId: input.subjectId,
    to: "research-assembly",
    actor: input.actor,
    at: input.at,
    reason: input.reason,
  });

  return workflowSnapshotSchema.parse({
    subjectId: input.subjectId,
    state: "research-assembly",
    revision: 1,
    events: [event],
  });
}

export function transitionWorkflow(snapshot: WorkflowSnapshot, input: TransitionWorkflowInput): WorkflowSnapshot {
  const current = workflowSnapshotSchema.parse(snapshot);
  const releasePacket = input.releasePacket ? releasePacketSchema.parse(input.releasePacket) : undefined;

  if (!transitions[current.state].includes(input.to)) {
    throw new WorkflowTransitionError(
      "invalid-transition",
      `Cannot move ${current.subjectId} from ${current.state} to ${input.to}.`,
    );
  }

  if (input.to === "owner-release") {
    if (!releasePacket) {
      throw new WorkflowTransitionError(
        "missing-release-packet",
        "An owner-release transition requires a release packet.",
      );
    }
    if (releasePacket.ownerDecision !== "pending") {
      throw new WorkflowTransitionError(
        "invalid-owner-decision",
        "A dossier entering owner release must have a pending owner decision.",
      );
    }
  }

  if (input.to === "published") {
    if (!releasePacket) {
      throw new WorkflowTransitionError(
        "missing-release-packet",
        "Publishing requires the approved release packet.",
      );
    }
    if (releasePacket.ownerDecision !== "approved") {
      throw new WorkflowTransitionError(
        "invalid-owner-decision",
        "Only an approved release packet can publish a dossier.",
      );
    }
    if (releasePacket.remainingBlockers.length > 0) {
      throw new WorkflowTransitionError(
        "release-blocked",
        "A dossier with remaining release blockers cannot be published.",
      );
    }
  }

  const event = workflowEventSchema.parse({
    id: input.eventId,
    subjectId: current.subjectId,
    from: current.state,
    to: input.to,
    actor: input.actor,
    at: input.at,
    reason: input.reason,
  });

  return workflowSnapshotSchema.parse({
    subjectId: current.subjectId,
    state: input.to,
    revision: current.revision + 1,
    events: [...current.events, event],
  });
}
