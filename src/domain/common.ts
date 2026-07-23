import { z } from "zod";

export const identifierSchema = z
  .string()
  .regex(/^[a-z][a-z0-9-]*$/, "Use a lowercase, hyphenated identifier.");

export const dateSchema = z.iso.date();
export const timestampSchema = z.iso.datetime({ offset: true });

export const entityIdSchema = identifierSchema.brand<"EntityId">();
export const sourceIdSchema = identifierSchema.brand<"SourceId">();
export const claimIdSchema = identifierSchema.brand<"ClaimId">();
export const applicationIdSchema = identifierSchema.brand<"ApplicationId">();
export const conflictIdSchema = identifierSchema.brand<"ConflictId">();
export const calculationIdSchema = identifierSchema.brand<"CalculationId">();
export const releasePacketIdSchema = identifierSchema.brand<"ReleasePacketId">();

export const publicEvidenceStateSchema = z.enum([
  "verified",
  "best-supported",
  "disputed",
  "approximate",
  "unknown",
  "calculated",
]);

export const workflowStateSchema = z.enum([
  "research-assembly",
  "adversarial-review",
  "owner-release",
  "published",
  "returned-for-research",
  "rejected",
]);

export const actorSchema = z.object({
  id: identifierSchema,
  displayName: z.string().trim().min(1),
  role: z.enum(["researcher", "reviewer", "owner", "system"]),
});

export const auditFieldsSchema = z.object({
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
  createdBy: actorSchema,
  updatedBy: actorSchema,
});

export type PublicEvidenceState = z.infer<typeof publicEvidenceStateSchema>;
export type WorkflowState = z.infer<typeof workflowStateSchema>;
export type Actor = z.infer<typeof actorSchema>;
