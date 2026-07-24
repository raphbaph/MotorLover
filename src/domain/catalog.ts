import { z } from "zod";

import { pilotArchitectureSchema } from "./pilot-families";

export const catalogEntrySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  label: z.string().trim().min(1),
  category: z.enum(["engine-family", "engine-variant"]),
  architecture: pilotArchitectureSchema,
  status: z.enum(["active-reference", "research-scaffold"]),
  summary: z.string().trim().min(1),
  href: z.string().startsWith("/"),
  searchText: z.string().trim().min(1),
});

export type CatalogEntry = z.infer<typeof catalogEntrySchema>;
