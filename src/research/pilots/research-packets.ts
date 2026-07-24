import { pilotResearchPacketSchema, type PilotResearchPacket } from "../../domain/pilot-families";

/**
 * Phase 6 packets deliberately contain research boundaries, not unverified
 * specifications. Each packet can feed the same source → claim → review
 * workflow used by the B16A dossier.
 */
export const pilotResearchPackets: readonly PilotResearchPacket[] = [
  pilotResearchPacketSchema.parse({
    id: "research-packet-bmw-s50-s54",
    familyId: "engine-family-bmw-s50-s54",
    scope: "Passenger-car M3 applications from the 1990s onward, with market and revision context preserved.",
    researchStatus: "ready-for-source-inventory",
    ontologyChecks: [
      "Keep S50 and S54 as variant/revision decisions until evidence supports a boundary.",
      "Keep market-specific ratings attached to their test standard and application.",
      "Treat inline-six vocabulary as shared architecture data, not a B-series alias.",
    ],
    terms: [
      { term: "inline-six", role: "architecture", teachingNote: "Six cylinders arranged in one line; validate the exact family boundary from sources." },
      { term: "crank and firing order", role: "motion", teachingNote: "Explain the rotation story only after the source packet fixes the relevant revision." },
      { term: "individual throttle strategy", role: "gas-exchange", teachingNote: "Record induction terminology as source-backed application context." },
    ],
    evidenceChecklist: [
      "Official or period technical source for each engine-code boundary.",
      "Market-matched output ratings with original units and test standard.",
      "Passenger-car application source for each model-year relationship.",
    ],
  }),
  pilotResearchPacketSchema.parse({
    id: "research-packet-chevrolet-ls-gen3-4",
    familyId: "engine-family-chevrolet-ls-gen3-4",
    scope: "Passenger-car LS Gen III/IV variants only; truck, SUV, and industrial applications remain excluded.",
    researchStatus: "ready-for-source-inventory",
    ontologyChecks: [
      "Separate generation, displacement, block, calibration, and application claims.",
      "Do not let the LS umbrella collapse materially different passenger-car variants.",
      "Keep SAE rating context and vehicle relationship attached to every output claim.",
    ],
    terms: [
      { term: "pushrod V8", role: "architecture", teachingNote: "Use shared valvetrain vocabulary without importing DOHC assumptions." },
      { term: "cam-in-block motion", role: "motion", teachingNote: "Describe the motion chain only after the variant source packet is assembled." },
      { term: "passenger-car subset", role: "application-scope", teachingNote: "The catalog boundary is part of the claim, not a filter applied later." },
    ],
    evidenceChecklist: [
      "Manufacturer or period technical source for Gen III/IV boundaries.",
      "Passenger-car application evidence that excludes truck and SUV aliases.",
      "Rating standard, displacement, and model-year context for each claim.",
    ],
  }),
  pilotResearchPacketSchema.parse({
    id: "research-packet-mazda-13b",
    familyId: "engine-family-mazda-13b",
    scope: "Road-car Mazda 13B applications and revisions, with rotor geometry and porting terms kept distinct from piston engines.",
    researchStatus: "ready-for-source-inventory",
    ontologyChecks: [
      "Use rotor, housing, apex-seal, and port-timing terms as first-class concepts.",
      "Keep road-car revisions separate from racing-only or non-passenger applications.",
      "Do not calculate piston-specific metrics unless a source and formula explicitly justify the comparison.",
    ],
    terms: [
      { term: "rotor and housing", role: "architecture", teachingNote: "Start the lesson with the moving geometry that defines a rotary engine." },
      { term: "apex seal", role: "control", teachingNote: "Explain sealing as its own concept rather than mapping it to a piston-ring alias." },
      { term: "port timing", role: "gas-exchange", teachingNote: "Treat intake and exhaust port placement as the gas-exchange vocabulary." },
    ],
    evidenceChecklist: [
      "Road-car source for each 13B revision and induction configuration.",
      "Source-backed terminology for rotor, housing, seal, and port changes.",
      "Application evidence limited to eligible passenger-car markets and years.",
    ],
  }),
] as const;
