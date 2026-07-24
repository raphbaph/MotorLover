import {
  addReviewDiff,
  addReviewFinding,
  completeAdversarialReview,
  reviewDiffSchema,
  reviewFindingSchema,
  startAdversarialReview,
} from "../../domain/reviews";

const reviewer = {
  id: "reviewer-b16a-wp13",
  displayName: "Independent B16A reviewer",
  role: "reviewer" as const,
};

const finding = (input: Parameters<typeof reviewFindingSchema.parse>[0]) => reviewFindingSchema.parse(input);

let review = startAdversarialReview({
  id: "review-b16a-wp13",
  dossierId: "dossier-b16a",
  reviewer,
  startedAt: "2026-07-24T00:00:00.000Z",
  reopenedSourceIds: [
    "source-honda-sports-drive-b16a-jp",
    "source-honda-b16a-en",
    "source-honda-b16a-ja",
    "source-honda-vtec-1989",
    "source-jstage-vtec-mechanism-1989",
    "source-automotive-engineering-b16a-1989",
    "source-epa-compliance-data",
    "source-nhtsa-vpic-api",
  ],
  contradictionSearchLog: [
    "Compared the Honda Japan 10.2:1 launch table with Honda Global's later 10.5:1 summary and a period Automotive Engineering reprint.",
    "Compared Honda's Japanese and English application histories without collapsing their market/grouping scopes.",
    "Rechecked the VTEC mechanism and ECU operating-condition language across Honda's English and Japanese pages.",
    "Checked government portals for a matched US B16A3 record; no publication-safe record was reopened.",
  ],
});

review = addReviewFinding(review, finding({
  id: "finding-b16a-compression-launch-scope",
  dossierId: "dossier-b16a",
  targetKind: "claim",
  title: "Launch compression value needs an explicit application scope",
  summary: "The 10.2:1 value is usable only as the 1989 Japanese Integra XSi launch-table value.",
  severity: "moderate",
  status: "open",
  claimIds: ["claim-b16a-compression-ratio-japan-1989"],
  sourceIds: ["source-honda-sports-drive-b16a-jp", "source-automotive-engineering-b16a-1989"],
  blocksRelease: false,
  reviewer,
  createdAt: "2026-07-24T00:10:00.000Z",
  updatedAt: "2026-07-24T00:10:00.000Z",
}));
review = addReviewDiff(review, reviewDiffSchema.parse({
  id: "diff-b16a-compression-launch-scope",
  findingId: "finding-b16a-compression-launch-scope",
  claimId: "claim-b16a-compression-ratio-japan-1989",
  originalValue: { kind: "measurement", rawValue: "10.2", rawUnit: ":1", normalized: { value: 10.2, unit: "ratio" } },
  correctedValue: { kind: "measurement", rawValue: "10.2", rawUnit: ":1", normalized: { value: 10.2, unit: "ratio" } },
  originalQualifiers: [
    { kind: "market", value: "Japan" },
    { kind: "model-year", start: 1989, end: 1989 },
  ],
  correctedQualifiers: [
    { kind: "market", value: "Japan" },
    { kind: "model-year", start: 1989, end: 1989 },
    { kind: "custom", label: "source-context", value: "1989 Japanese Integra XSi launch table" },
  ],
  reason: "Preserve the original 10.2:1 value while recording the exact launch-table context; do not generalize it to the B16A family.",
  actor: reviewer,
  createdAt: "2026-07-24T00:20:00.000Z",
}));

review = addReviewFinding(review, finding({
  id: "finding-b16a-compression-family-scope",
  dossierId: "dossier-b16a",
  targetKind: "claim",
  title: "B16A-family compression summary remains unresolved",
  summary: "Honda Global reports 10.5:1 in a later technology discussion while the launch table and period corroboration report 10.2:1.",
  severity: "major",
  status: "open",
  claimIds: ["claim-b16a-compression-ratio-japan-1989", "claim-b16a-compression-ratio-global-history"],
  sourceIds: ["source-honda-sports-drive-b16a-jp", "source-honda-b16a-en", "source-automotive-engineering-b16a-1989"],
  blocksRelease: true,
  reviewer,
  createdAt: "2026-07-24T00:21:00.000Z",
  updatedAt: "2026-07-24T00:21:00.000Z",
}));

review = addReviewFinding(review, finding({
  id: "finding-b16a-vtec-switch-conditions",
  dossierId: "dossier-b16a",
  targetKind: "claim",
  title: "VTEC switch range is condition-dependent",
  summary: "The approximate 4,800–5,200 rpm range is not a universal rpm-only trigger; Honda also names engine load and vehicle speed.",
  severity: "moderate",
  status: "open",
  claimIds: ["claim-b16a-vtec-switch-range"],
  sourceIds: ["source-honda-b16a-en", "source-honda-b16a-ja"],
  blocksRelease: false,
  reviewer,
  createdAt: "2026-07-24T00:22:00.000Z",
  updatedAt: "2026-07-24T00:22:00.000Z",
}));
review = addReviewDiff(review, reviewDiffSchema.parse({
  id: "diff-b16a-vtec-switch-conditions",
  findingId: "finding-b16a-vtec-switch-conditions",
  claimId: "claim-b16a-vtec-switch-range",
  originalValue: { kind: "measurement", rawValue: "4,800–5,200", rawUnit: "rpm" },
  correctedValue: { kind: "measurement", rawValue: "4,800–5,200", rawUnit: "rpm" },
  originalQualifiers: [{ kind: "market", value: "Japan" }],
  correctedQualifiers: [
    { kind: "market", value: "Japan" },
    { kind: "test-condition", value: "ECU senses engine speed, engine load, and vehicle speed" },
  ],
  reason: "Keep the source's approximate range but record the ECU conditions and avoid presenting a fixed rpm-only threshold.",
  actor: reviewer,
  createdAt: "2026-07-24T00:23:00.000Z",
}));

review = addReviewFinding(review, finding({
  id: "finding-b16a-us-b16a3-evidence",
  dossierId: "dossier-b16a",
  targetKind: "application",
  title: "US B16A3 record is not publication-ready",
  summary: "EPA and vPIC remain discovery paths; no matched period primary record for the 1994 US application and output was reopened.",
  severity: "major",
  status: "open",
  claimIds: [],
  sourceIds: ["source-epa-compliance-data", "source-nhtsa-vpic-api"],
  blocksRelease: true,
  reviewer,
  createdAt: "2026-07-24T00:24:00.000Z",
  updatedAt: "2026-07-24T00:24:00.000Z",
}));

review = addReviewFinding(review, finding({
  id: "finding-b16a-documentary-media-rights",
  dossierId: "dossier-b16a",
  targetKind: "media",
  title: "Documentary media remains rights-gated",
  summary: "J-STAGE figures, brochure scans, and repository-level image leads lack per-asset permission or license clearance.",
  severity: "major",
  status: "open",
  claimIds: [],
  sourceIds: ["source-jstage-vtec-mechanism-1989", "source-honda-del-sol-brochure-1994-importarchive", "source-wikimedia-commons-api"],
  blocksRelease: true,
  reviewer,
  createdAt: "2026-07-24T00:25:00.000Z",
  updatedAt: "2026-07-24T00:25:00.000Z",
}));

export const b16aAdversarialReview = completeAdversarialReview(review, "return-for-research", "2026-07-24T00:30:00.000Z");

export type B16aAdversarialReview = typeof b16aAdversarialReview;
