import { calculationSchema, type Calculation } from "./calculations";
import { calculationIdSchema, claimIdSchema } from "./common";

export const CALCULATION_FORMULA_VERSION = "1.0.0";

export type CalculationInput = {
  claimId: string;
  value: number;
  unit: string;
  contextKey: string;
};

export type CalculationOptions = {
  calculationId: string;
  outputClaimId: string;
};

type CalculationBuildOptions = CalculationOptions & {
  inputs: CalculationInput[];
};

export class CalculationInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CalculationInputError";
  }
}

const finite = (input: CalculationInput): number => {
  if (!Number.isFinite(input.value)) {
    throw new CalculationInputError(`Input ${input.claimId} is not finite.`);
  }
  return input.value;
};

const ensureContext = (inputs: CalculationInput[]) => {
  if (inputs.length === 0) {
    throw new CalculationInputError("A calculation needs at least one input claim.");
  }
  const contexts = new Set(inputs.map((input) => input.contextKey));
  if (contexts.size !== 1) {
    throw new CalculationInputError("All calculation inputs must share one context key.");
  }
  for (const input of inputs) finite(input);
};

const inputClaimIds = (inputs: CalculationInput[]) => inputs.map((input) => claimIdSchema.parse(input.claimId));

const calculation = (
  formula: Calculation["formula"],
  unit: string,
  value: number,
  displayValue: string,
  options: CalculationBuildOptions,
): Calculation => {
  if (!Number.isFinite(value)) {
    throw new CalculationInputError(`The ${formula} result is not finite.`);
  }
  return calculationSchema.parse({
    id: calculationIdSchema.parse(options.calculationId),
    outputClaimId: claimIdSchema.parse(options.outputClaimId),
    formula,
    formulaVersion: CALCULATION_FORMULA_VERSION,
    inputClaimIds: inputClaimIds(options.inputs),
    storedValue: value,
    storedUnit: unit,
    displayValue,
    displayPrecision: displayValue.includes(".") ? `${displayValue.split(".")[1]?.length ?? 0} decimal places` : "integer",
    freshness: "fresh",
  });
};

const powerWatts = (input: CalculationInput): number => {
  const value = finite(input);
  switch (input.unit) {
    case "W":
      return value;
    case "kW":
      return value * 1000;
    case "PS":
      return value * 735.49875;
    case "hp":
      return value * 745.699872;
    default:
      throw new CalculationInputError(`Unsupported power unit: ${input.unit}`);
  }
};

const torqueNewtonMetres = (input: CalculationInput): number => {
  const value = finite(input);
  switch (input.unit) {
    case "Nm":
      return value;
    case "kgf·m":
      return value * 9.80665;
    case "lb-ft":
      return value * 1.3558179483314004;
    default:
      throw new CalculationInputError(`Unsupported torque unit: ${input.unit}`);
  }
};

const volumeCubicMetres = (input: CalculationInput): number => {
  const value = finite(input);
  switch (input.unit) {
    case "m³":
      return value;
    case "L":
      return value / 1000;
    case "cm³":
      return value / 1_000_000;
    default:
      throw new CalculationInputError(`Unsupported volume unit: ${input.unit}`);
  }
};

const lengthMetres = (input: CalculationInput): number => {
  const value = finite(input);
  switch (input.unit) {
    case "m":
      return value;
    case "mm":
      return value / 1000;
    default:
      throw new CalculationInputError(`Unsupported length unit: ${input.unit}`);
  }
};

const rpm = (input: CalculationInput): number => {
  if (input.unit !== "rpm") {
    throw new CalculationInputError(`Unsupported engine-speed unit: ${input.unit}`);
  }
  return finite(input);
};

const positive = (value: number, label: string): number => {
  if (value <= 0) throw new CalculationInputError(`${label} must be greater than zero.`);
  return value;
};

export const calculateSpecificPower = ({ power, displacement, ...options }: CalculationOptions & {
  power: CalculationInput;
  displacement: CalculationInput;
}): Calculation => {
  const inputs = [power, displacement];
  ensureContext(inputs);
  const value = powerWatts(power) / 1000 / positive(volumeCubicMetres(displacement), "Displacement") / 1000;
  return calculation("specific-power", "kW/L", value, `${value.toFixed(1)} kW/L`, { ...options, inputs });
};

export const calculateSpecificTorque = ({ torque, displacement, ...options }: CalculationOptions & {
  torque: CalculationInput;
  displacement: CalculationInput;
}): Calculation => {
  const inputs = [torque, displacement];
  ensureContext(inputs);
  const value = torqueNewtonMetres(torque) / positive(volumeCubicMetres(displacement), "Displacement") / 1000;
  return calculation("specific-torque", "Nm/L", value, `${value.toFixed(1)} Nm/L`, { ...options, inputs });
};

export const calculateBoreToStrokeRatio = ({ bore, stroke, ...options }: CalculationOptions & {
  bore: CalculationInput;
  stroke: CalculationInput;
}): Calculation => {
  const inputs = [bore, stroke];
  ensureContext(inputs);
  const value = lengthMetres(bore) / positive(lengthMetres(stroke), "Stroke");
  return calculation("bore-to-stroke-ratio", "ratio", value, value.toFixed(3), { ...options, inputs });
};

export const calculateMeanPistonSpeed = ({ stroke, engineSpeed, ...options }: CalculationOptions & {
  stroke: CalculationInput;
  engineSpeed: CalculationInput;
}): Calculation => {
  const inputs = [stroke, engineSpeed];
  ensureContext(inputs);
  const value = 2 * lengthMetres(stroke) * positive(rpm(engineSpeed), "Engine speed") / 60;
  return calculation("mean-piston-speed", "m/s", value, `${value.toFixed(1)} m/s`, { ...options, inputs });
};

export const calculateBrakeMeanEffectivePressure = ({ torque, displacement, ...options }: CalculationOptions & {
  torque: CalculationInput;
  displacement: CalculationInput;
}): Calculation => {
  const inputs = [torque, displacement];
  ensureContext(inputs);
  const value = (4 * Math.PI * torqueNewtonMetres(torque)) / positive(volumeCubicMetres(displacement), "Displacement") / 100_000;
  return calculation("brake-mean-effective-pressure", "bar", value, `${value.toFixed(2)} bar`, { ...options, inputs });
};

export const calculatePowerDensity = ({ power, mass, ...options }: CalculationOptions & {
  power: CalculationInput;
  mass: CalculationInput;
}): Calculation => {
  const inputs = [power, mass];
  ensureContext(inputs);
  if (mass.unit !== "kg") throw new CalculationInputError(`Unsupported mass unit: ${mass.unit}`);
  const value = powerWatts(power) / 1000 / positive(finite(mass), "Mass");
  return calculation("power-density", "kW/kg", value, `${value.toFixed(3)} kW/kg`, { ...options, inputs });
};

export const calculateTorqueDensity = ({ torque, mass, ...options }: CalculationOptions & {
  torque: CalculationInput;
  mass: CalculationInput;
}): Calculation => {
  const inputs = [torque, mass];
  ensureContext(inputs);
  if (mass.unit !== "kg") throw new CalculationInputError(`Unsupported mass unit: ${mass.unit}`);
  const value = torqueNewtonMetres(torque) / positive(finite(mass), "Mass");
  return calculation("torque-density", "Nm/kg", value, `${value.toFixed(2)} Nm/kg`, { ...options, inputs });
};

export const calculatePercentageChange = ({ previous, current, ...options }: CalculationOptions & {
  previous: CalculationInput;
  current: CalculationInput;
}): Calculation => {
  const inputs = [previous, current];
  ensureContext(inputs);
  const previousValue = finite(previous);
  if (previousValue === 0) throw new CalculationInputError("Percentage-change baseline cannot be zero.");
  if (previous.unit !== current.unit) throw new CalculationInputError("Percentage-change inputs must use the same unit.");
  const value = ((finite(current) - previousValue) / Math.abs(previousValue)) * 100;
  return calculation("percentage-change", "%", value, `${value.toFixed(1)}%`, { ...options, inputs });
};

export const markCalculationStale = (result: Calculation): Calculation =>
  calculationSchema.parse({ ...result, freshness: "stale" });
