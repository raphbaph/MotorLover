import { calculateSpecificPower } from "../domain/calculation-library";
import { comparisonViewSchema, fourStrokeCycleSchema, anatomyPartSchema, glossaryEntrySchema, type ComparisonView, type FourStrokeCycle, type AnatomyPart, type GlossaryEntry } from "../domain/learning";
import { pilotFamilies } from "../research/pilots/families";
import { pilotResearchPackets } from "../research/pilots/research-packets";

export const b16aFourStrokeCycle: FourStrokeCycle = fourStrokeCycleSchema.parse({
  id: "four-stroke-cycle",
  title: "The four-stroke loop",
  intro: "Every piston-engine explanation starts here: the piston travels twice down and twice up while the crank turns twice.",
  phases: [
    { id: "intake", number: 1, label: "Intake", pistonAction: "Moves down", valveAction: "Intake open · exhaust closed", teachingNote: "The cylinder draws in an air-and-fuel charge." },
    { id: "compression", number: 2, label: "Compression", pistonAction: "Moves up", valveAction: "Both valves closed", teachingNote: "The trapped charge is squeezed before ignition." },
    { id: "power", number: 3, label: "Power", pistonAction: "Moves down", valveAction: "Both valves closed", teachingNote: "Combustion pushes the piston down and turns the crank." },
    { id: "exhaust", number: 4, label: "Exhaust", pistonAction: "Moves up", valveAction: "Exhaust open · intake closed", teachingNote: "Spent gases leave before the loop begins again." },
  ],
});

export const b16aAnatomy: readonly AnatomyPart[] = [
  anatomyPartSchema.parse({ id: "bore", label: "Bore", category: "Geometry", summary: "The cylinder's diameter: 81.0 mm in the 1989 Japanese launch context.", evidenceNote: "Original value retained in mm; ratio calculations use the same context." }),
  anatomyPartSchema.parse({ id: "stroke", label: "Stroke", category: "Geometry", summary: "The piston's travel: 77.4 mm in the same launch context.", evidenceNote: "Shorter than the bore, which helps explain the high-rpm geometry story." }),
  anatomyPartSchema.parse({ id: "camshaft", label: "Camshaft", category: "Valve train", summary: "Three neighboring profiles give VTEC its two operating personalities.", evidenceNote: "Simplified teaching description backed by Honda's mechanism account." }),
  anatomyPartSchema.parse({ id: "rocker-arms", label: "Rocker arms", category: "Valve train", summary: "Outer rockers follow low-lift lobes until hydraulic pins join the group.", evidenceNote: "The visual omits real clearances and geometry; it preserves the state change." }),
  anatomyPartSchema.parse({ id: "hydraulic-pins", label: "Hydraulic pins", category: "Control", summary: "Oil pressure slides pins through the rocker arms so the center profile can take control.", evidenceNote: "The switch range is approximate and ECU-condition dependent." }),
  anatomyPartSchema.parse({ id: "valves", label: "Valves", category: "Gas exchange", summary: "Valve lift changes with the selected cam profile, changing breathing at high rpm.", evidenceNote: "The diagram shows one simplified intake/exhaust pair, not the full head." }),
];

export const b16aGlossary: readonly GlossaryEntry[] = [
  glossaryEntrySchema.parse({ id: "vtec", term: "VTEC", definition: "Honda's variable valve timing and lift mechanism.", whyItMatters: "It lets one valvetrain use different cam profiles for different operating conditions.", relatedIds: ["cam-lobe", "lost-motion"] }),
  glossaryEntrySchema.parse({ id: "cam-lobe", term: "Cam lobe", definition: "The shaped portion of a camshaft that controls valve motion through a follower or rocker.", whyItMatters: "Different lobe shapes change when and how far a valve opens.", relatedIds: ["vtec"] }),
  glossaryEntrySchema.parse({ id: "lost-motion", term: "Lost motion", definition: "Movement of a mechanism that does not yet transfer motion to the valve.", whyItMatters: "The center B16A lobe can spin in lost motion until hydraulic pins join the rocker arms.", relatedIds: ["vtec", "hydraulic-pressure"] }),
  glossaryEntrySchema.parse({ id: "specific-power", term: "Specific power", definition: "Power divided by displacement, shown here in kW/L.", whyItMatters: "It compares output density while keeping the original rating and formula visible.", relatedIds: ["displacement"] }),
  glossaryEntrySchema.parse({ id: "rotary-engine", term: "Rotary engine", definition: "An engine in which a rotor turns inside a housing instead of pistons moving in cylinders.", whyItMatters: "The 13B needs its own learning path; piston-stroke language does not map cleanly onto rotor motion.", relatedIds: [] }),
];

const comparisonMetric = (power: number, year: string, outputClaimId: "claim-b16a-rated-power-japan-1989-staged" | "claim-b16a-rated-power-japan-1991-staged", calculationId: "calculation-b16a-specific-power-comparison-1989" | "calculation-b16a-specific-power-comparison-1991") => {
  const calculation = calculateSpecificPower({
    calculationId,
    outputClaimId,
    power: { claimId: outputClaimId, value: power, unit: "PS", contextKey: `japan-${year}-b16a` },
    displacement: { claimId: "claim-b16a-displacement-japan-1989-staged", value: 1.595, unit: "L", contextKey: `japan-${year}-b16a` },
  });
  return {
    id: "specific-power",
    label: "Specific power",
    displayValue: calculation.displayValue,
    unit: calculation.storedUnit,
    formula: "power in watts ÷ displacement in litres",
    inputContext: `Honda Japan ${year} context · ${calculation.formulaVersion}`,
  };
};

export const b16aComparison: ComparisonView = comparisonViewSchema.parse({
  id: "b16a-comparison",
  title: "One engine, two launch-era contexts",
  intro: "Comparison stays honest when the inputs stay context-matched. These are two Japanese B16A records, not a universal family average.",
  metricNote: "Original ratings remain PS at their stated rpm. Specific power is calculated from each rating and 1.595 L displacement; it is not a source-published value.",
  engines: [
    {
      id: "comparison-b16a-integra-1989",
      label: "B16A / Integra XSi",
      engineCode: "B16A",
      familyId: "engine-family-honda-b-series",
      architecture: "inline-four",
      contextLabel: "Japan · 1989 launch",
      originalRating: { display: "160 PS @ 7,600 rpm", value: 160, unit: "PS", rpm: 7600 },
      displacementLitres: 1.595,
      derivedMetrics: [comparisonMetric(160, "1989", "claim-b16a-rated-power-japan-1989-staged", "calculation-b16a-specific-power-comparison-1989")],
      evidenceState: "verified",
      note: "Original Japanese table value; rating standard remains explicitly qualified.",
    },
    {
      id: "comparison-b16a-civic-1991",
      label: "B16A / Civic SiR",
      engineCode: "B16A",
      familyId: "engine-family-honda-b-series",
      architecture: "inline-four",
      contextLabel: "Japan · 1991 revision context",
      originalRating: { display: "170 PS @ 7,800 rpm", value: 170, unit: "PS", rpm: 7800 },
      displacementLitres: 1.595,
      derivedMetrics: [comparisonMetric(170, "1991", "claim-b16a-rated-power-japan-1991-staged", "calculation-b16a-specific-power-comparison-1991")],
      evidenceState: "verified",
      note: "Revision-qualified value; it does not overwrite the 1989 launch record.",
    },
  ],
});

export const rotaryLearningPath = {
  title: "A different loop: Mazda 13B",
  intro: "The 13B is not a piston engine with unusual pistons. Start with rotor, housing, apex seal, and port timing; only then compare output or applications.",
  steps: ["Rotor geometry", "Housing and apex seals", "Port timing", "Road-car revisions"],
} as const;

export const phaseSixFamilies = pilotFamilies.filter((family) => family.dossierStatus === "research-scaffold");
export const phaseSixResearchPackets = pilotResearchPackets;
