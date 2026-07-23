import { z } from "zod";

import {
  applicationIdSchema,
  auditFieldsSchema,
  dateSchema,
  entityIdSchema,
  sourceIdSchema,
} from "./common";

const entityBaseSchema = z.object({
  id: entityIdSchema,
  canonicalName: z.string().trim().min(1),
  aliases: z.array(z.string().trim().min(1)).default([]),
  summary: z.string().trim().min(1).optional(),
  audit: auditFieldsSchema,
});

export const engineFamilySchema = entityBaseSchema.extend({
  kind: z.literal("engine-family"),
  engineeringLineageOwnerId: entityIdSchema.optional(),
});

export const engineVariantSchema = entityBaseSchema.extend({
  kind: z.literal("engine-variant"),
  familyId: entityIdSchema,
  officialEngineCodes: z.array(z.string().trim().min(1)).min(1),
  boundaryReasons: z
    .array(
      z.enum([
        "official-engine-code",
        "displacement-or-rotating-geometry",
        "induction-system",
        "cylinder-head-or-valve-train",
        "compression-ratio",
        "fuel-delivery-system",
        "rated-output-or-torque",
        "emissions-market-calibration",
        "important-internal-hardware",
      ]),
    )
    .min(1),
});

export const engineRevisionSchema = entityBaseSchema.extend({
  kind: z.literal("engine-revision"),
  variantId: entityIdSchema,
  effectiveFrom: dateSchema.optional(),
  effectiveTo: dateSchema.optional(),
  qualification: z.string().trim().min(1),
});

export const vehicleModelSchema = entityBaseSchema.extend({
  kind: z.literal("vehicle-model"),
  marque: z.string().trim().min(1),
});

export const vehicleGenerationSchema = entityBaseSchema.extend({
  kind: z.literal("vehicle-generation"),
  vehicleModelId: entityIdSchema,
  generationCode: z.string().trim().min(1).optional(),
  productionStart: dateSchema.optional(),
  productionEnd: dateSchema.optional(),
});

export const passengerBodyStyleSchema = z.enum([
  "coupe",
  "sedan",
  "hatchback",
  "wagon",
  "convertible",
  "roadster",
  "homologation-special",
  "other-eligible-passenger-car",
]);

export const vehicleVariantSchema = entityBaseSchema.extend({
  kind: z.literal("vehicle-variant"),
  vehicleGenerationId: entityIdSchema,
  market: z.string().trim().min(1),
  bodyStyle: passengerBodyStyleSchema,
  modelYearStart: z.number().int().gte(1980),
  modelYearEnd: z.number().int().gte(1980).optional(),
  trim: z.string().trim().min(1).optional(),
});

export const organizationSchema = entityBaseSchema.extend({
  kind: z.literal("organization"),
  organizationRoles: z
    .array(
      z.enum([
        "engineering-lineage-owner",
        "designer-or-co-developer",
        "manufacturer",
        "manufacturing-plant",
        "brand-designation",
        "licensee-or-customer-marque",
      ]),
    )
    .min(1),
});

export const technologySchema = entityBaseSchema.extend({
  kind: z.literal("technology"),
});

export const mediaAssetSchema = entityBaseSchema.extend({
  kind: z.literal("media-asset"),
  mediaType: z.enum(["photograph", "illustration", "diagram", "animation", "audio", "video"]),
  provenance: z.object({
    creator: z.string().trim().min(1),
    sourceId: sourceIdSchema.optional(),
    sourceUrl: z.url().optional(),
    license: z.string().trim().min(1),
    attribution: z.string().trim().min(1),
    permittedUses: z.array(z.enum(["public-web", "social", "editorial", "internal-only"])).min(1),
  }),
  documentaryStatus: z.enum(["documentary", "illustrative", "simplified-diagram"]),
  altText: z.string().trim().min(1),
});

export const entitySchema = z.discriminatedUnion("kind", [
  engineFamilySchema,
  engineVariantSchema,
  engineRevisionSchema,
  vehicleModelSchema,
  vehicleGenerationSchema,
  vehicleVariantSchema,
  organizationSchema,
  technologySchema,
  mediaAssetSchema,
]);

export const applicationSchema = z
  .object({
    id: applicationIdSchema,
    engineVariantId: entityIdSchema,
    engineRevisionId: entityIdSchema.optional(),
    vehicleVariantId: entityIdSchema,
    market: z.string().trim().min(1),
    modelYearStart: z.number().int().gte(1980),
    modelYearEnd: z.number().int().gte(1980).optional(),
    transmission: z.string().trim().min(1).optional(),
    calibrationDescription: z.string().trim().min(1).optional(),
    audit: auditFieldsSchema,
  })
  .superRefine((application, ctx) => {
    if (
      application.modelYearEnd !== undefined &&
      application.modelYearEnd < application.modelYearStart
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["modelYearEnd"],
        message: "Application model-year end cannot precede its start.",
      });
    }
  });

export type Entity = z.infer<typeof entitySchema>;
export type Application = z.infer<typeof applicationSchema>;
