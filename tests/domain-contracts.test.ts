import { describe, expect, it } from "vitest";

import {
  b16aPhase0Fixture,
  b16aPhase0FixtureSchema,
  validatedB16aPhase0Fixture,
} from "../src/domain/fixtures/b16a-phase-0.js";
import { claimSchema } from "../src/domain/claims.js";
import { sourceSchema } from "../src/domain/sources.js";

describe("MotorLover Phase 0 domain contracts", () => {
  it("accepts the B16A fixture with applications, qualified ratings, a conflict, and a calculation", () => {
    expect(validatedB16aPhase0Fixture.applications).toHaveLength(2);
    expect(validatedB16aPhase0Fixture.claims).toHaveLength(4);
    expect(validatedB16aPhase0Fixture.conflicts).toHaveLength(1);
    expect(validatedB16aPhase0Fixture.calculations).toHaveLength(1);

    const launchRating = validatedB16aPhase0Fixture.claims.find(
      (claim) => claim.id === "claim-b16a-rated-power-japan-1989",
    );
    expect(launchRating?.value.rawUnit).toBe("PS");
    expect(launchRating?.qualifiers).toContainEqual({ kind: "engine-speed", rpm: 7600 });
  });

  it("keeps workflow state independent from public evidence state", () => {
    const calculated = validatedB16aPhase0Fixture.claims.find(
      (claim) => claim.id === "claim-b16a-specific-power-japan-1989",
    );

    expect(calculated?.workflowState).toBe("research-assembly");
    expect(calculated?.publicEvidenceState).toBe("calculated");
  });

  it("requires a canonical URL or stable identifier for every registered source", () => {
    const source = { ...b16aPhase0Fixture.sources[0] };
    delete source.canonicalUrl;

    expect(sourceSchema.safeParse(source).success).toBe(false);
  });

  it("does not let a source-derived claim impersonate a calculated value", () => {
    const sourceClaim = b16aPhase0Fixture.claims[0];
    expect(claimSchema.safeParse({ ...sourceClaim, publicEvidenceState: "calculated" }).success).toBe(false);
  });

  it("rejects dangling calculation inputs", () => {
    const invalidFixture = structuredClone(b16aPhase0Fixture);
    invalidFixture.calculations[0]!.inputClaimIds = ["claim-not-in-fixture"];

    expect(b16aPhase0FixtureSchema.safeParse(invalidFixture).success).toBe(false);
  });

  it("retains both values when a context-qualified rating conflict is recorded", () => {
    const [conflict] = validatedB16aPhase0Fixture.conflicts;
    expect(conflict?.claimIds).toEqual([
      "claim-b16a-rated-power-japan-1989",
      "claim-b16a-rated-power-japan-1991",
    ]);
    expect(conflict?.blocksRelease).toBe(false);
  });

  it("requires a context comparison for every claim preserved in a conflict", () => {
    const invalidFixture = structuredClone(b16aPhase0Fixture);
    invalidFixture.conflicts[0]!.contextComparison.pop();

    expect(b16aPhase0FixtureSchema.safeParse(invalidFixture).success).toBe(false);
  });
});
