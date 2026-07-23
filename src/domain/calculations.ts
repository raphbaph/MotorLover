import { z } from "zod";

import { calculationIdSchema, claimIdSchema } from "./common";

export const calculationSchema = z.object({
  id: calculationIdSchema,
  outputClaimId: claimIdSchema,
  formula: z.enum([
    "specific-power",
    "specific-torque",
    "bore-to-stroke-ratio",
    "mean-piston-speed",
    "brake-mean-effective-pressure",
    "power-density",
    "torque-density",
    "percentage-change",
  ]),
  formulaVersion: z.string().regex(/^\d+\.\d+\.\d+$/, "Use semantic versioning for formulas."),
  inputClaimIds: z.array(claimIdSchema).min(1),
  storedValue: z.number().finite(),
  storedUnit: z.string().trim().min(1),
  displayValue: z.string().trim().min(1),
  displayPrecision: z.string().trim().min(1),
  freshness: z.enum(["fresh", "stale"]),
});

export type Calculation = z.infer<typeof calculationSchema>;
