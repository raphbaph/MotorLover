import { describe, expect, it } from "vitest";

import { b16aNarrative, b16aNarrativeSchema } from "../src/research/dossiers/b16a-narrative.js";

describe("B16A narrative draft", () => {
  it("keeps each paragraph linked to structured claims", () => {
    const paragraphs = b16aNarrative.sections.flatMap((section) => section.paragraphs);

    expect(paragraphs.length).toBeGreaterThan(8);
    expect(paragraphs.every((paragraph) => paragraph.claimIds.length > 0)).toBe(true);
  });

  it("labels engineering inference separately from direct support", () => {
    const paragraphs = b16aNarrative.sections.flatMap((section) => section.paragraphs);

    expect(paragraphs.some((paragraph) => paragraph.evidenceMode === "engineering-inference")).toBe(true);
    expect(paragraphs.some((paragraph) => paragraph.evidenceMode === "directly-supported")).toBe(true);
  });

  it("keeps translations and glossary candidates explicit", () => {
    expect(b16aNarrative.translationNotes).toHaveLength(2);
    expect(b16aNarrative.glossaryCandidates.map((candidate) => candidate.term)).toContain("VTEC");
  });

  it("round-trips through the narrative contract", () => {
    expect(b16aNarrativeSchema.safeParse(b16aNarrative).success).toBe(true);
  });
});
