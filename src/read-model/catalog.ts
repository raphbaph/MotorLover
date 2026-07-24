import { catalogEntrySchema, type CatalogEntry } from "../domain/catalog";
import { pilotFamilies } from "../research/pilots/families";

const familyEntries = pilotFamilies.map((family) => catalogEntrySchema.parse({
  id: `catalog-${family.id}`,
  label: family.label,
  category: "engine-family",
  architecture: family.architecture,
  status: family.dossierStatus,
  summary: family.ontologyNote,
  href: "/#pilot-families",
  searchText: `${family.label} ${family.marque} ${family.architecture} ${family.eligibleScope}`,
}));

export const catalogEntries: readonly CatalogEntry[] = [
  catalogEntrySchema.parse({
    id: "catalog-honda-b16a",
    label: "Honda B16A",
    category: "engine-variant",
    architecture: "inline-four",
    status: "active-reference",
    summary: "A preview dossier for Honda's compact, high-rpm VTEC inline-four.",
    href: "/",
    searchText: "Honda B16A B-series inline-four VTEC passenger car preview dossier",
  }),
  ...familyEntries.filter((entry) => entry.id !== "catalog-engine-family-honda-b-series"),
];
