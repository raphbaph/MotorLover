import { describe, expect, it } from "vitest";

import { b16aOwnerReleasePacket } from "../src/research/release-packets/b16a-owner-release.js";

describe("B16A owner release packet", () => {
  it("makes the review decision and blockers explicit", () => {
    expect(b16aOwnerReleasePacket.ownerDecision).toBe("returned-for-research");
    expect(b16aOwnerReleasePacket.remainingBlockers).toHaveLength(3);
    expect(b16aOwnerReleasePacket.disclosedConflictIds).toContain("conflict-b16a-compression-ratio-context");
    expect(b16aOwnerReleasePacket.ownerDecisionNotes).toMatch(/compression-ratio/);
  });
});
