import { describe, expect, it } from "vitest";

import { b16aReadModel, b16aReadModelSchema } from "../src/read-model/b16a.js";

describe("B16A dossier read model", () => {
  it("is presentation-ready without exposing raw claim semantics to a page", () => {
    expect(b16aReadModel.publicStatus).toBe("preview-only");
    expect(b16aReadModel.atAGlance).toHaveLength(6);
    expect(b16aReadModel.sections).toHaveLength(3);
    expect(b16aReadModel.applications).toHaveLength(3);
  });

  it("keeps original units and public evidence labels in claim references", () => {
    const output = b16aReadModel.atAGlance.find((fact) => fact.id === "launch-output");
    const power = output?.claimRefs.find((claim) => claim.claimId === "claim-b16a-rated-power-japan-1989-staged");

    expect(power?.originalValue).toBe("160");
    expect(power?.originalUnit).toBe("PS");
    expect(power?.publicEvidenceState).toBe("verified");
    expect(power?.sourceIds).toEqual(["source-honda-sports-drive-b16a-jp"]);
  });

  it("labels calculated metrics and retains their input claim IDs", () => {
    const metric = b16aReadModel.calculations[0];

    expect(metric?.label).toBe("Calculated");
    expect(metric?.inputClaimIds).toEqual([
      "claim-b16a-rated-power-japan-1989-staged",
      "claim-b16a-displacement-japan-1989-staged",
    ]);
    expect(metric?.freshness).toBe("fresh");
  });

  it("keeps conflicts, unknowns, and media rights visible in the model", () => {
    expect(b16aReadModel.conflicts).toHaveLength(3);
    expect(b16aReadModel.unknowns).toHaveLength(3);
    expect(b16aReadModel.mediaRightsNote).toMatch(/per-asset/);
  });

  it("round-trips through the public read-model contract", () => {
    expect(b16aReadModelSchema.safeParse(b16aReadModel).success).toBe(true);
  });
});
