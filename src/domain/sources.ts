import { z } from "zod";

import { dateSchema, sourceIdSchema, timestampSchema } from "./common";

export const sourceLocatorSchema = z.object({
  kind: z.enum([
    "page",
    "section",
    "heading",
    "table",
    "figure",
    "timestamp",
    "api-path",
    "archive-reference",
    "other",
  ]),
  value: z.string().trim().min(1),
  note: z.string().trim().min(1).optional(),
});

export const sourceSchema = z
  .object({
    id: sourceIdSchema,
    publisher: z.string().trim().min(1),
    title: z.string().trim().min(1),
    canonicalUrl: z.url().optional(),
    identifier: z.string().trim().min(1).optional(),
    publicationDate: dateSchema.optional(),
    retrievalDate: dateSchema,
    sourceLanguage: z.string().trim().min(2),
    sourceType: z.enum([
      "homologation-or-certification-record",
      "factory-technical-document",
      "manufacturer-history-publication",
      "service-manual",
      "professional-engineering-publication",
      "period-technical-journalism",
      "specialist-reference-work",
      "established-database",
      "forum-or-listing-lead",
      "government-dataset",
      "media-repository",
    ]),
    authorityContext: z.string().trim().min(1),
    coverage: z.object({
      geographies: z.array(z.string().trim().min(1)).min(1),
      modelYears: z.string().trim().min(1).optional(),
    }),
    accessMethod: z.enum(["public-web", "api", "physical-copy", "licensed-access", "archive"]),
    reuseStatus: z.enum([
      "citation-only",
      "publicly-reusable-with-attribution",
      "permission-required",
      "unknown",
    ]),
    archivalStatus: z.enum(["archived", "metadata-only", "not-archived", "unknown"]),
    refreshPolicy: z.string().trim().min(1),
    knownLimitations: z.array(z.string().trim().min(1)).default([]),
    contentFingerprint: z.string().trim().min(1).optional(),
    registeredAt: timestampSchema,
  })
  .superRefine((source, ctx) => {
    if (!source.canonicalUrl && !source.identifier) {
      ctx.addIssue({
        code: "custom",
        path: ["canonicalUrl"],
        message: "A registered source needs a canonical URL or stable identifier.",
      });
    }
  });

export type Source = z.infer<typeof sourceSchema>;
export type SourceLocator = z.infer<typeof sourceLocatorSchema>;
