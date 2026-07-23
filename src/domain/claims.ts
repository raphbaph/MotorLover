import { z } from "zod";

import {
  applicationIdSchema,
  auditFieldsSchema,
  calculationIdSchema,
  claimIdSchema,
  dateSchema,
  entityIdSchema,
  publicEvidenceStateSchema,
  sourceIdSchema,
  workflowStateSchema,
} from "./common";
import { sourceLocatorSchema } from "./sources";

const marketQualifierSchema = z.object({
  kind: z.literal("market"),
  value: z.string().trim().min(1),
});

const modelYearQualifierSchema = z
  .object({
    kind: z.literal("model-year"),
    start: z.number().int().gte(1980),
    end: z.number().int().gte(1980).optional(),
  })
  .superRefine((qualifier, ctx) => {
    if (qualifier.end !== undefined && qualifier.end < qualifier.start) {
      ctx.addIssue({
        code: "custom",
        path: ["end"],
        message: "Model-year qualifier end cannot precede its start.",
      });
    }
  });

const dateRangeQualifierSchema = z
  .object({
    kind: z.literal("date-range"),
    start: dateSchema.optional(),
    end: dateSchema.optional(),
  })
  .superRefine((qualifier, ctx) => {
    if (qualifier.start && qualifier.end && qualifier.end < qualifier.start) {
      ctx.addIssue({
        code: "custom",
        path: ["end"],
        message: "Date-range end cannot precede its start.",
      });
    }
  });

export const claimQualifierSchema = z.discriminatedUnion("kind", [
  marketQualifierSchema,
  modelYearQualifierSchema,
  dateRangeQualifierSchema,
  z.object({ kind: z.literal("engine-revision"), revisionId: entityIdSchema }),
  z.object({ kind: z.literal("vehicle-application"), applicationId: applicationIdSchema }),
  z.object({ kind: z.literal("transmission"), value: z.string().trim().min(1) }),
  z.object({ kind: z.literal("fuel-grade"), value: z.string().trim().min(1) }),
  z.object({ kind: z.literal("rating-standard"), value: z.string().trim().min(1) }),
  z.object({ kind: z.literal("engine-speed"), rpm: z.number().positive() }),
  z.object({ kind: z.literal("test-condition"), value: z.string().trim().min(1) }),
  z.object({ kind: z.literal("source-publication-date"), value: dateSchema }),
  z.object({ kind: z.literal("custom"), label: z.string().trim().min(1), value: z.string().trim().min(1) }),
]);

export const claimSubjectSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("entity"), entityId: entityIdSchema }),
  z.object({ kind: z.literal("application"), applicationId: applicationIdSchema }),
]);

export const claimValueSchema = z.object({
  kind: z.enum(["measurement", "text", "boolean", "structured"]),
  rawValue: z.string().trim().min(1),
  rawUnit: z.string().trim().min(1).optional(),
  normalized: z
    .object({
      value: z.number().finite(),
      unit: z.string().trim().min(1),
    })
    .optional(),
});

const sourcedClaimProvenanceSchema = z.object({
  origin: z.literal("source"),
  sourceId: sourceIdSchema,
  locators: z.array(sourceLocatorSchema).min(1),
  sourceLanguage: z.string().trim().min(2),
  extraction: z.object({
    actorId: z.string().trim().min(1),
    method: z.enum(["manual", "assisted-extraction", "importer", "api"]),
  }),
});

const calculatedClaimProvenanceSchema = z.object({
  origin: z.literal("calculation"),
  calculationId: calculationIdSchema,
  inputClaimIds: z.array(claimIdSchema).min(1),
  extraction: z.object({
    actorId: z.string().trim().min(1),
    method: z.literal("calculation"),
  }),
});

export const claimSchema = z
  .object({
    id: claimIdSchema,
    subject: claimSubjectSchema,
    predicate: z.string().trim().min(1),
    value: claimValueSchema,
    qualifiers: z.array(claimQualifierSchema).default([]),
    provenance: z.discriminatedUnion("origin", [
      sourcedClaimProvenanceSchema,
      calculatedClaimProvenanceSchema,
    ]),
    workflowState: workflowStateSchema,
    publicEvidenceState: publicEvidenceStateSchema,
    reviewNotes: z.array(z.string().trim().min(1)).default([]),
    audit: auditFieldsSchema,
  })
  .superRefine((claim, ctx) => {
    if (claim.provenance.origin === "calculation" && claim.publicEvidenceState !== "calculated") {
      ctx.addIssue({
        code: "custom",
        path: ["publicEvidenceState"],
        message: "A calculated claim must be publicly labeled Calculated.",
      });
    }
    if (claim.provenance.origin === "source" && claim.publicEvidenceState === "calculated") {
      ctx.addIssue({
        code: "custom",
        path: ["publicEvidenceState"],
        message: "A source-derived claim cannot be publicly labeled Calculated.",
      });
    }
  });

export type Claim = z.infer<typeof claimSchema>;
export type ClaimQualifier = z.infer<typeof claimQualifierSchema>;
