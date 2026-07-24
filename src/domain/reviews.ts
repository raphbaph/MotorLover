import { z } from "zod";

import { claimQualifierSchema, claimValueSchema } from "./claims";
import { actorSchema, claimIdSchema, identifierSchema, sourceIdSchema, timestampSchema, type Actor } from "./common";

export const reviewSeveritySchema = z.enum(["blocker", "major", "moderate", "minor", "info"]);
export const reviewFindingStatusSchema = z.enum(["open", "corrected", "accepted", "waived"]);
export const reviewTargetKindSchema = z.enum(["claim", "source", "application", "media"]);

export const reviewFindingSchema = z
  .object({
    id: identifierSchema,
    dossierId: identifierSchema,
    targetKind: reviewTargetKindSchema,
    title: z.string().trim().min(1),
    summary: z.string().trim().min(1),
    severity: reviewSeveritySchema,
    status: reviewFindingStatusSchema,
    claimIds: z.array(claimIdSchema).default([]),
    sourceIds: z.array(sourceIdSchema).default([]),
    blocksRelease: z.boolean(),
    reviewer: actorSchema,
    createdAt: timestampSchema,
    updatedAt: timestampSchema,
  })
  .superRefine((finding, ctx) => {
    if (finding.claimIds.length === 0 && finding.sourceIds.length === 0) {
      ctx.addIssue({ code: "custom", path: ["claimIds"], message: "A finding must reference a claim or source." });
    }
    if (finding.reviewer.role !== "reviewer") {
      ctx.addIssue({ code: "custom", path: ["reviewer", "role"], message: "Review findings require a reviewer actor." });
    }
    if (finding.blocksRelease && !["blocker", "major"].includes(finding.severity)) {
      ctx.addIssue({ code: "custom", path: ["severity"], message: "A release-blocking finding must be blocker or major severity." });
    }
  });

export type ReviewFinding = z.infer<typeof reviewFindingSchema>;

export const reviewDiffSchema = z.object({
  id: identifierSchema,
  findingId: identifierSchema,
  claimId: claimIdSchema,
  originalValue: claimValueSchema,
  correctedValue: claimValueSchema,
  originalQualifiers: z.array(claimQualifierSchema).default([]),
  correctedQualifiers: z.array(claimQualifierSchema).default([]),
  reason: z.string().trim().min(1),
  actor: actorSchema,
  createdAt: timestampSchema,
});

export type ReviewDiff = z.infer<typeof reviewDiffSchema>;

export const reviewDecisionSchema = z.enum(["return-for-research", "pass-to-owner-release"]);
export type ReviewDecision = z.infer<typeof reviewDecisionSchema>;

export const adversarialReviewSchema = z
  .object({
    id: identifierSchema,
    dossierId: identifierSchema,
    reviewer: actorSchema,
    state: z.enum(["in-progress", "complete"]),
    verdict: reviewDecisionSchema.or(z.literal("pending")),
    findings: z.array(reviewFindingSchema),
    diffs: z.array(reviewDiffSchema),
    reopenedSourceIds: z.array(sourceIdSchema),
    contradictionSearchLog: z.array(z.string().trim().min(1)),
    blockers: z.array(identifierSchema),
    startedAt: timestampSchema,
    completedAt: timestampSchema.optional(),
  })
  .superRefine((review, ctx) => {
    if (review.reviewer.role !== "reviewer") {
      ctx.addIssue({ code: "custom", path: ["reviewer", "role"], message: "Adversarial reviews require a reviewer actor." });
    }
    if (review.state === "complete" && review.verdict === "pending") {
      ctx.addIssue({ code: "custom", path: ["verdict"], message: "A complete review must have a verdict." });
    }
    if (review.state === "complete" && !review.completedAt) {
      ctx.addIssue({ code: "custom", path: ["completedAt"], message: "A complete review must record completion time." });
    }
    const openBlockers = review.findings.filter((finding) => finding.blocksRelease && finding.status === "open");
    if (review.verdict === "pass-to-owner-release" && openBlockers.length > 0) {
      ctx.addIssue({ code: "custom", path: ["verdict"], message: "A review with open blockers cannot pass to owner release." });
    }
  });

export type AdversarialReview = z.infer<typeof adversarialReviewSchema>;

const reviewerOnly = (actor: Actor) => {
  if (actor.role !== "reviewer") throw new Error("Only a reviewer actor can change an adversarial review.");
};

export function startAdversarialReview(input: {
  id: string;
  dossierId: string;
  reviewer: Actor;
  startedAt: string;
  reopenedSourceIds: string[];
  contradictionSearchLog?: string[];
}): AdversarialReview {
  reviewerOnly(input.reviewer);
  return adversarialReviewSchema.parse({
    id: input.id,
    dossierId: input.dossierId,
    reviewer: input.reviewer,
    state: "in-progress",
    verdict: "pending",
    findings: [],
    diffs: [],
    reopenedSourceIds: input.reopenedSourceIds,
    contradictionSearchLog: input.contradictionSearchLog ?? [],
    blockers: [],
    startedAt: input.startedAt,
  });
}

export function addReviewFinding(review: AdversarialReview, finding: ReviewFinding): AdversarialReview {
  const current = adversarialReviewSchema.parse(review);
  reviewerOnly(current.reviewer);
  if (current.state !== "in-progress") throw new Error("Cannot add a finding to a completed review.");
  if (finding.dossierId !== current.dossierId) throw new Error("Review finding dossier does not match the review.");

  const next = {
    ...current,
    findings: [...current.findings, reviewFindingSchema.parse(finding)],
    blockers: finding.blocksRelease && finding.status === "open" ? [...current.blockers, finding.id] : current.blockers,
  };
  return adversarialReviewSchema.parse(next);
}

export function addReviewDiff(review: AdversarialReview, diff: ReviewDiff): AdversarialReview {
  const current = adversarialReviewSchema.parse(review);
  reviewerOnly(current.reviewer);
  if (current.state !== "in-progress") throw new Error("Cannot add a correction diff to a completed review.");
  if (!current.findings.some((finding) => finding.id === diff.findingId)) {
    throw new Error(`Review finding not found: ${diff.findingId}`);
  }

  const parsedDiff = reviewDiffSchema.parse(diff);
  const findings = current.findings.map((finding) =>
    finding.id === diff.findingId && finding.status === "open"
      ? { ...finding, status: "corrected" as const, updatedAt: diff.createdAt }
      : finding,
  );
  return adversarialReviewSchema.parse({
    ...current,
    findings,
    diffs: [...current.diffs, parsedDiff],
    blockers: current.blockers.filter((blocker) => blocker !== diff.findingId),
  });
}

export function completeAdversarialReview(review: AdversarialReview, decision: ReviewDecision, completedAt: string): AdversarialReview {
  const current = adversarialReviewSchema.parse(review);
  reviewerOnly(current.reviewer);
  if (current.state !== "in-progress") throw new Error("Review is already complete.");
  if (decision === "pass-to-owner-release" && current.blockers.length > 0) {
    throw new Error("A review with open blockers must return for research.");
  }

  return adversarialReviewSchema.parse({
    ...current,
    state: "complete",
    verdict: decision,
    completedAt,
  });
}
