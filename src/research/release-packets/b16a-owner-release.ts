import { releasePacketSchema } from "../../domain/release-packets";
import { validatedB16aStagingDossier } from "../dossiers/b16a-staging";

export const b16aOwnerReleasePacket = releasePacketSchema.parse({
  id: "release-packet-b16a-wp14-preview",
  subjectEntityId: "engine-variant-honda-b16a",
  preparedAt: "2026-07-23T00:00:00.000Z",
  whyItMatters: "Honda's B16A made a compact naturally aspirated engine reconcile daily usability with high-rpm power through VTEC.",
  coverageSummary: "The preview covers identity, launch specifications, VTEC operation, architecture, applications, calculations, disputes, and unknowns.",
  sourceQualitySummary: "Honda primary pages lead the core mechanism and launch claims; J-STAGE and government portals remain corroboration or discovery inputs until reopened for exact use.",
  materialAdversarialCorrections: [
    "Preserved the Honda global 10.5:1 compression-ratio value as a separate disputed claim instead of overwriting the 1989 Japanese 10.2:1 table value.",
    "Kept Civic and CR-X application dates grouped by their source context rather than collapsing them into one universal application date.",
  ],
  remainingBlockers: [
    "Resolve or explicitly scope the 10.2:1 versus 10.5:1 compression-ratio conflict before unqualified public prose.",
    "Reopen a matched primary US-market record for B16A3 application and output.",
    "Clear any required documentary media on a per-asset rights basis.",
  ],
  disclosedConflictIds: validatedB16aStagingDossier.conflicts.map((conflict) => conflict.id),
  knownGaps: validatedB16aStagingDossier.unknowns.map((unknown) => unknown.topic),
  mediaRightsSummary: "The original MotorLover mechanism diagram is illustrative and owned by the project; documentary candidates remain permission-gated or require per-file review.",
  ownerDecision: "returned-for-research",
  ownerDecisionNotes: "WP-13 review found a material compression-ratio context conflict and unresolved US/media evidence. Return for targeted research before approval.",
});

export type B16aOwnerReleasePacket = typeof b16aOwnerReleasePacket;
