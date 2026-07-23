import { z } from "zod";

import { claimIdSchema, conflictIdSchema, workflowStateSchema } from "./common";

export const conflictSchema = z
  .object({
    id: conflictIdSchema,
    title: z.string().trim().min(1),
    claimIds: z.array(claimIdSchema).min(2),
    contextComparison: z
      .array(
        z.object({
          claimId: claimIdSchema,
          contextMatches: z.boolean(),
          notes: z.string().trim().min(1),
        }),
      )
      .min(2),
    preferredClaimId: claimIdSchema.optional(),
    preferenceReason: z.string().trim().min(1).optional(),
    blocksRelease: z.boolean(),
    publicExplanation: z.string().trim().min(1),
    workflowState: workflowStateSchema,
  })
  .superRefine((conflict, ctx) => {
    const distinctClaimIds = new Set(conflict.claimIds);
    if (distinctClaimIds.size !== conflict.claimIds.length) {
      ctx.addIssue({ code: "custom", path: ["claimIds"], message: "Conflict claim IDs must be unique." });
    }
    if (conflict.preferredClaimId && !distinctClaimIds.has(conflict.preferredClaimId)) {
      ctx.addIssue({
        code: "custom",
        path: ["preferredClaimId"],
        message: "The preferred claim must be one of the preserved conflict claims.",
      });
    }
    if (conflict.preferredClaimId && !conflict.preferenceReason) {
      ctx.addIssue({
        code: "custom",
        path: ["preferenceReason"],
        message: "A preferred interpretation needs a recorded reason.",
      });
    }
    const comparisonIds = new Set(conflict.contextComparison.map((comparison) => comparison.claimId));
    if (comparisonIds.size !== conflict.contextComparison.length) {
      ctx.addIssue({
        code: "custom",
        path: ["contextComparison"],
        message: "Each conflicting claim needs one context comparison record.",
      });
    }
    for (const claimId of conflict.claimIds) {
      if (!comparisonIds.has(claimId)) {
        ctx.addIssue({
          code: "custom",
          path: ["contextComparison"],
          message: `Missing context comparison for conflict claim: ${claimId}`,
        });
      }
    }
  });

export type Conflict = z.infer<typeof conflictSchema>;
