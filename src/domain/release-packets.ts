import { z } from "zod";

import { conflictIdSchema, entityIdSchema, releasePacketIdSchema, timestampSchema } from "./common";

export const releasePacketSchema = z.object({
  id: releasePacketIdSchema,
  subjectEntityId: entityIdSchema,
  preparedAt: timestampSchema,
  whyItMatters: z.string().trim().min(1),
  coverageSummary: z.string().trim().min(1),
  sourceQualitySummary: z.string().trim().min(1),
  materialAdversarialCorrections: z.array(z.string().trim().min(1)).default([]),
  remainingBlockers: z.array(z.string().trim().min(1)).default([]),
  disclosedConflictIds: z.array(conflictIdSchema).default([]),
  knownGaps: z.array(z.string().trim().min(1)).default([]),
  mediaRightsSummary: z.string().trim().min(1),
  publicPreviewUrl: z.url().optional(),
  ownerDecision: z.enum(["pending", "approved", "returned-for-research", "rejected"]),
  ownerDecisionNotes: z.string().trim().min(1).optional(),
});

export type ReleasePacket = z.infer<typeof releasePacketSchema>;
