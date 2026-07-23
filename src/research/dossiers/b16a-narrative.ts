import { z } from "zod";

import { validatedB16aStagingDossier } from "./b16a-staging";
import { b16aSourceInventory } from "../sources/registry";

const identifier = z.string().regex(/^[a-z][a-z0-9-]*$/);

export const narrativeParagraphSchema = z.object({
  id: identifier,
  text: z.string().trim().min(1),
  claimIds: z.array(identifier).min(1),
  evidenceMode: z.enum(["directly-supported", "synthesis", "engineering-inference", "community-description"]),
});

export const narrativeSectionSchema = z.object({
  id: identifier,
  title: z.string().trim().min(1),
  paragraphs: z.array(narrativeParagraphSchema).min(1),
});

export const b16aNarrativeSchema = z
  .object({
    dossierId: z.literal("dossier-b16a"),
    status: z.enum(["draft", "reviewed", "approved"]),
    language: z.literal("en"),
    sections: z.array(narrativeSectionSchema).min(1),
    glossaryCandidates: z.array(z.object({
      term: z.string().trim().min(1),
      plainExplanation: z.string().trim().min(1),
      claimIds: z.array(identifier).min(1),
    })).min(1),
    translationNotes: z.array(z.string().trim().min(1)),
    sourceIds: z.array(identifier).min(1),
  })
  .superRefine((narrative, ctx) => {
    const claimIds = new Set<string>(validatedB16aStagingDossier.claims.map((claim) => claim.id));
    const sourceIds = new Set<string>(b16aSourceInventory.entries.map((entry) => entry.record.source.id));

    narrative.sections.forEach((section, sectionIndex) => {
      section.paragraphs.forEach((paragraph, paragraphIndex) => {
        for (const claimId of paragraph.claimIds) {
          if (!claimIds.has(claimId)) {
            ctx.addIssue({
              code: "custom",
              path: ["sections", sectionIndex, "paragraphs", paragraphIndex, "claimIds"],
              message: `Narrative paragraph references unknown claim: ${claimId}`,
            });
          }
        }
      });
    });
    narrative.glossaryCandidates.forEach((candidate, candidateIndex) => {
      for (const claimId of candidate.claimIds) {
        if (!claimIds.has(claimId)) {
          ctx.addIssue({
            code: "custom",
            path: ["glossaryCandidates", candidateIndex, "claimIds"],
            message: `Glossary candidate references unknown claim: ${claimId}`,
          });
        }
      }
    });
    narrative.sourceIds.forEach((sourceId, sourceIndex) => {
      if (!sourceIds.has(sourceId)) {
        ctx.addIssue({ code: "custom", path: ["sourceIds", sourceIndex], message: `Narrative source is not registered: ${sourceId}` });
      }
    });
  });

export const b16aNarrative = b16aNarrativeSchema.parse({
  dossierId: "dossier-b16a",
  status: "draft",
  language: "en",
  sections: [
    {
      id: "why-it-matters",
      title: "Why the B16A matters",
      paragraphs: [
        {
          id: "why-it-matters-opening",
          text: "The B16A made a compact naturally aspirated engine feel larger than its displacement by making high-rpm breathing part of the road-car brief. Its historical importance is the compromise it refused: usable lower-speed behavior and a dramatic top end in the same passenger-car engine.",
          claimIds: ["claim-b16a-naturally-aspirated", "claim-b16a-vtec-hydraulic-switching", "claim-b16a-rated-power-japan-1989-staged"],
          evidenceMode: "synthesis",
        },
        {
          id: "why-it-matters-history",
          text: "Honda's own history places the engine in the 1989 Integra launch and describes VTEC as a response to the conflicting demands of high-revving output and normal passenger-car performance. That context is stronger than the later shorthand that treats VTEC as only a high-rpm switch.",
          claimIds: ["claim-b16a-naturally-aspirated", "claim-b16a-application-integra-xsi-1989", "claim-b16a-vtec-hydraulic-switching"],
          evidenceMode: "synthesis",
        },
      ],
    },
    {
      id: "how-vtec-works",
      title: "How VTEC works",
      paragraphs: [
        {
          id: "vtec-low-speed",
          text: "The mechanism uses two low-lift cam profiles and a higher-lift center profile for each valve group. At lower engine speeds, the outer profiles operate the valves while the center profile turns without controlling them.",
          claimIds: ["claim-b16a-vtec-hydraulic-switching"],
          evidenceMode: "directly-supported",
        },
        {
          id: "vtec-hydraulic-join",
          text: "When hydraulic pins engage, the three rocker arms act as one. The center profile then changes both when the valves move and how far they lift, making a larger overlap and lift strategy available for high-rpm breathing.",
          claimIds: ["claim-b16a-vtec-hydraulic-switching", "claim-b16a-vtec-switch-range"],
          evidenceMode: "directly-supported",
        },
        {
          id: "vtec-switch-interpretation",
          text: "The reported 4,800–5,200 rpm range should be read as an operating window, not a universal button press. Load, speed, and vehicle conditions belong in the eventual technical explanation, and the diagram should say that it is simplified.",
          claimIds: ["claim-b16a-vtec-switch-range"],
          evidenceMode: "engineering-inference",
        },
      ],
    },
    {
      id: "architecture",
      title: "Architecture",
      paragraphs: [
        {
          id: "architecture-geometry",
          text: "The launch specification is a water-cooled transverse inline-four with a 1,595 cm³ displacement, an 81.0 mm bore, and a 77.4 mm stroke. That bore-and-stroke pairing is a clue to the engine's priorities: enough bore area for generous valves, with a stroke that keeps piston speed manageable as revs rise.",
          claimIds: ["claim-b16a-architecture-japan-1989", "claim-b16a-displacement-japan-1989-staged", "claim-b16a-bore-japan-1989", "claim-b16a-stroke-japan-1989"],
          evidenceMode: "synthesis",
        },
        {
          id: "architecture-rev-behavior",
          text: "A 160 PS rating at 7,600 rpm and an 8,000 rpm red zone make the intended character legible even before a road test: the engine's headline performance lives high in the rev range. That is an engineering reading of the specification, not a claim about every driver's experience.",
          claimIds: ["claim-b16a-rated-power-japan-1989-staged", "claim-b16a-redline-japan-1989"],
          evidenceMode: "engineering-inference",
        },
      ],
    },
    {
      id: "applications-and-uncertainty",
      title: "Applications and uncertainty",
      paragraphs: [
        {
          id: "application-lineage",
          text: "The staging evidence names the 1989 Integra, a 1991 Civic context, and a 1992 CR-X del sol context. Those are application relationships, not three different B16A engines. The 160 PS and 170 PS figures remain revision-qualified rather than averaged into a single universal rating.",
          claimIds: ["claim-b16a-application-integra-xsi-1989", "claim-b16a-application-civic-1991", "claim-b16a-application-crx-del-sol-1992", "claim-b16a-rated-power-japan-1989-staged", "claim-b16a-rated-power-japan-1991-staged"],
          evidenceMode: "synthesis",
        },
        {
          id: "application-gap",
          text: "The US B16A3 path is intentionally not filled in by inference. Its vehicle identity, output standard, and test conditions still need a reopened primary or government record before the public dossier can treat it as verified.",
          claimIds: ["claim-b16a-application-integra-xsi-1989"],
          evidenceMode: "directly-supported",
        },
      ],
    },
  ],
  glossaryCandidates: [
    { term: "VTEC", plainExplanation: "A valvetrain system that switches between different cam profiles by hydraulically joining rocker arms.", claimIds: ["claim-b16a-vtec-hydraulic-switching"] },
    { term: "Valve lift", plainExplanation: "How far a cam profile opens a valve from its seat.", claimIds: ["claim-b16a-vtec-hydraulic-switching"] },
    { term: "Valve timing", plainExplanation: "When a valve opens and closes relative to piston and crankshaft position.", claimIds: ["claim-b16a-vtec-hydraulic-switching"] },
    { term: "Mean piston speed", plainExplanation: "A calculated average piston travel rate derived from stroke and engine speed; it is not the piston’s instantaneous speed.", claimIds: ["claim-b16a-stroke-japan-1989"] },
  ],
  translationNotes: [
    "Japanese technical labels are preserved in source-linked claims; public English prose is an independent translation or paraphrase.",
    "The term kgm is retained as the source unit until a rating-standard review determines the public conversion display.",
  ],
  sourceIds: ["source-honda-sports-drive-b16a-jp", "source-honda-b16a-en", "source-honda-b16a-ja"],
});

export type B16aNarrative = z.infer<typeof b16aNarrativeSchema>;
