import { describe, expect, it } from "vitest";

import {
  b16aStagingDossierSchema,
  validatedB16aStagingDossier,
} from "../src/research/dossiers/b16a-staging.js";

describe("B16A staging dossier", () => {
  it("contains source-linked claims for the bounded Japanese applications", () => {
    expect(validatedB16aStagingDossier.applications).toHaveLength(3);
    expect(validatedB16aStagingDossier.claims).toHaveLength(17);
    expect(validatedB16aStagingDossier.claims.every((claim) => claim.provenance.origin === "source")).toBe(true);
  });

  it("preserves original units and qualified contexts", () => {
    const power = validatedB16aStagingDossier.claims.find(
      (claim) => claim.id === "claim-b16a-rated-power-japan-1989-staged",
    );
    const torque = validatedB16aStagingDossier.claims.find(
      (claim) => claim.id === "claim-b16a-rated-torque-japan-1989-staged",
    );

    expect(power?.value.rawUnit).toBe("PS");
    expect(power?.qualifiers).toContainEqual({ kind: "engine-speed", rpm: 7600 });
    expect(torque?.value.rawUnit).toBe("kgm");
    expect(torque?.qualifiers).toContainEqual({ kind: "engine-speed", rpm: 7000 });
  });

  it("keeps unresolved source conflicts and unknowns visible", () => {
    expect(validatedB16aStagingDossier.conflicts).toHaveLength(2);
    expect(validatedB16aStagingDossier.unknowns).toHaveLength(3);
    expect(validatedB16aStagingDossier.claims.find((claim) => claim.id === "claim-b16a-application-civic-1991")?.publicEvidenceState).toBe("disputed");
  });

  it("rejects a stale extraction summary", () => {
    const invalidDossier = structuredClone(validatedB16aStagingDossier);
    invalidDossier.extractionSummary.claimCount -= 1;

    expect(b16aStagingDossierSchema.safeParse(invalidDossier).success).toBe(false);
  });
});
