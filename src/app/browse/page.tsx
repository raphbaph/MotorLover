import type { Metadata } from "next";

import { CatalogBrowser } from "../../components/catalog-browser";
import { catalogEntries } from "../../read-model/catalog";

export const metadata: Metadata = {
  title: "Browse — MotorLover",
  description: "Search MotorLover's evidence-forward passenger-car engine catalog.",
};

export default function BrowsePage() {
  return <CatalogBrowser entries={catalogEntries} />;
}
