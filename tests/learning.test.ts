import { describe, expect, it } from "vitest";

import {
  b16aAnatomy,
  b16aComparison,
  b16aFourStrokeCycle,
  b16aGlossary,
  phaseSixFamilies,
} from "../src/read-model/learning.js";
import { pilotFamilySchema } from "../src/domain/pilot-families.js";
import { pilotFamilies } from "../src/research/pilots/families.js";
import { pilotResearchPackets } from "../src/research/pilots/research-packets.js";

describe("learning explorer contracts", () => {
  it("keeps the four-stroke lesson in a complete, teachable order", () => {
    expect(b16aFourStrokeCycle.phases.map((phase) => phase.id)).toEqual([
      "intake",
      "compression",
      "power",
      "exhaust",
    ]);
    expect(b16aFourStrokeCycle.phases.every((phase) => phase.teachingNote.length > 20)).toBe(true);
  });

  it("covers the physical vocabulary needed to read the B16A mechanism", () => {
    expect(b16aAnatomy.map((part) => part.id)).toEqual([
      "bore",
      "stroke",
      "camshaft",
      "rocker-arms",
      "hydraulic-pins",
      "valves",
    ]);
    expect(b16aGlossary.map((entry) => entry.id)).toEqual([
      "vtec",
      "cam-lobe",
      "lost-motion",
      "specific-power",
      "rotary-engine",
    ]);
  });

  it("preserves original ratings while exposing calculated comparison metrics", () => {
    expect(b16aComparison.engines).toHaveLength(2);
    expect(b16aComparison.engines.map((engine) => engine.originalRating.display)).toEqual([
      "160 PS @ 7,600 rpm",
      "170 PS @ 7,800 rpm",
    ]);
    expect(b16aComparison.engines.every((engine) => engine.derivedMetrics[0]?.formula.includes("watts"))).toBe(true);
    expect(b16aComparison.metricNote).toContain("not a source-published value");
  });
});

describe("phase six pilot families", () => {
  it("represents four architectures without family-specific schema branches", () => {
    expect(pilotFamilies).toHaveLength(4);
    expect(new Set(pilotFamilies.map((family) => family.architecture))).toEqual(
      new Set(["inline-four", "inline-six", "pushrod-v8", "rotary"]),
    );
    expect(pilotFamilies.filter((family) => family.dossierStatus === "active-reference")).toHaveLength(1);
    expect(phaseSixFamilies).toHaveLength(3);
    expect(pilotFamilies.every((family) => pilotFamilySchema.safeParse(family).success)).toBe(true);
    expect(pilotFamilies.every((family) => family.firstResearchQuestions.length >= 2)).toBe(true);
    expect(pilotResearchPackets).toHaveLength(3);
    expect(pilotResearchPackets.every((packet) => packet.researchStatus === "ready-for-source-inventory")).toBe(true);
    expect(new Set(pilotResearchPackets.map((packet) => packet.familyId))).toEqual(
      new Set(phaseSixFamilies.map((family) => family.id)),
    );
  });
});
