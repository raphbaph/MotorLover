import { describe, expect, it } from "vitest";

import { releasePacketSchema, type ReleasePacket } from "../src/domain/release-packets.js";
import {
  startWorkflow,
  transitionWorkflow,
  WorkflowTransitionError,
} from "../src/domain/workflow.js";

const researcher = {
  id: "researcher-test",
  displayName: "Test researcher",
  role: "researcher" as const,
};

const reviewer = {
  id: "reviewer-test",
  displayName: "Test reviewer",
  role: "reviewer" as const,
};

const owner = {
  id: "owner-test",
  displayName: "Test owner",
  role: "owner" as const,
};

const packet = (overrides: Partial<ReleasePacket> = {}): ReleasePacket => releasePacketSchema.parse({
  id: "release-packet-b16a-test",
  subjectEntityId: "engine-variant-honda-b16a",
  preparedAt: "2026-07-23T00:00:00.000Z",
  whyItMatters: "A compact engine that made variable valve timing feel tangible.",
  coverageSummary: "Core identity, mechanism, applications, and calculated metrics are covered.",
  sourceQualitySummary: "Factory technical sources lead the packet; gaps are disclosed.",
  materialAdversarialCorrections: [],
  remainingBlockers: [],
  disclosedConflictIds: [],
  knownGaps: ["US application evidence remains incomplete."],
  mediaRightsSummary: "No documentary media is required for this preview.",
  ownerDecision: "pending" as const,
  ...overrides,
});

const start = () => startWorkflow({
  subjectId: "dossier-b16a",
  eventId: "workflow-event-start",
  actor: researcher,
  at: "2026-07-23T00:00:00.000Z",
  reason: "Begin the B16A research assembly.",
});

describe("versioned dossier workflow", () => {
  it("preserves an append-only history across the three release stages", () => {
    const assembled = start();
    const reviewed = transitionWorkflow(assembled, {
      to: "adversarial-review",
      eventId: "workflow-event-review",
      actor: researcher,
      at: "2026-07-23T01:00:00.000Z",
      reason: "Research assembly is ready for independent review.",
    });
    const ownerRelease = transitionWorkflow(reviewed, {
      to: "owner-release",
      eventId: "workflow-event-owner-release",
      actor: reviewer,
      at: "2026-07-23T02:00:00.000Z",
      reason: "Review diff is complete and the packet is ready for the owner.",
      releasePacket: packet(),
    });
    const published = transitionWorkflow(ownerRelease, {
      to: "published",
      eventId: "workflow-event-published",
      actor: owner,
      at: "2026-07-23T03:00:00.000Z",
      reason: "Owner approved the packet with no remaining blockers.",
      releasePacket: packet({ ownerDecision: "approved" }),
    });

    expect(published.state).toBe("published");
    expect(published.revision).toBe(4);
    expect(published.events.map((event) => event.to)).toEqual([
      "research-assembly",
      "adversarial-review",
      "owner-release",
      "published",
    ]);
    expect(assembled.events).toHaveLength(1);
    expect(ownerRelease.events).toHaveLength(3);
  });

  it("requires an owner-release packet and blocks publication when blockers remain", () => {
    const reviewed = transitionWorkflow(start(), {
      to: "adversarial-review",
      eventId: "workflow-event-review",
      actor: researcher,
      at: "2026-07-23T01:00:00.000Z",
      reason: "Research assembly is ready for independent review.",
    });

    expect(() => transitionWorkflow(reviewed, {
      to: "owner-release",
      eventId: "workflow-event-owner-release",
      actor: reviewer,
      at: "2026-07-23T02:00:00.000Z",
      reason: "Try to skip the packet.",
    })).toThrowError(new WorkflowTransitionError("missing-release-packet", "An owner-release transition requires a release packet."));

    const ownerRelease = transitionWorkflow(reviewed, {
      to: "owner-release",
      eventId: "workflow-event-owner-release",
      actor: reviewer,
      at: "2026-07-23T02:00:00.000Z",
      reason: "Review packet is ready.",
      releasePacket: packet(),
    });

    expect(() => transitionWorkflow(ownerRelease, {
      to: "published",
      eventId: "workflow-event-published",
      actor: owner,
      at: "2026-07-23T03:00:00.000Z",
      reason: "Try to publish a blocked packet.",
      releasePacket: packet({ ownerDecision: "approved", remainingBlockers: ["Media rights unresolved."] }),
    })).toThrowError(new WorkflowTransitionError("release-blocked", "A dossier with remaining release blockers cannot be published."));
  });

  it("supports a return to research without deleting the review history", () => {
    const reviewed = transitionWorkflow(start(), {
      to: "adversarial-review",
      eventId: "workflow-event-review",
      actor: researcher,
      at: "2026-07-23T01:00:00.000Z",
      reason: "Research assembly is ready for independent review.",
    });
    const returned = transitionWorkflow(reviewed, {
      to: "returned-for-research",
      eventId: "workflow-event-return",
      actor: reviewer,
      at: "2026-07-23T02:00:00.000Z",
      reason: "The VTEC mechanism explanation needs another source check.",
    });
    const reopened = transitionWorkflow(returned, {
      to: "research-assembly",
      eventId: "workflow-event-reopen",
      actor: researcher,
      at: "2026-07-23T03:00:00.000Z",
      reason: "Reopen the dossier for targeted research.",
    });

    expect(reopened.state).toBe("research-assembly");
    expect(reopened.revision).toBe(4);
    expect(reopened.events[2]?.from).toBe("adversarial-review");
    expect(reopened.events[2]?.to).toBe("returned-for-research");
  });

  it("rejects illegal transitions", () => {
    expect(() => transitionWorkflow(start(), {
      to: "published",
      eventId: "workflow-event-published",
      actor: owner,
      at: "2026-07-23T01:00:00.000Z",
      reason: "Attempt to skip review.",
      releasePacket: packet({ ownerDecision: "approved" }),
    })).toThrowError(WorkflowTransitionError);
  });
});
