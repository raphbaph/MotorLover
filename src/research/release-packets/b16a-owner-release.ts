import { releasePacketSchema } from "../../domain/release-packets";
import { validatedB16aStagingDossier } from "../dossiers/b16a-staging";
import { b16aAdversarialReview } from "../reviews/b16a-adversarial";

const openReviewBlockers = b16aAdversarialReview.findings
  .filter((finding) => finding.blocksRelease && finding.status === "open")
  .map((finding) => finding.summary);

export const b16aOwnerReleasePacket = releasePacketSchema.parse({
  id: "release-packet-b16a-wp14-preview",
  subjectEntityId: "engine-variant-honda-b16a",
  preparedAt: "2026-07-24T00:00:00.000Z",
  whyItMatters: "Honda's B16A made a compact naturally aspirated engine reconcile daily usability with high-rpm power through VTEC.",
  coverageSummary: "The preview covers identity, launch specifications, VTEC operation, architecture, applications, calculations, disputes, and unknowns.",
  sourceQualitySummary: "Honda primary pages lead the core mechanism and launch claims; the Automotive Engineering reprint adds period corroboration for the 10.2:1 launch context, while J-STAGE and government portals remain corroboration or discovery inputs until reopened for exact use.",
  materialAdversarialCorrections: [
    ...b16aAdversarialReview.diffs.map((diff) => diff.reason),
    "Kept Civic and CR-X application dates grouped by their source context rather than collapsing them into one universal application date.",
  ],
  remainingBlockers: openReviewBlockers,
  disclosedConflictIds: validatedB16aStagingDossier.conflicts.map((conflict) => conflict.id),
  knownGaps: validatedB16aStagingDossier.unknowns.map((unknown) => unknown.topic),
  mediaRightsSummary: "The original MotorLover mechanism diagram is illustrative and owned by the project; documentary candidates remain permission-gated or require per-file review.",
  ownerDecision: "returned-for-research",
  ownerDecisionNotes: `WP-13 review ${b16aAdversarialReview.id} returned the dossier for targeted research after the compression-ratio scope finding; ${openReviewBlockers.length} release blockers remain before approval.`,
});

export type B16aOwnerReleasePacket = typeof b16aOwnerReleasePacket;
