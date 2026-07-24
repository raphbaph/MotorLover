import { z } from "zod";

import { publicEvidenceStateSchema } from "./common";

export const fourStrokePhaseSchema = z.object({
  id: z.enum(["intake", "compression", "power", "exhaust"]),
  number: z.number().int().min(1).max(4),
  label: z.string().trim().min(1),
  pistonAction: z.string().trim().min(1),
  valveAction: z.string().trim().min(1),
  teachingNote: z.string().trim().min(1),
});

export type FourStrokePhase = z.infer<typeof fourStrokePhaseSchema>;

export const fourStrokeCycleSchema = z.object({
  id: z.literal("four-stroke-cycle"),
  title: z.string().trim().min(1),
  intro: z.string().trim().min(1),
  phases: z.array(fourStrokePhaseSchema).length(4),
});

export type FourStrokeCycle = z.infer<typeof fourStrokeCycleSchema>;

export const anatomyPartSchema = z.object({
  id: z.enum(["bore", "stroke", "camshaft", "rocker-arms", "hydraulic-pins", "valves"]),
  label: z.string().trim().min(1),
  category: z.string().trim().min(1),
  summary: z.string().trim().min(1),
  evidenceNote: z.string().trim().min(1),
});

export type AnatomyPart = z.infer<typeof anatomyPartSchema>;

export const glossaryEntrySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  term: z.string().trim().min(1),
  definition: z.string().trim().min(1),
  whyItMatters: z.string().trim().min(1),
  relatedIds: z.array(z.string().regex(/^[a-z0-9-]+$/)),
});

export type GlossaryEntry = z.infer<typeof glossaryEntrySchema>;

export const comparisonMetricSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  label: z.string().trim().min(1),
  displayValue: z.string().trim().min(1),
  unit: z.string().trim().min(1),
  formula: z.string().trim().min(1),
  inputContext: z.string().trim().min(1),
});

export const comparisonEngineSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  label: z.string().trim().min(1),
  engineCode: z.string().trim().min(1),
  familyId: z.string().regex(/^[a-z0-9-]+$/),
  architecture: z.enum(["inline-four", "inline-six", "pushrod-v8", "rotary"]),
  contextLabel: z.string().trim().min(1),
  originalRating: z.object({
    display: z.string().trim().min(1),
    value: z.number().positive(),
    unit: z.string().trim().min(1),
    rpm: z.number().positive(),
  }),
  displacementLitres: z.number().positive(),
  derivedMetrics: z.array(comparisonMetricSchema),
  evidenceState: publicEvidenceStateSchema,
  note: z.string().trim().min(1),
});

export type ComparisonEngine = z.infer<typeof comparisonEngineSchema>;

export const comparisonViewSchema = z.object({
  id: z.literal("b16a-comparison"),
  title: z.string().trim().min(1),
  intro: z.string().trim().min(1),
  metricNote: z.string().trim().min(1),
  engines: z.array(comparisonEngineSchema).min(2),
});

export type ComparisonView = z.infer<typeof comparisonViewSchema>;
