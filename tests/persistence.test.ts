import { describe, expect, it } from "vitest";

import { validatedB16aPhase0Fixture } from "../src/domain/fixtures/b16a-phase-0.js";
import { releasePacketSchema, type ReleasePacket } from "../src/domain/release-packets.js";
import { startWorkflow, transitionWorkflow } from "../src/domain/workflow.js";
import type { DossierRepository } from "../src/persistence/contracts.js";
import { MemoryDossierRepository } from "../src/persistence/memory-repository.js";

const researcher = { id: "researcher-persistence", displayName: "Persistence researcher", role: "researcher" as const };
const reviewer = { id: "reviewer-persistence", displayName: "Persistence reviewer", role: "reviewer" as const };
const owner = { id: "owner-persistence", displayName: "Persistence owner", role: "owner" as const };

const snapshot = structuredClone(validatedB16aPhase0Fixture);

const releasePacket = (ownerDecision: "pending" | "approved" = "pending"): ReleasePacket => releasePacketSchema.parse({
  id: "release-packet-persistence",
  subjectEntityId: "engine-variant-honda-b16a",
  preparedAt: "2026-07-23T00:00:00.000Z",
  whyItMatters: "The fixture preserves a context-qualified high-rpm engine story.",
  coverageSummary: "Fixture entities, claims, applications, conflicts, and calculations are retained.",
  sourceQualitySummary: "Source-linked fixture data remains explicitly provisional.",
  materialAdversarialCorrections: [],
  remainingBlockers: [],
  disclosedConflictIds: [],
  knownGaps: ["This is a test publication."],
  mediaRightsSummary: "No documentary media is included.",
  ownerDecision,
});

describe("versioned persistence boundary", () => {
  it("round-trips the complete fixture without flattening staging history", async () => {
    const repository: DossierRepository = new MemoryDossierRepository();
    const workflow = startWorkflow({
      subjectId: "dossier-b16a",
      eventId: "persistence-event-start",
      actor: researcher,
      at: "2026-07-23T00:00:00.000Z",
      reason: "Start persistence round-trip.",
    });
    await repository.saveStagingRevision({
      dossierId: "dossier-b16a",
      revision: 1,
      workflowState: workflow.state,
      snapshot,
      createdBy: researcher.id,
      createdAt: "2026-07-23T00:00:00.000Z",
      event: workflow.events[0]!,
    });

    const history = await repository.history("dossier-b16a");
    expect(history.staging[0]?.snapshot).toEqual(snapshot);
    expect(history.staging[0]?.snapshot).not.toBe(snapshot);
    expect(history.events).toHaveLength(1);
  });

  it("publishes a later revision while retaining earlier staging and events", async () => {
    const repository: DossierRepository = new MemoryDossierRepository();
    const start = startWorkflow({
      subjectId: "dossier-b16a",
      eventId: "persistence-event-start",
      actor: researcher,
      at: "2026-07-23T00:00:00.000Z",
      reason: "Start persistence round-trip.",
    });
    await repository.saveStagingRevision({
      dossierId: "dossier-b16a",
      revision: 1,
      workflowState: start.state,
      snapshot,
      createdBy: researcher.id,
      createdAt: "2026-07-23T00:00:00.000Z",
      event: start.events[0]!,
    });
    const reviewed = transitionWorkflow(start, {
      to: "adversarial-review",
      eventId: "persistence-event-review",
      actor: researcher,
      at: "2026-07-23T01:00:00.000Z",
      reason: "Review the persisted fixture.",
    });
    await repository.saveStagingRevision({
      dossierId: "dossier-b16a",
      revision: 2,
      workflowState: reviewed.state,
      snapshot,
      createdBy: researcher.id,
      createdAt: "2026-07-23T01:00:00.000Z",
      event: reviewed.events.at(-1)!,
    });
    const ownerRelease = transitionWorkflow(reviewed, {
      to: "owner-release",
      eventId: "persistence-event-owner-release",
      actor: reviewer,
      at: "2026-07-23T02:00:00.000Z",
      reason: "Send the fixture to owner release.",
      releasePacket: releasePacket(),
    });
    await repository.saveStagingRevision({
      dossierId: "dossier-b16a",
      revision: 3,
      workflowState: ownerRelease.state,
      snapshot,
      createdBy: reviewer.id,
      createdAt: "2026-07-23T02:00:00.000Z",
      event: ownerRelease.events.at(-1)!,
    });
    const published = transitionWorkflow(ownerRelease, {
      to: "published",
      eventId: "persistence-event-published",
      actor: owner,
      at: "2026-07-23T03:00:00.000Z",
      reason: "Publish the approved fixture.",
      releasePacket: releasePacket("approved"),
    });
    const publishedRevision = await repository.saveStagingRevision({
      dossierId: "dossier-b16a",
      revision: 4,
      workflowState: published.state,
      snapshot,
      createdBy: owner.id,
      createdAt: "2026-07-23T03:00:00.000Z",
      event: published.events.at(-1)!,
    });
    await repository.publish({
      dossierId: "dossier-b16a",
      revisionId: publishedRevision.id,
      snapshot,
      publishedBy: owner.id,
      publishedAt: "2026-07-23T03:00:00.000Z",
    });

    const history = await repository.history("dossier-b16a");
    expect(history.staging).toHaveLength(4);
    expect(history.events).toHaveLength(4);
    expect(history.publications).toHaveLength(1);
  });

  it("rolls back by creating a new public version instead of deleting history", async () => {
    const repository: DossierRepository = new MemoryDossierRepository();
    const start = startWorkflow({
      subjectId: "dossier-b16a",
      eventId: "persistence-event-start",
      actor: researcher,
      at: "2026-07-23T00:00:00.000Z",
      reason: "Start persistence round-trip.",
    });
    const stagingOne = await repository.saveStagingRevision({
      dossierId: "dossier-b16a",
      revision: 1,
      workflowState: "published",
      snapshot: { ...snapshot, marker: "version-one" },
      createdBy: owner.id,
      createdAt: "2026-07-23T00:00:00.000Z",
      event: { ...start.events[0]!, to: "published", reason: "Seed a public version." },
    });
    const first = await repository.publish({
      dossierId: "dossier-b16a",
      revisionId: stagingOne.id,
      snapshot: { marker: "version-one" },
      publishedBy: owner.id,
      publishedAt: "2026-07-23T00:00:00.000Z",
    });
    const stagingTwo = await repository.saveStagingRevision({
      dossierId: "dossier-b16a",
      revision: 2,
      workflowState: "published",
      snapshot: { ...snapshot, marker: "version-two" },
      createdBy: owner.id,
      createdAt: "2026-07-23T01:00:00.000Z",
      event: { ...start.events[0]!, id: "persistence-event-second", to: "published", reason: "Seed a second public version." },
    });
    await repository.publish({
      dossierId: "dossier-b16a",
      revisionId: stagingTwo.id,
      snapshot: { marker: "version-two" },
      publishedBy: owner.id,
      publishedAt: "2026-07-23T01:00:00.000Z",
    });

    const rollback = await repository.rollback("dossier-b16a", first.version, owner.id, "2026-07-23T02:00:00.000Z");
    const history = await repository.history("dossier-b16a");
    expect(rollback.version).toBe(3);
    expect(rollback.rollbackOfVersion).toBe(1);
    expect(history.publications).toHaveLength(3);
    expect(history.publications.filter((publication) => publication.isCurrent)).toHaveLength(1);
    expect(history.publications.find((publication) => publication.isCurrent)?.snapshot).toEqual({ marker: "version-one" });
  });
});
