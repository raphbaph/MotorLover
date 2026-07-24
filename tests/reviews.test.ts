import { describe, expect, it } from "vitest";

import {
  addReviewDiff,
  addReviewFinding,
  completeAdversarialReview,
  reviewDiffSchema,
  reviewFindingSchema,
  startAdversarialReview,
  type ReviewFinding,
} from "../src/domain/reviews.js";

const reviewer = { id: "reviewer-wp13", displayName: "Independent reviewer", role: "reviewer" as const };

const review = () => startAdversarialReview({
  id: "review-b16a-wp13",
  dossierId: "dossier-b16a",
  reviewer,
  startedAt: "2026-07-23T04:00:00.000Z",
  reopenedSourceIds: ["source-honda-b16a-en", "source-honda-sports-drive-b16a-jp"],
  contradictionSearchLog: ["Compared Honda Japan and Honda Global launch specifications."],
});

const compressionFinding: ReviewFinding = reviewFindingSchema.parse({
  id: "finding-b16a-compression-ratio",
  dossierId: "dossier-b16a",
  targetKind: "claim" as const,
  title: "Compression ratio differs by source context",
  summary: "The 1989 Japanese table reports 10.2:1 while the global history page reports 10.5:1.",
  severity: "major" as const,
  status: "open" as const,
  claimIds: ["claim-b16a-compression-ratio-japan-1989"],
  sourceIds: ["source-honda-sports-drive-b16a-jp", "source-honda-b16a-en"],
  blocksRelease: true,
  reviewer,
  createdAt: "2026-07-23T04:30:00.000Z",
  updatedAt: "2026-07-23T04:30:00.000Z",
});

describe("adversarial review contracts", () => {
  it("keeps findings and blockers inspectable until a correction diff resolves them", () => {
    const withFinding = addReviewFinding(review(), compressionFinding);
    expect(withFinding.blockers).toEqual(["finding-b16a-compression-ratio"]);

    const corrected = addReviewDiff(withFinding, reviewDiffSchema.parse({
      id: "diff-b16a-compression-ratio",
      findingId: "finding-b16a-compression-ratio",
      claimId: "claim-b16a-compression-ratio-japan-1989",
      originalValue: { kind: "measurement", rawValue: "10.2", rawUnit: ":1", normalized: { value: 10.2, unit: "ratio" } },
      correctedValue: { kind: "measurement", rawValue: "10.2", rawUnit: ":1", normalized: { value: 10.2, unit: "ratio" } },
      originalQualifiers: [{ kind: "market", value: "Japan" }],
      correctedQualifiers: [
        { kind: "market", value: "Japan" },
        { kind: "custom", label: "source-context", value: "1989 Japanese Integra XSi launch table" },
      ],
      reason: "Keep the 10.2:1 value qualified to the 1989 Japanese Integra XSi context; do not generalize it.",
      actor: reviewer,
      createdAt: "2026-07-23T05:00:00.000Z",
    }));

    expect(corrected.findings[0]?.status).toBe("corrected");
    expect(corrected.diffs[0]?.originalValue.rawValue).toBe("10.2");
    expect(corrected.diffs[0]?.correctedQualifiers).toContainEqual({
      kind: "custom",
      label: "source-context",
      value: "1989 Japanese Integra XSi launch table",
    });
    expect(corrected.blockers).toEqual([]);
  });

  it("returns a blocked review to research and does not offer a publish decision", () => {
    const blocked = addReviewFinding(review(), compressionFinding);
    const complete = completeAdversarialReview(blocked, "return-for-research", "2026-07-23T05:30:00.000Z");

    expect(complete.state).toBe("complete");
    expect(complete.verdict).toBe("return-for-research");
    expect(complete.completedAt).toBe("2026-07-23T05:30:00.000Z");
  });

  it("allows a clean review to pass to owner release but rejects non-reviewer actors", () => {
    const clean = completeAdversarialReview(review(), "pass-to-owner-release", "2026-07-23T05:30:00.000Z");
    expect(clean.verdict).toBe("pass-to-owner-release");

    expect(() => startAdversarialReview({
      id: "review-b16a-invalid",
      dossierId: "dossier-b16a",
      reviewer: { id: "owner-not-reviewer", displayName: "Owner", role: "owner" },
      startedAt: "2026-07-23T04:00:00.000Z",
      reopenedSourceIds: [],
    })).toThrow("Only a reviewer actor can change an adversarial review.");
  });
});
