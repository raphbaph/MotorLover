import { z } from "zod";

import { calculateSpecificPower } from "../domain/calculation-library";
import { publicEvidenceStateSchema, workflowStateSchema } from "../domain/common";
import { validatedB16aStagingDossier } from "../research/dossiers/b16a-staging";
import { b16aSourceInventory } from "../research/sources/registry";

const identifier = z.string().regex(/^[a-z][a-z0-9-]*$/);

export const readModelClaimRefSchema = z.object({
  claimId: identifier,
  publicEvidenceState: publicEvidenceStateSchema,
  originalValue: z.string().trim().min(1),
  originalUnit: z.string().trim().min(1).optional(),
  sourceIds: z.array(identifier).min(1),
});

export const readModelFactSchema = z.object({
  id: identifier,
  label: z.string().trim().min(1),
  displayValue: z.string().trim().min(1),
  claimRefs: z.array(readModelClaimRefSchema).min(1),
});

export const readModelParagraphSchema = z.object({
  id: identifier,
  text: z.string().trim().min(1),
  claimRefs: z.array(readModelClaimRefSchema).min(1),
});

export const readModelSectionSchema = z.object({
  id: identifier,
  eyebrow: z.string().trim().min(1).optional(),
  title: z.string().trim().min(1),
  paragraphs: z.array(readModelParagraphSchema).min(1),
  simplifiedDiagramNote: z.string().trim().min(1).optional(),
});

export const readModelApplicationSchema = z.object({
  id: identifier,
  vehicleName: z.string().trim().min(1),
  market: z.string().trim().min(1),
  modelYears: z.string().trim().min(1),
  transmission: z.string().trim().min(1).optional(),
  engineLabel: z.string().trim().min(1),
  evidenceState: publicEvidenceStateSchema,
  claimRefs: z.array(readModelClaimRefSchema).min(1),
});

export const readModelVariantSchema = z.object({
  id: identifier,
  label: z.string().trim().min(1),
  code: z.string().trim().min(1),
  boundaryNote: z.string().trim().min(1),
  claimRefs: z.array(readModelClaimRefSchema),
});

export const readModelCalculationSchema = z.object({
  id: identifier,
  label: z.literal("Calculated"),
  metric: z.string().trim().min(1),
  value: z.number().finite(),
  unit: z.string().trim().min(1),
  displayValue: z.string().trim().min(1),
  formulaVersion: z.string().regex(/^\d+\.\d+\.\d+$/),
  inputClaimIds: z.array(identifier).min(1),
  freshness: z.enum(["fresh", "stale"]),
});

export const readModelSourceSchema = z.object({
  id: identifier,
  publisher: z.string().trim().min(1),
  title: z.string().trim().min(1),
  language: z.string().trim().min(2),
  url: z.url().optional(),
  rightsStatus: z.enum(["clear-for-citation", "permission-required", "unknown"]),
  locatorCount: z.number().int().nonnegative(),
});

export const readModelConflictSchema = z.object({
  id: identifier,
  title: z.string().trim().min(1),
  explanation: z.string().trim().min(1),
  claimIds: z.array(identifier).min(2),
  blocksRelease: z.boolean(),
});

export const readModelUnknownSchema = z.object({
  topic: z.string().trim().min(1),
  reason: z.string().trim().min(1),
  nextEvidence: z.string().trim().min(1),
});

export const b16aReadModelSchema = z.object({
  id: identifier,
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(1),
  dek: z.string().trim().min(1),
  workflowState: workflowStateSchema,
  publicStatus: z.enum(["preview-only", "published"]),
  hero: z.object({
    title: z.string().trim().min(1),
    whyItMatters: z.string().trim().min(1),
    imageAssetIds: z.array(identifier),
  }),
  atAGlance: z.array(readModelFactSchema).min(1),
  sections: z.array(readModelSectionSchema).min(1),
  variants: z.array(readModelVariantSchema).min(1),
  applications: z.array(readModelApplicationSchema).min(1),
  calculations: z.array(readModelCalculationSchema),
  conflicts: z.array(readModelConflictSchema),
  sources: z.array(readModelSourceSchema).min(1),
  unknowns: z.array(readModelUnknownSchema),
  mediaRightsNote: z.string().trim().min(1),
});

type Claim = (typeof validatedB16aStagingDossier.claims)[number];

const claimById = new Map<string, Claim>(
  validatedB16aStagingDossier.claims.map((claim) => [claim.id, claim]),
);
const entityById = new Map(
  validatedB16aStagingDossier.entities.map((entity) => [entity.id, entity]),
);
const sourceById = new Map(
  b16aSourceInventory.entries.map((entry) => [entry.record.source.id, entry.record]),
);

const claimRef = (claimId: string) => {
  const claim = claimById.get(claimId);
  if (!claim) throw new Error(`Read model claim not found: ${claimId}`);
  const sourceIds = claim.provenance.origin === "source" ? [claim.provenance.sourceId] : [];
  if (sourceIds.length === 0) throw new Error(`Read model claim has no source provenance: ${claimId}`);
  return {
    claimId,
    publicEvidenceState: claim.publicEvidenceState,
    originalValue: claim.value.rawValue,
    ...(claim.value.rawUnit ? { originalUnit: claim.value.rawUnit } : {}),
    sourceIds,
  };
};

const sourceSummary = (sourceId: string) => {
  const entry = b16aSourceInventory.entries.find((candidate) => candidate.record.source.id === sourceId);
  if (!entry) throw new Error(`Read model source not found: ${sourceId}`);
  return {
    id: sourceId,
    publisher: entry.record.source.publisher,
    title: entry.record.source.title,
    language: entry.record.source.sourceLanguage,
    ...(entry.record.source.canonicalUrl ? { url: entry.record.source.canonicalUrl } : {}),
    rightsStatus: entry.record.rightsAssessment.status,
    locatorCount: entry.record.discoveryLocators.length,
  };
};

const modelYearLabel = (start: number, end?: number) => (end && end !== start ? `${start}–${end}` : `${start}`);

export const b16aReadModel = b16aReadModelSchema.parse({
  id: "dossier-b16a",
  slug: "honda-b16a",
  title: "Honda B16A",
  dek: "The small naturally aspirated four-cylinder that made variable valve timing feel like a mechanical event.",
  workflowState: "research-assembly",
  publicStatus: "preview-only",
  hero: {
    title: "Honda B16A",
    whyItMatters: "Honda used VTEC to make a compact naturally aspirated engine serve two different jobs: tractable low- and mid-rpm road use, then high-rpm power without a turbocharger.",
    imageAssetIds: [],
  },
  atAGlance: [
    {
      id: "architecture",
      label: "Architecture",
      displayValue: "Water-cooled transverse inline-four",
      claimRefs: [claimRef("claim-b16a-architecture-japan-1989")],
    },
    {
      id: "displacement",
      label: "Displacement",
      displayValue: "1,595 cm³",
      claimRefs: [claimRef("claim-b16a-displacement-japan-1989-staged")],
    },
    {
      id: "bore-stroke",
      label: "Bore × stroke",
      displayValue: "81.0 × 77.4 mm",
      claimRefs: [
        claimRef("claim-b16a-bore-japan-1989"),
        claimRef("claim-b16a-stroke-japan-1989"),
      ],
    },
    {
      id: "aspiration",
      label: "Aspiration",
      displayValue: "Naturally aspirated",
      claimRefs: [claimRef("claim-b16a-naturally-aspirated")],
    },
    {
      id: "valvetrain",
      label: "Valve train",
      displayValue: "DOHC VTEC",
      claimRefs: [claimRef("claim-b16a-vtec-hydraulic-switching")],
    },
    {
      id: "launch-output",
      label: "1989 launch output",
      displayValue: "160 PS @ 7,600 rpm · 15.5 kgm @ 7,000 rpm",
      claimRefs: [
        claimRef("claim-b16a-rated-power-japan-1989-staged"),
        claimRef("claim-b16a-rated-torque-japan-1989-staged"),
      ],
    },
  ],
  sections: [
    {
      id: "why-it-matters",
      eyebrow: "The point of the engine",
      title: "Two personalities, one valvetrain",
      paragraphs: [
        {
          id: "why-it-matters-intro",
          text: "The B16A's trick was not simply chasing a bigger peak number. Honda's own account frames VTEC as a way to reconcile high-rpm output with the low- and mid-rpm behavior a passenger car still needs.",
          claimRefs: [claimRef("claim-b16a-naturally-aspirated"), claimRef("claim-b16a-vtec-hydraulic-switching")],
        },
      ],
    },
    {
      id: "how-vtec-works",
      eyebrow: "Mechanism",
      title: "The cam lobe that waits its turn",
      paragraphs: [
        {
          id: "how-vtec-works-intro",
          text: "At lower engine speeds, the outer low-lift lobes operate the valves while the center high-lift lobe spins without controlling them. Hydraulic pins can join the three rocker arms, transferring the center profile to the valves for high-rpm operation. Honda reports an approximate 4,800–5,200 rpm operating range, with the ECU also sensing engine load and vehicle speed.",
          claimRefs: [claimRef("claim-b16a-vtec-hydraulic-switching"), claimRef("claim-b16a-vtec-switch-range")],
        },
      ],
      simplifiedDiagramNote: "Simplified teaching diagram: one intake or exhaust trio is shown; real hardware has corresponding arrangements on both sides.",
    },
    {
      id: "architecture",
      eyebrow: "Hardware",
      title: "Short stroke, careful mass",
      paragraphs: [
        {
          id: "architecture-intro",
          text: "The launch specification pairs an 81.0 mm bore with a 77.4 mm stroke. That relatively short-stroke geometry, light reciprocating parts, and high-rpm valve-train work are the hardware story behind the B16A's willingness to keep climbing.",
          claimRefs: [claimRef("claim-b16a-bore-japan-1989"), claimRef("claim-b16a-stroke-japan-1989"), claimRef("claim-b16a-redline-japan-1989")],
        },
      ],
    },
  ],
  variants: [
    {
      id: "b16a",
      label: "Honda B16A",
      code: "B16A",
      boundaryNote: "Official engine code; applications and revision-qualified ratings remain relationships under this identity.",
      claimRefs: [claimRef("claim-b16a-displacement-japan-1989-staged"), claimRef("claim-b16a-architecture-japan-1989")],
    },
    {
      id: "b16a3",
      label: "Honda B16A3",
      code: "B16A3",
      boundaryNote: "Separate official code and market-calibration boundary; US application evidence remains incomplete.",
      claimRefs: [],
    },
  ],
  applications: validatedB16aStagingDossier.applications.map((application) => {
    const vehicle = entityById.get(application.vehicleVariantId);
    if (!vehicle || vehicle.kind !== "vehicle-variant") throw new Error(`Vehicle variant missing: ${application.vehicleVariantId}`);
    const applicationClaims = validatedB16aStagingDossier.claims.filter(
      (claim) => claim.subject.kind === "application" && claim.subject.applicationId === application.id,
    );
    return {
      id: application.id,
      vehicleName: vehicle.canonicalName,
      market: application.market,
      modelYears: modelYearLabel(application.modelYearStart, application.modelYearEnd),
      ...(application.transmission ? { transmission: application.transmission } : {}),
      engineLabel: application.engineVariantId === "engine-variant-honda-b16a" ? "Honda B16A" : application.engineVariantId,
      evidenceState: applicationClaims.some((claim) => claim.publicEvidenceState === "disputed") ? "disputed" : "best-supported",
      claimRefs: applicationClaims.map((claim) => claimRef(claim.id)),
    };
  }),
  calculations: [
    (() => {
      const calculation = calculateSpecificPower({
        calculationId: "calculation-b16a-specific-power-read-model",
        outputClaimId: "claim-b16a-specific-power-read-model",
        power: { claimId: "claim-b16a-rated-power-japan-1989-staged", value: 160, unit: "PS", contextKey: "japan-1989-integra-xsi" },
        displacement: { claimId: "claim-b16a-displacement-japan-1989-staged", value: 1.595, unit: "L", contextKey: "japan-1989-integra-xsi" },
      });
      return {
        id: calculation.id,
        label: "Calculated" as const,
        metric: "Specific power",
        value: calculation.storedValue,
        unit: calculation.storedUnit,
        displayValue: calculation.displayValue,
        formulaVersion: calculation.formulaVersion,
        inputClaimIds: calculation.inputClaimIds,
        freshness: calculation.freshness,
      };
    })(),
  ],
  conflicts: validatedB16aStagingDossier.conflicts.map((conflict) => ({
    id: conflict.id,
    title: conflict.title,
    explanation: conflict.publicExplanation,
    claimIds: conflict.claimIds,
    blocksRelease: conflict.blocksRelease,
  })),
  sources: [
    "source-honda-sports-drive-b16a-jp",
    "source-honda-b16a-en",
    "source-honda-b16a-ja",
  ].map(sourceSummary),
  unknowns: validatedB16aStagingDossier.unknowns,
  mediaRightsNote: "No documentary asset is cleared in this preview. Candidate imagery must carry per-asset creator, license, attribution, and permitted-use metadata before release.",
});

export type B16aReadModel = z.infer<typeof b16aReadModelSchema>;
