"use client";

import { useEffect, useState } from "react";

import { LearningExplorer } from "./learning-explorer";
import { b16aAnatomy, b16aComparison, b16aFourStrokeCycle, b16aGlossary, phaseSixFamilies, phaseSixResearchPackets, rotaryLearningPath } from "../read-model/learning";
import type { B16aReadModel } from "../read-model/b16a";

type MechanismMode = "low" | "high";

const mechanismStates: Record<
  MechanismMode,
  {
    label: string;
    threshold: string;
    caption: string;
    points: ReadonlyArray<{ label: string; value: string }>;
  }
> = {
  low: {
    label: "Low-lift state",
    threshold: "Below the approximate switch window",
    caption: "Outer low-lift profiles operate the valves; the center lobe spins in lost motion.",
    points: [
      { label: "Valve control", value: "Outer low-lift lobes" },
      { label: "Center profile", value: "Waiting in lost motion" },
    ],
  },
  high: {
    label: "High-lift state",
    threshold: "Approx. 4,800–5,200 rpm · conditional",
    caption: "Hydraulic pins join the rocker arms; the center high-lift profile takes control.",
    points: [
      { label: "Valve control", value: "Center high-lift lobe" },
      { label: "Rocker group", value: "Joined by oil pressure" },
    ],
  },
};

function EvidenceTag({ state }: { state: string }) {
  return <span className={`evidence-tag evidence-${state}`}>{state.replaceAll("-", " ")}</span>;
}

function ClaimRefs({ refs }: { refs: B16aReadModel["atAGlance"][number]["claimRefs"] }) {
  return (
    <span className="claim-refs" aria-label="Evidence references">
      {refs.map((ref) => (
        <span className="claim-ref-item" key={ref.claimId} title={`${ref.originalValue}${ref.originalUnit ? ` ${ref.originalUnit}` : ""} · ${ref.publicEvidenceState.replaceAll("-", " ")}`}>
          <EvidenceTag state={ref.publicEvidenceState} />
          {ref.sourceIds.map((sourceId, index) => (
            <a className="claim-source-link" href={`#source-${sourceId}`} key={sourceId} aria-label={`Open source ${index + 1} for claim ${ref.claimId}`}>
              ↗
            </a>
          ))}
        </span>
      ))}
    </span>
  );
}

function SourceDrawer({ model }: { model: B16aReadModel }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const syncOpenState = () => {
      if (!window.location.hash.startsWith("#source-")) return;

      setIsOpen(true);
      const targetId = window.location.hash.slice(1);
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ block: "center" });
      });
    };

    syncOpenState();
    window.addEventListener("hashchange", syncOpenState);
    return () => window.removeEventListener("hashchange", syncOpenState);
  }, []);

  return (
    <details className="source-drawer" id="sources" open={isOpen} onToggle={(event) => setIsOpen(event.currentTarget.open)}>
      <summary>
        <span>Source drawer</span>
        <span className="summary-meta">{model.sources.length} registered sources · provenance stays visible</span>
        <span className="summary-mark" aria-hidden="true">↘</span>
      </summary>
      <div className="source-drawer-body">
        {model.sources.map((source, index) => (
          <article className="source-row" id={`source-${source.id}`} key={source.id}>
            <div className="source-index">0{index + 1}</div>
            <div>
              <p className="source-publisher">{source.publisher} · {source.language}</p>
              <h3>{source.title}</h3>
              <p className="source-meta">
                {source.locatorCount} discovery locator{source.locatorCount === 1 ? "" : "s"} · rights: {source.rightsStatus.replaceAll("-", " ")}
              </p>
            </div>
            {source.url ? <a href={source.url} target="_blank" rel="noreferrer">Open source ↗</a> : null}
          </article>
        ))}
      </div>
    </details>
  );
}

function MechanismVisual() {
  const [mode, setMode] = useState<MechanismMode>("low");
  const isHigh = mode === "high";
  const state = mechanismStates[mode];

  return (
    <div className="mechanism-card" aria-labelledby="mechanism-visual-title">
      <div className="mechanism-heading">
        <div>
          <p className="section-kicker">A simplified teaching visual</p>
          <h3 id="mechanism-visual-title">Three lobes. One decisive join.</h3>
          <p className="mechanism-current-state" aria-live="polite">{state.label} <span>·</span> {state.threshold}</p>
        </div>
        <fieldset className="mode-switch">
          <legend className="visually-hidden">VTEC operating mode</legend>
          <button type="button" aria-pressed={!isHigh} aria-controls="mechanism-stage" className={!isHigh ? "is-active" : ""} onClick={() => setMode("low")}>Low lift</button>
          <button type="button" aria-pressed={isHigh} aria-controls="mechanism-stage" className={isHigh ? "is-active" : ""} onClick={() => setMode("high")}>High lift</button>
        </fieldset>
      </div>
      <div id="mechanism-stage" className={`mechanism-stage mechanism-${mode}`} role="img" aria-label={`${state.label}: ${state.caption}`} aria-describedby="mechanism-note">
        <div className="cam-label cam-left">LOW</div>
        <div className="cam-label cam-center">HIGH</div>
        <div className="cam-label cam-right">LOW</div>
        <div className="camshaft" aria-hidden="true">
          <span className="cam-lobe cam-lobe-left" />
          <span className="cam-lobe cam-lobe-center" />
          <span className="cam-lobe cam-lobe-right" />
        </div>
        <div className="rocker-row" aria-hidden="true">
          <span className="rocker rocker-left" />
          <span className={`rocker rocker-center ${isHigh ? "is-joined" : ""}`} />
          <span className="rocker rocker-right" />
          <span className={`hydraulic-pin pin-left ${isHigh ? "is-joined" : ""}`} />
          <span className={`hydraulic-pin pin-right ${isHigh ? "is-joined" : ""}`} />
        </div>
        <div className="valve-row" aria-hidden="true">
          <span className="valve valve-left" />
          <span className="valve valve-right" />
        </div>
        <div className="mechanism-caption">
          <span className="caption-dot" />
          {state.caption}
        </div>
      </div>
      <div className="mechanism-state-grid" aria-live="polite">
        {state.points.map((point) => (
          <div className="mechanism-state-point" key={point.label}>
            <span>{point.label}</span>
            <strong>{point.value}</strong>
          </div>
        ))}
      </div>
      <p className="diagram-note" id="mechanism-note">Simplified: one intake or exhaust trio is shown. The real engine uses corresponding arrangements on both sides. Cam, rocker, pin, and valve geometry are schematic, not to scale.</p>
    </div>
  );
}

export function B16ADossier({ model }: { model: B16aReadModel }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: model.title,
    description: model.dek,
    inLanguage: "en",
    isAccessibleForFree: true,
    about: {
      "@type": "Thing",
      name: "Honda B16A",
    },
    citation: model.sources.filter((source) => source.url).map((source) => source.url),
  };

  return (
    <main id="content">
      <a className="skip-link" href="#at-a-glance">Skip to dossier content</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="MotorLover home">
          <span className="wordmark-mark">M</span>
          <span>MOTOR<span>LOVER</span></span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#at-a-glance">The dossier</a>
          <a href="/browse">Browse</a>
          <a href="#applications">Applications</a>
          <a href="#learning">Learn</a>
          <a href="#compare">Compare</a>
          <a href="#conflicts">Review</a>
          <a href="#sources">Sources</a>
        </nav>
        <span className="header-status"><span className="status-dot" /> Preview dossier 01</span>
      </header>

      <div className="page-shell" id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span>01</span> Reference dossier / Honda B-series</p>
            <h1 id="hero-title">{model.title}<span className="hero-period">’89</span></h1>
            <p className="hero-dek">{model.dek}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#why-it-matters">Read the story <span>↓</span></a>
              <a className="text-link" href="#at-a-glance">Jump to the numbers <span>↗</span></a>
            </div>
            <div className="hero-note"><span className="note-line" /> Preview only — claims remain in research assembly.</div>
          </div>
          <div className="hero-plate" aria-label="Abstract illustration of a high-revving engine valvetrain">
            <div className="plate-rings" aria-hidden="true"><span /><span /><span /></div>
            <div className="plate-label">ENGINE / 01</div>
            <div className="plate-code">B16<span>A</span></div>
            <div className="plate-spec">1.6L · DOHC · VTEC</div>
            <div className="plate-power"><strong>160</strong><span>PS<br />@ 7,600</span></div>
            <svg className="plate-diagram" viewBox="0 0 460 310" role="img" aria-label="Abstract line drawing of three cam lobes and rocker arms">
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M18 228h424" opacity=".3" />
                <path d="M42 190c28-38 58-59 91-63 50-7 77 39 124 22 37-14 55-58 89-64 44-8 78 19 92 52" opacity=".5" />
                <path d="M31 215c45-18 74-26 112-23 52 3 91 37 143 20 37-12 72-46 121-45 22 0 38 5 50 10" opacity=".38" />
                <circle cx="132" cy="159" r="46" />
                <circle cx="230" cy="142" r="67" />
                <circle cx="331" cy="159" r="46" />
                <circle cx="132" cy="159" r="6" fill="currentColor" />
                <circle cx="230" cy="142" r="6" fill="currentColor" />
                <circle cx="331" cy="159" r="6" fill="currentColor" />
                <path d="M80 108l-14-22m62-14V43m52 65 14-22M177 70l-14-28m67 33V28m64 42 14-28m29 52 16-20" opacity=".65" />
                <path d="M132 205v70m98-133v133m101-70v70" opacity=".6" />
                <path d="M91 275h81m17 0h81m18 0h81" />
              </g>
              <g fill="currentColor" fontFamily="Avenir Next, sans-serif" fontSize="9" letterSpacing="2">
                <text x="101" y="300">LOW</text><text x="213" y="300">HIGH</text><text x="301" y="300">LOW</text>
              </g>
            </svg>
            <div className="plate-foot">MOTORLOVER / FIRST FIXTURE</div>
          </div>
        </section>

        <section className="thesis-strip" aria-label="Dossier thesis">
          <p className="thesis-label">The thesis</p>
          <p>{model.hero.whyItMatters}</p>
          <span className="thesis-arrow" aria-hidden="true">↘</span>
        </section>

        <section className="dossier-section glance-section" id="at-a-glance" aria-labelledby="glance-title">
          <div className="section-intro">
            <p className="eyebrow"><span>02</span> The short version</p>
            <h2 id="glance-title">At a glance</h2>
            <p className="section-lead">A tiny engine with an unusually clear point of view: preserve daily manners, then move the drama toward the top of the dial.</p>
          </div>
          <div className="facts-grid">
            {model.atAGlance.map((fact, index) => (
              <article className={`fact fact-${index + 1}`} key={fact.id}>
                <div className="fact-topline"><span>0{index + 1}</span><ClaimRefs refs={fact.claimRefs} /></div>
                <p className="fact-label">{fact.label}</p>
                <p className="fact-value">{fact.displayValue}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="story-grid" id="why-it-matters" aria-label="Why the B16A matters">
          <div className="story-aside">
            <p className="eyebrow"><span>03</span> Why it matters</p>
            <p className="aside-number">01<span>/04</span></p>
            <p className="aside-caption">A passenger-car answer to a race-engine question.</p>
          </div>
          <div className="story-copy">
            {model.sections[0]?.paragraphs.map((paragraph, index) => (
              <div className="story-paragraph" key={paragraph.id}>
                <p className="paragraph-index">{String(index + 1).padStart(2, "0")}</p>
                <div><p>{paragraph.text}</p><EvidenceTag state={paragraph.claimRefs[0]?.publicEvidenceState ?? "unknown"} /></div>
              </div>
            ))}
          </div>
        </section>

        <section className="mechanism-section dossier-section" id="mechanism" aria-labelledby="mechanism-title">
          <div className="section-intro mechanism-intro">
            <p className="eyebrow"><span>04</span> The defining hardware</p>
            <h2 id="mechanism-title">How VTEC works</h2>
            <p className="section-lead">Not a magic button. A hydraulic decision about which cam profile gets to speak.</p>
          </div>
          <MechanismVisual />
          <div className="mechanism-footnote"><span>Source-backed explanation</span><span>Approx. switch range: 4,800–5,200 rpm · ECU also considers load + vehicle speed <EvidenceTag state="approximate" /></span></div>
        </section>

        <section className="architecture-section dossier-section" id="architecture" aria-labelledby="architecture-title">
          <div className="section-intro">
            <p className="eyebrow"><span>05</span> Under the skin</p>
            <h2 id="architecture-title">Short stroke, careful mass</h2>
          </div>
          <div className="architecture-content">
            <div className="architecture-copy">
              {model.sections[2]?.paragraphs.map((paragraph) => <p key={paragraph.id}>{paragraph.text}</p>)}
              <div className="architecture-annotation"><span className="annotation-mark">↘</span><span>Calculated later from the same inputs: the bore is {"81.0 / 77.4"} = <strong>1.047×</strong> the stroke.</span></div>
            </div>
            <div className="geometry-panel">
              <div className="geometry-head"><span>ROTATING GEOMETRY</span><span>1989 / JDM</span></div>
              <div className="geometry-drawing" aria-hidden="true">
                <div className="bore-circle"><span>81.0</span><small>BORE / MM</small></div>
                <div className="stroke-line"><span>77.4</span><small>STROKE / MM</small></div>
              </div>
              <div className="geometry-foot"><span>short-stroke bias</span><span>high-rpm intent</span></div>
            </div>
          </div>
        </section>

        <section className="applications-section dossier-section" id="applications" aria-labelledby="applications-title">
          <div className="section-intro applications-intro">
            <p className="eyebrow"><span>06</span> Where it lived</p>
            <h2 id="applications-title">Applications are not aliases</h2>
            <p className="section-lead">The same engine identity can move between cars. Market, revision, transmission, and model year stay attached to the relationship.</p>
          </div>
          <div className="application-list">
            {model.applications.map((application, index) => (
              <article className="application-row" key={application.id}>
                <div className="application-index">0{index + 1}</div>
                <div className="application-main"><h3>{application.vehicleName}</h3><p>{application.market} · {application.modelYears}{application.transmission ? ` · ${application.transmission}` : ""}</p></div>
                <div className="application-engine"><span>ENGINE</span><strong>{application.engineLabel}</strong></div>
                <div className="application-evidence"><EvidenceTag state={application.evidenceState} /></div>
              </article>
            ))}
          </div>
          <p className="application-note"><span>↗</span> The 1991 Civic context is disclosed as disputed because the sources group the application differently. It stays visible instead of being quietly flattened.</p>
        </section>

        <section className="calculation-section dossier-section" id="calculated" aria-labelledby="calculation-title">
          <div className="calc-mark" aria-hidden="true">∑</div>
          <div className="calc-copy"><p className="eyebrow"><span>07</span> Derived, not published</p><h2 id="calculation-title">The number behind the number</h2><p>MotorLover calculates only from context-matched inputs. The original PS rating stays on the page; the derived metric gets its own label and formula version.</p></div>
          {model.calculations.map((calculation) => <div className="calc-result" key={calculation.id}><span>{calculation.label} · {calculation.formulaVersion}</span><strong>{calculation.displayValue}</strong><small>{calculation.metric} / launch context</small></div>)}
        </section>

        <section className="uncertainty-section dossier-section" id="uncertainty" aria-labelledby="uncertainty-title">
          <div className="section-intro">
            <p className="eyebrow"><span>08</span> What we do not smooth over</p>
            <h2 id="uncertainty-title">The honest edges</h2>
          </div>
          <div className="uncertainty-grid">
            {model.unknowns.map((unknown, index) => <article className="unknown-row" key={unknown.topic}><span className="unknown-index">0{index + 1}</span><div><h3>{unknown.topic}</h3><p>{unknown.reason}</p><small>Next: {unknown.nextEvidence}</small></div><span className="unknown-state">unknown</span></article>)}
          </div>
        </section>

        <section className="conflict-section dossier-section" id="conflicts" aria-labelledby="conflicts-title">
          <div className="section-intro">
            <p className="eyebrow"><span>09</span> Review ledger</p>
            <h2 id="conflicts-title">Where the record disagrees</h2>
            <p className="section-lead">Conflicting evidence stays attached to its context. A disclosed disagreement is not silently flattened into one confident number.</p>
          </div>
          <div className="conflict-list">
            {model.conflicts.map((conflict, index) => (
              <article className={`conflict-row ${conflict.blocksRelease ? "conflict-blocking" : ""}`} key={conflict.id}>
                <div className="conflict-index"><span>0{index + 1}</span><strong>{conflict.blocksRelease ? "Release blocker" : "Disclosed"}</strong></div>
                <div className="conflict-copy"><h3>{conflict.title}</h3><p>{conflict.explanation}</p><small>{conflict.claimIds.length} claims compared · preserved in review history</small></div>
              </article>
            ))}
          </div>
        </section>

        <section className="variant-section dossier-section" id="variants" aria-labelledby="variants-title">
          <div className="variant-heading"><div><p className="eyebrow"><span>10</span> Boundaries</p><h2 id="variants-title">Variant map</h2></div><p>Official codes matter. A new trim does not.</p></div>
          <div className="variant-list">{model.variants.map((variant) => <article className="variant-row" key={variant.id}><div className="variant-code">{variant.code}</div><div className="variant-name"><h3>{variant.label}</h3><p>{variant.boundaryNote}</p></div><span className="variant-arrow">→</span></article>)}</div>
        </section>

        <LearningExplorer
          cycle={b16aFourStrokeCycle}
          anatomy={b16aAnatomy}
          glossary={b16aGlossary}
          comparison={b16aComparison}
          rotaryPath={rotaryLearningPath}
          families={phaseSixFamilies}
          researchPackets={phaseSixResearchPackets}
        />

        <SourceDrawer model={model} />

        <footer className="site-footer"><div className="footer-brand"><span className="wordmark-mark">M</span><span>MOTOR<span>LOVER</span></span></div><p>An evidence-forward encyclopedia of passenger-car engines.</p><div className="footer-meta"><span>Reference dossier 01</span><span>Research assembly / 23 Jul 2026</span><a href="#top">Back to top ↑</a></div></footer>
      </div>
    </main>
  );
}
