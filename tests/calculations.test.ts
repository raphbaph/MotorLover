import { describe, expect, it } from "vitest";

import {
  CalculationInputError,
  calculateBoreToStrokeRatio,
  calculateBrakeMeanEffectivePressure,
  calculateMeanPistonSpeed,
  calculatePercentageChange,
  calculatePowerDensity,
  calculateSpecificPower,
  calculateSpecificTorque,
  calculateTorqueDensity,
  markCalculationStale,
} from "../src/domain/calculation-library.js";

const input = (claimId: string, value: number, unit: string, contextKey = "b16a-japan-1989-integra-xsi-manual") => ({
  claimId,
  value,
  unit,
  contextKey,
});

const base = {
  calculationId: "calculation-test",
  outputClaimId: "claim-calculated-test",
};

describe("versioned derived metrics", () => {
  it("calculates specific power from PS and litres without losing claim IDs", () => {
    const result = calculateSpecificPower({
      ...base,
      power: input("claim-power", 160, "PS"),
      displacement: input("claim-displacement", 1.595, "L"),
    });

    expect(result.storedUnit).toBe("kW/L");
    expect(result.storedValue).toBeCloseTo(73.78, 2);
    expect(result.displayValue).toBe("73.8 kW/L");
    expect(result.inputClaimIds).toEqual(["claim-power", "claim-displacement"]);
    expect(result.formulaVersion).toBe("1.0.0");
    expect(calculateSpecificTorque({
      ...base,
      torque: input("claim-torque", 152, "Nm"),
      displacement: input("claim-displacement", 1.595, "L"),
    }).storedValue).toBeCloseTo(95.3, 1);
  });

  it("calculates bore/stroke, mean piston speed, and BMEP", () => {
    const bore = input("claim-bore", 81, "mm");
    const stroke = input("claim-stroke", 77.4, "mm");
    const rpm = input("claim-rpm", 7600, "rpm");
    const torque = input("claim-torque", 152, "Nm");
    const displacement = input("claim-displacement", 1.595, "L");

    expect(calculateBoreToStrokeRatio({ ...base, bore, stroke }).storedValue).toBeCloseTo(1.047, 3);
    expect(calculateMeanPistonSpeed({ ...base, stroke, engineSpeed: rpm }).storedValue).toBeCloseTo(19.608, 3);
    expect(calculateBrakeMeanEffectivePressure({ ...base, torque, displacement }).storedValue).toBeCloseTo(11.975475, 5);
  });

  it("calculates mass-normalized density and percentage change", () => {
    const context = "b16a-japan-1989-integra-xsi-manual";
    expect(calculatePowerDensity({
      ...base,
      power: input("claim-power", 117.68, "kW", context),
      mass: input("claim-mass", 138, "kg", context),
    }).storedValue).toBeCloseTo(0.853, 3);
    expect(calculateTorqueDensity({
      ...base,
      torque: input("claim-torque", 152, "Nm", context),
      mass: input("claim-mass", 138, "kg", context),
    }).storedValue).toBeCloseTo(1.101, 3);
    expect(calculatePercentageChange({
      ...base,
      previous: input("claim-old-power", 160, "PS", context),
      current: input("claim-new-power", 170, "PS", context),
    }).storedValue).toBeCloseTo(6.25, 5);
  });

  it("rejects ambiguous contexts and unsupported units", () => {
    expect(() => calculateSpecificPower({
      ...base,
      power: input("claim-power", 160, "PS", "japan"),
      displacement: input("claim-displacement", 1.595, "L", "usa"),
    })).toThrow(CalculationInputError);
    expect(() => calculateSpecificPower({
      ...base,
      power: input("claim-power", 160, "horsepower"),
      displacement: input("claim-displacement", 1.595, "L"),
    })).toThrow(CalculationInputError);
    expect(() => calculatePercentageChange({
      ...base,
      previous: input("claim-old", 0, "PS"),
      current: input("claim-new", 1, "PS"),
    })).toThrow(CalculationInputError);
  });

  it("marks dependent output stale without mutating the original result", () => {
    const fresh = calculateSpecificPower({
      ...base,
      power: input("claim-power", 160, "PS"),
      displacement: input("claim-displacement", 1.595, "L"),
    });
    const stale = markCalculationStale(fresh);

    expect(fresh.freshness).toBe("fresh");
    expect(stale.freshness).toBe("stale");
    expect(stale.storedValue).toBe(fresh.storedValue);
  });
});
