import { describe, expect, it } from "vitest";

import { releasePacketSchema } from "../src/domain/release-packets.js";
import { MemoryDossierRepository } from "../src/persistence/memory-repository.js";
import { startAndPersistWorkflow, transitionAndPersistWorkflow } from "../src/persistence/workflow-service.js";

const researcher = { id: "researcher-flow", displayName: "Researcher", role: "researcher" as const };
const reviewer = { id: "reviewer-flow", displayName: "Reviewer", role: "reviewer" as const };
const owner = { id: "owner-flow", displayName: "Owner", role: "owner" as const };

const packet = (ownerDecision: "pending" | "approved") => releasePacketSchema.parse({
  id: "release-packet-flow",
  subjectEntityId: "engine-variant-honda-b16a",
  preparedAt: "2026-07-24T00:00:00.000Z",
  whyItMatters: "A fixture for workflow persistence.",
  coverageSummary: "The fixture is complete enough for a workflow test.",
  sourceQualitySummary: "The test does not publish a public claim.",
  materialAdversarialCorrections: [],
  remainingBlockers: [],
  disclosedConflictIds: [],
  knownGaps: ["Test fixture only."],
  mediaRightsSummary: "No media.",
  ownerDecision,
});

describe("workflow persistence service", () => {
  it("moves one fixture through all workflow stages and publishes the final snapshot", async () => {
    const repository = new MemoryDossierRepository();
    const first = await startAndPersistWorkflow(repository, {
      subjectId: "dossier-b16a",
      eventId: "flow-start",
      actor: researcher,
      at: "2026-07-24T00:00:00.000Z",
      reason: "Start the fixture.",
      dossierSnapshot: { marker: "fixture" },
    });
    const reviewed = await transitionAndPersistWorkflow(repository, first.workflow, {
      to: "adversarial-review",
      eventId: "flow-review",
      actor: reviewer,
      at: "2026-07-24T01:00:00.000Z",
      reason: "Start independent review.",
      dossierSnapshot: { marker: "fixture" },
    });
    const ownerRelease = await transitionAndPersistWorkflow(repository, reviewed.workflow, {
      to: "owner-release",
      eventId: "flow-owner-release",
      actor: reviewer,
      at: "2026-07-24T02:00:00.000Z",
      reason: "Prepare the owner packet.",
      releasePacket: packet("pending"),
      dossierSnapshot: { marker: "fixture" },
    });
    const published = await transitionAndPersistWorkflow(repository, ownerRelease.workflow, {
      to: "published",
      eventId: "flow-published",
      actor: owner,
      at: "2026-07-24T03:00:00.000Z",
      reason: "Approve and publish the fixture.",
      releasePacket: packet("approved"),
      dossierSnapshot: { marker: "fixture" },
    });
    const history = await repository.history("dossier-b16a");

    expect(first.revision.revision).toBe(1);
    expect(published.workflow.state).toBe("published");
    expect(published.publication?.isCurrent).toBe(true);
    expect(history.staging).toHaveLength(4);
    expect(history.events).toHaveLength(4);
    expect(history.publications).toHaveLength(1);
    expect(history.publications[0]?.snapshot).toEqual({ marker: "fixture" });
  });
});
