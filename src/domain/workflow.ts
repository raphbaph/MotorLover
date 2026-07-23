import { z } from "zod";

import { actorSchema, timestampSchema, workflowStateSchema } from "./common";

export const workflowEventSchema = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  subjectId: z.string().regex(/^[a-z][a-z0-9-]*$/),
  from: workflowStateSchema.optional(),
  to: workflowStateSchema,
  actor: actorSchema,
  at: timestampSchema,
  reason: z.string().trim().min(1),
});

export type WorkflowEvent = z.infer<typeof workflowEventSchema>;
