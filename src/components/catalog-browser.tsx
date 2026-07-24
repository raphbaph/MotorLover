"use client";

import { useMemo, useState } from "react";

import type { CatalogEntry } from "../domain/catalog";
import type { PilotArchitecture } from "../domain/pilot-families";

type CatalogBrowserProps = {
  entries: readonly CatalogEntry[];
};

const architectureOptions: readonly { value: PilotArchitecture; label: string }[] = [
  { value: "inline-four", label: "Inline-four" },
  { value: "inline-six", label: "Inline-six" },
  { value: "pushrod-v8", label: "Pushrod V8" },
  { value: "rotary", label: "Rotary" },
];

export function CatalogBrowser({ entries }: CatalogBrowserProps) {
  const [query, setQuery] = useState("");
  const [architecture, setArchitecture] = useState<PilotArchitecture | "all">("all");
  const [status, setStatus] = useState<CatalogEntry["status"] | "all">("all");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredEntries = useMemo(
    () => entries.filter((entry) => {
      const matchesQuery = normalizedQuery.length === 0 || entry.searchText.toLowerCase().includes(normalizedQuery);
      const matchesArchitecture = architecture === "all" || entry.architecture === architecture;
      const matchesStatus = status === "all" || entry.status === status;
      return matchesQuery && matchesArchitecture && matchesStatus;
    }),
    [architecture, entries, normalizedQuery, status],
  );

  return (
    <main className="browse-page" id="content">
      <a className="skip-link" href="#browse-results">Skip to results</a>
      <header className="browse-header">
        <a className="wordmark browse-wordmark" href="/" aria-label="MotorLover home"><span className="wordmark-mark">M</span><span>MOTOR<span>LOVER</span></span></a>
        <a className="browse-back" href="/">Back to dossier ↗</a>
      </header>
      <section className="browse-hero" aria-labelledby="browse-title">
        <p className="eyebrow"><span>INDEX</span> Browse the field</p>
        <h1 id="browse-title">Find an engine worth opening up.</h1>
        <p>Search the working catalog by family, architecture, or research status. Preview dossiers are evidence-forward; scaffolds show where the next packet begins.</p>
      </section>
      <section className="browse-controls" aria-label="Catalog filters">
        <label className="browse-search"><span>Search</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try VTEC, rotary, or BMW" /></label>
        <label><span>Architecture</span><select value={architecture} onChange={(event) => setArchitecture(event.target.value as PilotArchitecture | "all")}><option value="all">All architectures</option>{architectureOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}</select></label>
        <label><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value as CatalogEntry["status"] | "all")}><option value="all">All statuses</option><option value="active-reference">Active reference</option><option value="research-scaffold">Research scaffold</option></select></label>
      </section>
      <section className="browse-results" id="browse-results" aria-labelledby="results-title">
        <div className="browse-results-heading"><div><p className="eyebrow"><span>RESULTS</span> Catalog view</p><h2 id="results-title">{filteredEntries.length} {filteredEntries.length === 1 ? "entry" : "entries"}</h2></div><p aria-live="polite">Filters update locally; no account or tracking required.</p></div>
        <div className="catalog-grid">
          {filteredEntries.map((entry) => <a className="catalog-entry" href={entry.href} key={entry.id}><div className="catalog-entry-top"><span>{entry.category.replace("engine-", "")}</span><span className={`catalog-status catalog-status-${entry.status}`}>{entry.status.replace("-", " ")}</span></div><h3>{entry.label}</h3><p>{entry.summary}</p><small>{entry.architecture.replace("-", " ")}</small><strong>{entry.status === "active-reference" ? "Open dossier ↗" : "View research queue ↗"}</strong></a>)}
        </div>
        {filteredEntries.length === 0 ? <div className="browse-empty"><strong>No matching entry.</strong><p>Try a broader term or clear one of the filters.</p></div> : null}
      </section>
    </main>
  );
}
