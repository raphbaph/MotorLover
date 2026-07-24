import { z } from "zod";

import { claimSchema } from "../../domain/claims";
import { conflictSchema } from "../../domain/conflicts";
import { applicationSchema, entitySchema } from "../../domain/entities";
import { validatedB16aPhase0Fixture } from "../../domain/fixtures/b16a-phase-0";
import { sourceInventorySchema, b16aSourceInventory } from "../sources/registry";

const timestamp = "2026-07-23T00:00:00.000Z";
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

const sourceLocator = (kind: "section" | "table" | "heading", value: string, note: string) => ({
  kind,
  value,
  note,
});

const sourceProvenance = (sourceId: string, sourceLanguage: string, locators: ReturnType<typeof sourceLocator>[]) => ({
  origin: "source" as const,
  sourceId,
  locators,
  sourceLanguage,
  extraction: { actorId: researcher.id, method: "manual" as const },
});

const stageClaim = (claim: Record<string, unknown>) => claim;

const stagedClaims = [
  stageClaim({
    id: "claim-b16a-architecture-japan-1989",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "architecture",
    value: { kind: "text", rawValue: "水冷直列4気筒横置" },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "model-year", start: 1989, end: 1989 }],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("table", "Spec table headed スペック（1989 インテグラ XSi）", "Engine type row; reopen page before release."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: ["Japanese original preserved; English public wording must be a separate translation."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-displacement-japan-1989-staged",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "displacement",
    value: { kind: "measurement", rawValue: "1595", rawUnit: "cm³", normalized: { value: 1.595, unit: "L" } },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "model-year", start: 1989, end: 1989 }],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("table", "Spec table headed スペック（1989 インテグラ XSi）", "総排気量（cm³） row; reopen page before release."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: ["Original cm³ unit remains visible; normalized litres are for calculation only."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-bore-japan-1989",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "bore",
    value: { kind: "measurement", rawValue: "81.0", rawUnit: "mm", normalized: { value: 81, unit: "mm" } },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "model-year", start: 1989, end: 1989 }],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("table", "Spec table headed スペック（1989 インテグラ XSi）", "内径×行程 row; bore is the first value."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: [],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-stroke-japan-1989",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "stroke",
    value: { kind: "measurement", rawValue: "77.4", rawUnit: "mm", normalized: { value: 77.4, unit: "mm" } },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "model-year", start: 1989, end: 1989 }],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("table", "Spec table headed スペック（1989 インテグラ XSi）", "内径×行程 row; stroke is the second value."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: [],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-compression-ratio-japan-1989",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "compression-ratio",
    value: { kind: "measurement", rawValue: "10.2", rawUnit: ":1", normalized: { value: 10.2, unit: "ratio" } },
    qualifiers: [
      { kind: "market", value: "Japan" },
      { kind: "model-year", start: 1989, end: 1989 },
      { kind: "custom", label: "source-context", value: "1989 Japanese Integra XSi launch table" },
    ],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("table", "Spec table headed スペック（1989 インテグラ XSi）", "圧縮比 row; reopen page before release."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: ["Later B16A pages may report a different revision value; do not generalize this claim."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-compression-ratio-global-history",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "compression-ratio",
    value: { kind: "measurement", rawValue: "10.5", rawUnit: ":1", normalized: { value: 10.5, unit: "ratio" } },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "custom", label: "source-context", value: "Honda global technology history discussion" }],
    provenance: sourceProvenance("source-honda-b16a-en", "en", [
      sourceLocator("section", "A Host of Technologies Contributing to Later Engines", "The global B16A history page reports a 10.5:1 compression ratio; revision/application scope requires review."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "disputed",
    reviewNotes: ["Preserve as a separate source value; do not overwrite the 1989 Japanese Integra XSi table."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-fuel-system-japan-1989",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "fuel-system",
    value: { kind: "text", rawValue: "電子燃料噴射式（ホンダPGM-FI）" },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "model-year", start: 1989, end: 1989 }],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("table", "Spec table headed スペック（1989 インテグラ XSi）", "燃料供給装置形式 row."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: ["Translate in narrative; preserve PGM-FI as the source designation."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-rated-power-japan-1989-staged",
    subject: { kind: "application", applicationId: "application-b16a-integra-xsi-japan-1989" },
    predicate: "rated-power",
    value: { kind: "measurement", rawValue: "160", rawUnit: "PS", normalized: { value: 117.6798, unit: "kW" } },
    qualifiers: [
      { kind: "market", value: "Japan" },
      { kind: "model-year", start: 1989, end: 1989 },
      { kind: "engine-speed", rpm: 7600 },
      { kind: "rating-standard", value: "Honda page reports PS; standard needs corroboration" },
    ],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("table", "Spec table headed スペック（1989 インテグラ XSi）", "最高出力（PS/rpm） row."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: ["Never display this as hp without a separately sourced rating context."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-rated-torque-japan-1989-staged",
    subject: { kind: "application", applicationId: "application-b16a-integra-xsi-japan-1989" },
    predicate: "rated-torque",
    value: { kind: "measurement", rawValue: "15.5", rawUnit: "kgm", normalized: { value: 152, unit: "Nm" } },
    qualifiers: [
      { kind: "market", value: "Japan" },
      { kind: "model-year", start: 1989, end: 1989 },
      { kind: "engine-speed", rpm: 7000 },
      { kind: "rating-standard", value: "Honda page reports kgm; standard needs corroboration" },
    ],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("table", "Spec table headed スペック（1989 インテグラ XSi）", "最大トルク（kgm/rpm） row."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: ["Normalized value is rounded for the staging fixture; calculation precision policy belongs to WP-06."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-naturally-aspirated",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "aspiration",
    value: { kind: "text", rawValue: "naturally aspirated" },
    qualifiers: [{ kind: "market", value: "Japan" }],
    provenance: sourceProvenance("source-honda-b16a-en", "en", [
      sourceLocator("section", "Realizing 100 PS per Liter High Output with a 1.6-Liter Engine", "Opening paragraph describes the B16A as naturally aspirated."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: [],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-vtec-hydraulic-switching",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "vtec-operation",
    value: { kind: "text", rawValue: "Hydraulically actuated pins join three rocker arms so the high-lift cam profile controls the valves." },
    qualifiers: [{ kind: "market", value: "Japan" }],
    provenance: sourceProvenance("source-honda-b16a-en", "en", [
      sourceLocator("section", "VTEC—How It Works", "Low-rpm and high-rpm operation paragraphs; switching range is stated later in the section."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "best-supported",
    reviewNotes: ["Mechanism wording must pass independent adversarial mechanical review; original diagrams are not redistributed."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-vtec-switch-range",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "vtec-switch-range",
    value: { kind: "measurement", rawValue: "4,800–5,200", rawUnit: "rpm" },
    qualifiers: [
      { kind: "market", value: "Japan" },
      { kind: "test-condition", value: "ECU senses engine speed, engine load, and vehicle speed" },
    ],
    provenance: sourceProvenance("source-honda-b16a-en", "en", [
      sourceLocator("section", "VTEC—How It Works", "Paragraph beginning 'Switching between cam profiles...' reports an approximate range."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "approximate",
    reviewNotes: ["The source presents this as an approximate operating range, not a universal fixed threshold; ECU conditions include engine speed, engine load, and vehicle speed."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-redline-japan-1989",
    subject: { kind: "entity", entityId: "engine-revision-b16a-japan-1989" },
    predicate: "redline",
    value: { kind: "measurement", rawValue: "8,000", rawUnit: "rpm" },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "model-year", start: 1989, end: 1989 }],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("section", "高回転のパワー／低・中回転の扱いやすさの両立", "Paragraph describing 160 PS/7,600 rpm and red zone 8,000 rpm."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: [],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-rated-power-japan-1991-staged",
    subject: { kind: "entity", entityId: "engine-revision-b16a-japan-1991" },
    predicate: "rated-power",
    value: { kind: "measurement", rawValue: "170", rawUnit: "PS", normalized: { value: 125.033, unit: "kW" } },
    qualifiers: [
      { kind: "market", value: "Japan" },
      { kind: "model-year", start: 1991, end: 1991 },
      { kind: "engine-speed", rpm: 7800 },
    ],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("section", "その後の進化", "Paragraph describing the 1991 Civic SiR/SiR II and 170 PS."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: ["This is revision-qualified; it must not overwrite the 1989 launch rating."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-application-integra-xsi-1989",
    subject: { kind: "application", applicationId: "application-b16a-integra-xsi-japan-1989" },
    predicate: "vehicle-application",
    value: { kind: "text", rawValue: "1989 Integra XSi" },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "model-year", start: 1989, end: 1989 }],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("heading", "Spec table headed スペック（1989 インテグラ XSi）", "The page identifies the vehicle context for the table."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "verified",
    reviewNotes: [],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-application-civic-1991",
    subject: { kind: "application", applicationId: "application-b16a-civic-sir-japan-1991" },
    predicate: "vehicle-application",
    value: { kind: "text", rawValue: "1991 Civic SiR / SiR II" },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "model-year", start: 1991, end: 1991 }],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("section", "主な搭載車種", "Application list names 1991 Civic; trim detail requires a market source."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "disputed",
    reviewNotes: ["Honda's English retrospective also describes Civic models launched in 1989; preserve both contexts for review."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-application-civic-1989-english",
    subject: { kind: "entity", entityId: "engine-variant-honda-b16a" },
    predicate: "application-context",
    value: { kind: "text", rawValue: "Civic models launched on September 21, 1989" },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "model-year", start: 1989, end: 1989 }],
    provenance: sourceProvenance("source-honda-b16a-en", "en", [
      sourceLocator("section", "Realizing 100 PS per Liter High Output with a 1.6-Liter Engine", "Opening application-history paragraph states the Civic launch context."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "disputed",
    reviewNotes: ["This is retained as a family-level application context, not promoted to a fully qualified vehicle application."],
    audit,
  }),
  stageClaim({
    id: "claim-b16a-application-crx-del-sol-1992",
    subject: { kind: "application", applicationId: "application-b16a-crx-del-sol-sir-japan-1992" },
    predicate: "vehicle-application",
    value: { kind: "text", rawValue: "1992 CR-X del sol" },
    qualifiers: [{ kind: "market", value: "Japan" }, { kind: "model-year", start: 1992, end: 1992 }],
    provenance: sourceProvenance("source-honda-sports-drive-b16a-jp", "ja", [
      sourceLocator("section", "主な搭載車種", "Application list names 1992 CR-X del sol; exact model/trim record requires reopening."),
    ]),
    workflowState: "research-assembly",
    publicEvidenceState: "best-supported",
    reviewNotes: ["The application name and body/model identity need a market-specific vehicle source."],
    audit,
  }),
] as const;

const stagedEntities = [
  ...validatedB16aPhase0Fixture.entities,
  {
    id: "vehicle-model-honda-civic",
    kind: "vehicle-model",
    canonicalName: "Honda Civic",
    aliases: [],
    marque: "Honda",
    audit,
  },
  {
    id: "vehicle-generation-honda-civic-1991",
    kind: "vehicle-generation",
    canonicalName: "Honda Civic 1991 application context",
    aliases: [],
    vehicleModelId: "vehicle-model-honda-civic",
    generationCode: "1991 context",
    audit,
  },
  {
    id: "vehicle-variant-honda-civic-sir-japan-1991",
    kind: "vehicle-variant",
    canonicalName: "Honda Civic SiR / SiR II (Japan, 1991)",
    aliases: [],
    vehicleGenerationId: "vehicle-generation-honda-civic-1991",
    market: "Japan",
    bodyStyle: "hatchback",
    modelYearStart: 1991,
    modelYearEnd: 1991,
    trim: "SiR / SiR II",
    audit,
  },
  {
    id: "vehicle-model-honda-crx-del-sol",
    kind: "vehicle-model",
    canonicalName: "Honda CR-X del sol",
    aliases: ["Honda CR-X del Sol"],
    marque: "Honda",
    audit,
  },
  {
    id: "vehicle-generation-honda-crx-del-sol-1992",
    kind: "vehicle-generation",
    canonicalName: "Honda CR-X del sol 1992 application context",
    aliases: [],
    vehicleModelId: "vehicle-model-honda-crx-del-sol",
    generationCode: "1992 context",
    audit,
  },
  {
    id: "vehicle-variant-honda-crx-del-sol-sir-japan-1992",
    kind: "vehicle-variant",
    canonicalName: "Honda CR-X del sol (Japan, 1992)",
    aliases: [],
    vehicleGenerationId: "vehicle-generation-honda-crx-del-sol-1992",
    market: "Japan",
    bodyStyle: "convertible",
    modelYearStart: 1992,
    modelYearEnd: 1992,
    trim: "SiR context",
    audit,
  },
];

const stagedApplications = [
  ...validatedB16aPhase0Fixture.applications.filter(
    (application) => application.id === "application-b16a-integra-xsi-japan-1989",
  ),
  {
    id: "application-b16a-civic-sir-japan-1991",
    engineVariantId: "engine-variant-honda-b16a",
    engineRevisionId: "engine-revision-b16a-japan-1991",
    vehicleVariantId: "vehicle-variant-honda-civic-sir-japan-1991",
    market: "Japan",
    modelYearStart: 1991,
    modelYearEnd: 1991,
    transmission: "manual",
    audit,
  },
  {
    id: "application-b16a-crx-del-sol-sir-japan-1992",
    engineVariantId: "engine-variant-honda-b16a",
    vehicleVariantId: "vehicle-variant-honda-crx-del-sol-sir-japan-1992",
    market: "Japan",
    modelYearStart: 1992,
    modelYearEnd: 1992,
    transmission: "manual",
    audit,
  },
];

export const b16aStagingDossierSchema = z
  .object({
    dossierId: z.string().regex(/^b16a-[a-z0-9-]+$/),
    familyId: z.string().min(1),
    entities: z.array(entitySchema).min(1),
    applications: z.array(applicationSchema).min(1),
    claims: z.array(claimSchema).min(1),
    conflicts: z.array(conflictSchema),
    unknowns: z.array(z.object({
      topic: z.string().trim().min(1),
      reason: z.string().trim().min(1),
      nextEvidence: z.string().trim().min(1),
    })),
    extractionSummary: z.object({
      extractedBy: z.string().trim().min(1),
      extractedAt: z.string().datetime({ offset: true }),
      sourceIds: z.array(z.string().min(1)).min(1),
      claimCount: z.number().int().positive(),
      applicationCount: z.number().int().positive(),
    }),
  })
  .superRefine((dossier, ctx) => {
    const entityIds = new Set<string>(dossier.entities.map((entity) => entity.id));
    const applicationIds = new Set<string>(dossier.applications.map((application) => application.id));
    const claimIds = new Set<string>(dossier.claims.map((claim) => claim.id));
    const sourceIds = new Set<string>(
      b16aSourceInventory.entries.map((entry) => entry.record.source.id),
    );

    if (!entityIds.has(dossier.familyId)) {
      ctx.addIssue({ code: "custom", path: ["familyId"], message: "Staging dossier family does not exist in its entities." });
    }
    dossier.applications.forEach((application, index) => {
      for (const [field, id] of [
        ["engineVariantId", application.engineVariantId],
        ["engineRevisionId", application.engineRevisionId],
        ["vehicleVariantId", application.vehicleVariantId],
      ] as const) {
        if (id && !entityIds.has(id)) {
          ctx.addIssue({ code: "custom", path: ["applications", index, field], message: `Unknown entity reference: ${id}` });
        }
      }
    });
    dossier.claims.forEach((claim, index) => {
      if (claim.subject.kind === "entity" && !entityIds.has(claim.subject.entityId)) {
        ctx.addIssue({ code: "custom", path: ["claims", index, "subject"], message: "Staging claim subject entity does not exist." });
      }
      if (claim.subject.kind === "application" && !applicationIds.has(claim.subject.applicationId)) {
        ctx.addIssue({ code: "custom", path: ["claims", index, "subject"], message: "Staging claim subject application does not exist." });
      }
      if (claim.provenance.origin === "source" && !sourceIds.has(claim.provenance.sourceId)) {
        ctx.addIssue({ code: "custom", path: ["claims", index, "provenance", "sourceId"], message: "Staging claim source is not registered." });
      }
    });
    dossier.conflicts.forEach((conflict, index) => {
      for (const claimId of conflict.claimIds) {
        if (!claimIds.has(claimId)) {
          ctx.addIssue({ code: "custom", path: ["conflicts", index, "claimIds"], message: "Staging conflict claim does not exist." });
        }
      }
    });
    if (dossier.extractionSummary.claimCount !== dossier.claims.length) {
      ctx.addIssue({ code: "custom", path: ["extractionSummary", "claimCount"], message: "Claim count summary is stale." });
    }
    if (dossier.extractionSummary.applicationCount !== dossier.applications.length) {
      ctx.addIssue({ code: "custom", path: ["extractionSummary", "applicationCount"], message: "Application count summary is stale." });
    }
  });

export const validatedB16aStagingDossier = b16aStagingDossierSchema.parse({
  dossierId: "b16a-stage-001",
  familyId: "engine-family-honda-b-series",
  entities: stagedEntities,
  applications: stagedApplications,
  claims: stagedClaims,
  conflicts: [
    {
      id: "conflict-b16a-compression-ratio-context",
      title: "Compression ratio differs by source context",
      claimIds: ["claim-b16a-compression-ratio-japan-1989", "claim-b16a-compression-ratio-global-history"],
      contextComparison: [
        {
          claimId: "claim-b16a-compression-ratio-japan-1989",
          contextMatches: false,
          notes: "Japan 1989 Integra XSi specification table reports 10.2:1.",
        },
        {
          claimId: "claim-b16a-compression-ratio-global-history",
          contextMatches: false,
          notes: "Honda global technology history reports 10.5:1 without an equivalent 1989 Integra XSi table qualifier.",
        },
      ],
      blocksRelease: true,
      publicExplanation: "Both values remain visible until the revision and application scope of the global 10.5:1 value is reopened. MotorLover will not generalize either value across the B16A family.",
      workflowState: "research-assembly",
    },
    {
      id: "conflict-b16a-civic-introduction-context",
      title: "Civic application date differs by source context",
      claimIds: ["claim-b16a-application-civic-1991", "claim-b16a-application-civic-1989-english"],
      contextComparison: [
        {
          claimId: "claim-b16a-application-civic-1991",
          contextMatches: false,
          notes: "The Japanese application list names a 1991 Civic, while Honda's English history describes Civic models launched in 1989; an exact model/market scope is still needed.",
        },
        {
          claimId: "claim-b16a-application-civic-1989-english",
          contextMatches: false,
          notes: "The English source describes a family/application grouping rather than the specific Japanese trim and model-year record.",
        },
      ],
      blocksRelease: false,
      publicExplanation: "The current sources use different levels of application grouping. MotorLover will not collapse them until a market-specific vehicle record is reopened.",
      workflowState: "research-assembly",
    },
    {
      id: "conflict-b16a-rated-output-revision-context-staged",
      title: "B16A 160 PS and 170 PS ratings are revision-qualified",
      claimIds: ["claim-b16a-rated-power-japan-1989-staged", "claim-b16a-rated-power-japan-1991-staged"],
      contextComparison: [
        {
          claimId: "claim-b16a-rated-power-japan-1989-staged",
          contextMatches: false,
          notes: "1989 Japanese Integra launch context, 160 PS at 7,600 rpm.",
        },
        {
          claimId: "claim-b16a-rated-power-japan-1991-staged",
          contextMatches: false,
          notes: "1991 Japanese Civic context, 170 PS at 7,800 rpm.",
        },
      ],
      blocksRelease: false,
      publicExplanation: "Both ratings remain visible because they describe different revision and application contexts.",
      workflowState: "research-assembly",
    },
  ],
  unknowns: [
    {
      topic: "1989 Japanese rating standard",
      reason: "The source reports PS and kgm but the exact rating standard is not explicit in the captured page.",
      nextEvidence: "Reopen a contemporaneous Japanese brochure, homologation record, or factory technical document.",
    },
    {
      topic: "US-market B16A3 application and output",
      reason: "Current leads are a mirrored brochure/specification PDF and a secondary database; no primary vehicle-level record has passed review.",
      nextEvidence: "Reopen EPA data, NHTSA vehicle identity records, and an authenticated period US brochure/specification sheet.",
    },
    {
      topic: "Maintenance sensitivities",
      reason: "A mirrored service manual is a lead, not a rights-cleared or independently reviewed source.",
      nextEvidence: "Find a permitted factory service bulletin or rights-safe technical source and record exact locators.",
    },
  ],
  extractionSummary: {
    extractedBy: researcher.id,
    extractedAt: timestamp,
    sourceIds: ["source-honda-sports-drive-b16a-jp", "source-honda-b16a-en", "source-honda-b16a-ja"],
    claimCount: stagedClaims.length,
    applicationCount: stagedApplications.length,
  },
});

export type B16aStagingDossier = z.infer<typeof b16aStagingDossierSchema>;
