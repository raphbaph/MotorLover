import { pilotFamilySchema, type PilotFamily } from "../../domain/pilot-families";

export const pilotFamilies: readonly PilotFamily[] = [
  pilotFamilySchema.parse({
    id: "engine-family-honda-b-series",
    label: "Honda B-series",
    marque: "Honda",
    architecture: "inline-four",
    eligibleScope: "Passenger-car B16A reference dossier",
    dossierStatus: "active-reference",
    ontologyNote: "Family, variant, revision, and application remain separate relationships.",
    firstResearchQuestions: ["Which B16A revisions change rating context?", "Which applications are market- and trim-qualified?"],
  }),
  pilotFamilySchema.parse({
    id: "engine-family-bmw-s50-s54",
    label: "BMW S50 / S54",
    marque: "BMW",
    architecture: "inline-six",
    eligibleScope: "Passenger-car M3 applications from the 1990s onward",
    dossierStatus: "research-scaffold",
    ontologyNote: "Shared family code must not collapse S50 and S54 revisions or market calibrations.",
    firstResearchQuestions: ["Where do S50 and S54 boundaries change by market?", "Which ratings preserve original test standards?"],
  }),
  pilotFamilySchema.parse({
    id: "engine-family-chevrolet-ls-gen3-4",
    label: "Chevrolet LS Gen III / IV",
    marque: "Chevrolet",
    architecture: "pushrod-v8",
    eligibleScope: "Passenger-car LS applications only; trucks and SUVs excluded",
    dossierStatus: "research-scaffold",
    ontologyNote: "The shared LS umbrella needs generation, displacement, block, and passenger-car application boundaries.",
    firstResearchQuestions: ["Which Gen III/IV variants qualify as passenger-car engines?", "How do SAE ratings and applications stay attached?"],
  }),
  pilotFamilySchema.parse({
    id: "engine-family-mazda-13b",
    label: "Mazda 13B",
    marque: "Mazda",
    architecture: "rotary",
    eligibleScope: "Road-car 13B applications and revisions",
    dossierStatus: "research-scaffold",
    ontologyNote: "Rotary geometry, ports, and rotor-count concepts need their own terms rather than piston-engine aliases.",
    firstResearchQuestions: ["Which 13B revisions and induction systems are distinct?", "How should rotor-specific output and applications be qualified?"],
  }),
] as const;

export const activeReferenceFamily = pilotFamilies[0];
