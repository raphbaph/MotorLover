import { z } from "zod";

export const pilotArchitectureSchema = z.enum(["inline-four", "inline-six", "pushrod-v8", "rotary"]);
export type PilotArchitecture = z.infer<typeof pilotArchitectureSchema>;

export const pilotFamilySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  label: z.string().trim().min(1),
  marque: z.string().trim().min(1),
  architecture: pilotArchitectureSchema,
  eligibleScope: z.string().trim().min(1),
  dossierStatus: z.enum(["active-reference", "research-scaffold"]),
  ontologyNote: z.string().trim().min(1),
  firstResearchQuestions: z.array(z.string().trim().min(1)).min(2),
});

export type PilotFamily = z.infer<typeof pilotFamilySchema>;

export const pilotResearchTermSchema = z.object({
  term: z.string().trim().min(1),
  role: z.enum(["architecture", "motion", "gas-exchange", "control", "application-scope"]),
  teachingNote: z.string().trim().min(1),
});

export type PilotResearchTerm = z.infer<typeof pilotResearchTermSchema>;

export const pilotResearchPacketSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  familyId: z.string().regex(/^[a-z0-9-]+$/),
  scope: z.string().trim().min(1),
  researchStatus: z.enum(["ready-for-source-inventory", "source-inventory-in-progress", "blocked"]),
  ontologyChecks: z.array(z.string().trim().min(1)).min(3),
  terms: z.array(pilotResearchTermSchema).min(3),
  evidenceChecklist: z.array(z.string().trim().min(1)).min(3),
});

export type PilotResearchPacket = z.infer<typeof pilotResearchPacketSchema>;
