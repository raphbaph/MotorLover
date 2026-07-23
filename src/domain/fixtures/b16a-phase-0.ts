import { z } from "zod";

import { calculationSchema } from "../calculations";
import { claimSchema } from "../claims";
import { conflictSchema } from "../conflicts";
import { applicationSchema, entitySchema } from "../entities";
import { sourceSchema } from "../sources";

const timestamp = "2026-07-23T00:00:00.000Z";

const owner = {
  id: "owner-raphael",
  displayName: "MotorLover owner",
  role: "owner" as const,
};

const researcher = {
  id: "researcher-phase-zero",
  displayName: "Phase 0 fixture author",
  role: "researcher" as const,
};

const audit = {
  createdAt: timestamp,
  updatedAt: timestamp,
  createdBy: researcher,
  updatedBy: researcher,
};

/**
 * This is deliberately a contract fixture, not a published B16A dossier. Its
 * records demonstrate context and provenance shapes that later research must
 * replace with reopened, exact evidence.
 */
export const b16aPhase0Fixture = {
  entities: [
    {
      id: "organization-honda",
      kind: "organization",
      canonicalName: "Honda Motor Co., Ltd.",
      aliases: ["Honda"],
      organizationRoles: ["engineering-lineage-owner", "manufacturer"],
      audit,
    },
    {
      id: "engine-family-honda-b-series",
      kind: "engine-family",
      canonicalName: "Honda B-series",
      aliases: ["B series"],
      summary: "Honda's B-series passenger-car engine lineage.",
      engineeringLineageOwnerId: "organization-honda",
      audit,
    },
    {
      id: "engine-variant-honda-b16a",
      kind: "engine-variant",
      canonicalName: "Honda B16A",
      aliases: ["B16A (Japan)"],
      familyId: "engine-family-honda-b-series",
      officialEngineCodes: ["B16A"],
      boundaryReasons: ["official-engine-code", "emissions-market-calibration"],
      audit,
    },
    {
      id: "engine-variant-honda-b16a3",
      kind: "engine-variant",
      canonicalName: "Honda B16A3",
      aliases: ["B16A3 (US)"],
      familyId: "engine-family-honda-b-series",
      officialEngineCodes: ["B16A3"],
      boundaryReasons: ["official-engine-code", "emissions-market-calibration"],
      audit,
    },
    {
      id: "engine-revision-b16a-japan-1989",
      kind: "engine-revision",
      canonicalName: "B16A Japanese-market launch revision",
      aliases: [],
      variantId: "engine-variant-honda-b16a",
      effectiveFrom: "1989-01-01",
      qualification: "Japanese-market launch application",
      audit,
    },
    {
      id: "engine-revision-b16a-japan-1991",
      kind: "engine-revision",
      canonicalName: "B16A Japanese-market later revision",
      aliases: [],
      variantId: "engine-variant-honda-b16a",
      effectiveFrom: "1991-01-01",
      qualification: "Japanese-market later application",
      audit,
    },
    {
      id: "vehicle-model-honda-integra",
      kind: "vehicle-model",
      canonicalName: "Honda Integra",
      aliases: [],
      marque: "Honda",
      audit,
    },
    {
      id: "vehicle-generation-honda-integra-da",
      kind: "vehicle-generation",
      canonicalName: "Honda Integra DA generation",
      aliases: ["DA Integra"],
      vehicleModelId: "vehicle-model-honda-integra",
      generationCode: "DA",
      audit,
    },
    {
      id: "vehicle-variant-honda-integra-xsi-japan-1989",
      kind: "vehicle-variant",
      canonicalName: "Honda Integra XSi (Japan, 1989)",
      aliases: [],
      vehicleGenerationId: "vehicle-generation-honda-integra-da",
      market: "Japan",
      bodyStyle: "coupe",
      modelYearStart: 1989,
      modelYearEnd: 1989,
      trim: "XSi",
      audit,
    },
    {
      id: "vehicle-model-honda-civic-del-sol",
      kind: "vehicle-model",
      canonicalName: "Honda Civic del Sol",
      aliases: ["Honda CR-X del Sol"],
      marque: "Honda",
      audit,
    },
    {
      id: "vehicle-generation-honda-civic-del-sol-eg",
      kind: "vehicle-generation",
      canonicalName: "Honda Civic del Sol EG generation",
      aliases: ["EG Civic del Sol"],
      vehicleModelId: "vehicle-model-honda-civic-del-sol",
      generationCode: "EG",
      audit,
    },
    {
      id: "vehicle-variant-honda-civic-del-sol-vtec-us-1994",
      kind: "vehicle-variant",
      canonicalName: "Honda Civic del Sol VTEC (United States, 1994)",
      aliases: [],
      vehicleGenerationId: "vehicle-generation-honda-civic-del-sol-eg",
      market: "United States",
      bodyStyle: "convertible",
      modelYearStart: 1994,
      modelYearEnd: 1994,
      trim: "VTEC",
      audit,
    },
  ],
  sources: [
    {
      id: "source-honda-b16a-en",
      publisher: "Honda Motor Co., Ltd.",
      title: "B16A: Honda's Innovative Engine with VTEC World-First Variable Valve Timing and Lift Technology",
      canonicalUrl: "https://global.honda/en/tech/engine/car/B16A_integra_vtec/",
      retrievalDate: "2026-07-23",
      sourceLanguage: "en",
      sourceType: "manufacturer-history-publication",
      authorityContext: "Manufacturer historical and technology publication for the B16A launch context.",
      coverage: { geographies: ["Japan"], modelYears: "1989 launch context" },
      accessMethod: "public-web",
      reuseStatus: "citation-only",
      archivalStatus: "metadata-only",
      refreshPolicy: "Reopen before a published claim changes or is approved.",
      knownLimitations: ["This Phase 0 fixture has not yet reopened every specification locator."],
      registeredAt: timestamp,
    },
    {
      id: "source-honda-b16a-ja",
      publisher: "Honda Motor Co., Ltd.",
      title: "B16A: VTEC世界初の可変バルブタイミング・リフト機構を搭載した革新的エンジン",
      canonicalUrl: "https://global.honda/jp/tech/engine/car/B16A_integra_vtec/",
      retrievalDate: "2026-07-23",
      sourceLanguage: "ja",
      sourceType: "manufacturer-history-publication",
      authorityContext: "Japanese-language manufacturer publication for home-market context.",
      coverage: { geographies: ["Japan"], modelYears: "1989 launch context" },
      accessMethod: "public-web",
      reuseStatus: "citation-only",
      archivalStatus: "metadata-only",
      refreshPolicy: "Reopen before a published claim changes or is approved.",
      knownLimitations: ["Translation and exact claim locators are still required."],
      registeredAt: timestamp,
    },
    {
      id: "source-epa-compliance-data",
      publisher: "United States Environmental Protection Agency",
      title: "Compliance and Fuel Economy Data",
      canonicalUrl: "https://www.epa.gov/compliance-and-fuel-economy-data",
      retrievalDate: "2026-07-23",
      sourceLanguage: "en",
      sourceType: "government-dataset",
      authorityContext: "US vehicle compliance and historical test-car data discovery source.",
      coverage: { geographies: ["United States"], modelYears: "Applicable historical US vehicle records" },
      accessMethod: "public-web",
      reuseStatus: "citation-only",
      archivalStatus: "metadata-only",
      refreshPolicy: "Use the applicable vehicle-level record, not this landing page, for publication.",
      knownLimitations: ["The registered landing page is not itself an application-level evidence locator."],
      registeredAt: timestamp,
    },
  ],
  applications: [
    {
      id: "application-b16a-integra-xsi-japan-1989",
      engineVariantId: "engine-variant-honda-b16a",
      engineRevisionId: "engine-revision-b16a-japan-1989",
      vehicleVariantId: "vehicle-variant-honda-integra-xsi-japan-1989",
      market: "Japan",
      modelYearStart: 1989,
      modelYearEnd: 1989,
      transmission: "manual",
      audit,
    },
    {
      id: "application-b16a3-civic-del-sol-vtec-us-1994",
      engineVariantId: "engine-variant-honda-b16a3",
      vehicleVariantId: "vehicle-variant-honda-civic-del-sol-vtec-us-1994",
      market: "United States",
      modelYearStart: 1994,
      modelYearEnd: 1994,
      transmission: "manual",
      audit,
    },
  ],
  claims: [
    {
      id: "claim-b16a-displacement-japan",
      subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
      predicate: "displacement",
      value: { kind: "measurement", rawValue: "1,595", rawUnit: "cc", normalized: { value: 1.595, unit: "L" } },
      qualifiers: [{ kind: "market", value: "Japan" }],
      provenance: {
        origin: "source",
        sourceId: "source-honda-b16a-en",
        locators: [{ kind: "heading", value: "B16A technology page", note: "Exact specification table locator remains a Phase 1 task." }],
        sourceLanguage: "en",
        extraction: { actorId: "researcher-phase-zero", method: "manual" },
      },
      workflowState: "research-assembly",
      publicEvidenceState: "approximate",
      reviewNotes: ["Phase 0 fixture only; verify the original specification source and exact locator before release."],
      audit,
    },
    {
      id: "claim-b16a-rated-power-japan-1989",
      subject: { kind: "application", applicationId: "application-b16a-integra-xsi-japan-1989" },
      predicate: "rated-power",
      value: { kind: "measurement", rawValue: "160", rawUnit: "PS", normalized: { value: 117.68, unit: "kW" } },
      qualifiers: [
        { kind: "market", value: "Japan" },
        { kind: "engine-revision", revisionId: "engine-revision-b16a-japan-1989" },
        { kind: "rating-standard", value: "JIS context to be verified" },
        { kind: "engine-speed", rpm: 7600 },
      ],
      provenance: {
        origin: "source",
        sourceId: "source-honda-b16a-ja",
        locators: [{ kind: "heading", value: "B16A technology page", note: "Exact rating locator remains a Phase 1 task." }],
        sourceLanguage: "ja",
        extraction: { actorId: "researcher-phase-zero", method: "manual" },
      },
      workflowState: "research-assembly",
      publicEvidenceState: "approximate",
      reviewNotes: ["Original PS unit is intentionally retained; do not silently substitute hp."],
      audit,
    },
    {
      id: "claim-b16a-rated-power-japan-1991",
      subject: { kind: "entity", entityId: "engine-revision-b16a-japan-1991" },
      predicate: "rated-power",
      value: { kind: "measurement", rawValue: "170", rawUnit: "PS", normalized: { value: 125.03, unit: "kW" } },
      qualifiers: [
        { kind: "market", value: "Japan" },
        { kind: "engine-revision", revisionId: "engine-revision-b16a-japan-1991" },
        { kind: "engine-speed", rpm: 7800 },
      ],
      provenance: {
        origin: "source",
        sourceId: "source-honda-b16a-en",
        locators: [{ kind: "heading", value: "B16A technology page", note: "Exact later-revision rating locator remains a Phase 1 task." }],
        sourceLanguage: "en",
        extraction: { actorId: "researcher-phase-zero", method: "manual" },
      },
      workflowState: "research-assembly",
      publicEvidenceState: "approximate",
      reviewNotes: ["This record exists to test a revision-qualified apparent rating conflict."],
      audit,
    },
    {
      id: "claim-b16a-specific-power-japan-1989",
      subject: { kind: "application", applicationId: "application-b16a-integra-xsi-japan-1989" },
      predicate: "specific-power",
      value: { kind: "measurement", rawValue: "100.3134796", rawUnit: "PS/L", normalized: { value: 100.3134796, unit: "PS/L" } },
      qualifiers: [
        { kind: "market", value: "Japan" },
        { kind: "engine-revision", revisionId: "engine-revision-b16a-japan-1989" },
      ],
      provenance: {
        origin: "calculation",
        calculationId: "calculation-b16a-specific-power-japan-1989",
        inputClaimIds: ["claim-b16a-rated-power-japan-1989", "claim-b16a-displacement-japan"],
        extraction: { actorId: "system-calculation", method: "calculation" },
      },
      workflowState: "research-assembly",
      publicEvidenceState: "calculated",
      reviewNotes: ["The stored value preserves calculation precision; a later read model may display 100.3 PS/L."],
      audit: { ...audit, updatedBy: owner },
    },
  ],
  conflicts: [
    {
      id: "conflict-b16a-rated-power-revision-context",
      title: "B16A 160 PS and 170 PS rating context",
      claimIds: ["claim-b16a-rated-power-japan-1989", "claim-b16a-rated-power-japan-1991"],
      contextComparison: [
        {
          claimId: "claim-b16a-rated-power-japan-1989",
          contextMatches: false,
          notes: "Qualified to the 1989 Japanese-market launch revision at 7,600 rpm.",
        },
        {
          claimId: "claim-b16a-rated-power-japan-1991",
          contextMatches: false,
          notes: "Qualified to a later Japanese-market revision at 7,800 rpm.",
        },
      ],
      blocksRelease: false,
      publicExplanation: "The two ratings are not interchangeable: they describe different revision contexts and must remain separately qualified.",
      workflowState: "research-assembly",
    },
  ],
  calculations: [
    {
      id: "calculation-b16a-specific-power-japan-1989",
      outputClaimId: "claim-b16a-specific-power-japan-1989",
      formula: "specific-power",
      formulaVersion: "1.0.0",
      inputClaimIds: ["claim-b16a-rated-power-japan-1989", "claim-b16a-displacement-japan"],
      storedValue: 100.3134796,
      storedUnit: "PS/L",
      displayValue: "100.3 PS/L",
      displayPrecision: "1 decimal place",
      freshness: "fresh",
    },
  ],
};

export const b16aPhase0FixtureSchema = z
  .object({
    entities: z.array(entitySchema).min(1),
    sources: z.array(sourceSchema).min(1),
    applications: z.array(applicationSchema).min(1),
    claims: z.array(claimSchema).min(1),
    conflicts: z.array(conflictSchema),
    calculations: z.array(calculationSchema),
  })
  .superRefine((fixture, ctx) => {
    const entityIds = new Set(fixture.entities.map((entity) => entity.id));
    const sourceIds = new Set(fixture.sources.map((source) => source.id));
    const applicationIds = new Set(fixture.applications.map((application) => application.id));
    const claimIds = new Set(fixture.claims.map((claim) => claim.id));
    const calculationIds = new Set(fixture.calculations.map((calculation) => calculation.id));

    fixture.applications.forEach((application, index) => {
      for (const [field, id] of [
        ["engineVariantId", application.engineVariantId],
        ["vehicleVariantId", application.vehicleVariantId],
        ["engineRevisionId", application.engineRevisionId],
      ] as const) {
        if (id && !entityIds.has(id)) {
          ctx.addIssue({ code: "custom", path: ["applications", index, field], message: `Unknown entity reference: ${id}` });
        }
      }
    });

    fixture.claims.forEach((claim, index) => {
      if (claim.subject.kind === "entity" && !entityIds.has(claim.subject.entityId)) {
        ctx.addIssue({ code: "custom", path: ["claims", index, "subject"], message: "Claim subject entity does not exist." });
      }
      if (claim.subject.kind === "application" && !applicationIds.has(claim.subject.applicationId)) {
        ctx.addIssue({ code: "custom", path: ["claims", index, "subject"], message: "Claim subject application does not exist." });
      }
      if (claim.provenance.origin === "source" && !sourceIds.has(claim.provenance.sourceId)) {
        ctx.addIssue({ code: "custom", path: ["claims", index, "provenance", "sourceId"], message: "Claim source does not exist." });
      }
      if (claim.provenance.origin === "calculation") {
        if (!calculationIds.has(claim.provenance.calculationId)) {
          ctx.addIssue({ code: "custom", path: ["claims", index, "provenance", "calculationId"], message: "Claim calculation does not exist." });
        }
        for (const inputId of claim.provenance.inputClaimIds) {
          if (!claimIds.has(inputId)) {
            ctx.addIssue({ code: "custom", path: ["claims", index, "provenance", "inputClaimIds"], message: "Calculated claim input does not exist." });
          }
        }
      }
    });

    fixture.conflicts.forEach((conflict, index) => {
      for (const claimId of conflict.claimIds) {
        if (!claimIds.has(claimId)) {
          ctx.addIssue({ code: "custom", path: ["conflicts", index, "claimIds"], message: "Conflict claim does not exist." });
        }
      }
    });

    fixture.calculations.forEach((calculation, index) => {
      if (!claimIds.has(calculation.outputClaimId)) {
        ctx.addIssue({ code: "custom", path: ["calculations", index, "outputClaimId"], message: "Calculation output claim does not exist." });
      }
      for (const inputId of calculation.inputClaimIds) {
        if (!claimIds.has(inputId)) {
          ctx.addIssue({ code: "custom", path: ["calculations", index, "inputClaimIds"], message: "Calculation input does not exist." });
        }
      }
    });
  });

export const validatedB16aPhase0Fixture = b16aPhase0FixtureSchema.parse(b16aPhase0Fixture);

export type B16aPhase0Fixture = z.infer<typeof b16aPhase0FixtureSchema>;
