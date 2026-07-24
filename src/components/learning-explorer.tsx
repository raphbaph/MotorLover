"use client";

import { useState } from "react";

import type { AnatomyPart, ComparisonView, FourStrokeCycle, GlossaryEntry } from "../domain/learning";
import type { PilotFamily } from "../domain/pilot-families";
import type { PilotResearchPacket } from "../domain/pilot-families";

type RotaryPath = {
  title: string;
  intro: string;
  steps: readonly string[];
};

type LearningExplorerProps = {
  cycle: FourStrokeCycle;
  anatomy: readonly AnatomyPart[];
  glossary: readonly GlossaryEntry[];
  comparison: ComparisonView;
  rotaryPath: RotaryPath;
  families: readonly PilotFamily[];
  researchPackets: readonly PilotResearchPacket[];
};

export function LearningExplorer({ cycle, anatomy, glossary, comparison, rotaryPath, families, researchPackets }: LearningExplorerProps) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [anatomyId, setAnatomyId] = useState(anatomy[0]?.id ?? "bore");
  const [glossaryId, setGlossaryId] = useState(glossary[0]?.id ?? "vtec");
  const phase = cycle.phases[phaseIndex] ?? cycle.phases[0]!;
  const selectedPart = anatomy.find((part) => part.id === anatomyId) ?? anatomy[0]!;
  const selectedTerm = glossary.find((entry) => entry.id === glossaryId) ?? glossary[0]!;

  return (
    <section className="learning-section dossier-section" id="learning" aria-labelledby="learning-title">
      <div className="section-intro learning-intro">
        <p className="eyebrow"><span>11</span> Learn the machinery</p>
        <h2 id="learning-title">Build the mental model</h2>
        <p className="section-lead">Short interactive lessons for the parts that make the B16A legible—and the architectures that need a different vocabulary.</p>
      </div>

      <div className="learning-grid">
        <article className="lesson-card cycle-card" id="four-stroke" aria-labelledby="cycle-title">
          <div className="lesson-kicker">01 / Four-stroke cycle</div>
          <h3 id="cycle-title">One loop, four jobs</h3>
          <p>{cycle.intro}</p>
          <div className="cycle-track" aria-label="Four-stroke cycle phases">
            {cycle.phases.map((item, index) => (
              <button
                className={`cycle-step ${index === phaseIndex ? "is-active" : ""}`}
                type="button"
                key={item.id}
                aria-pressed={index === phaseIndex}
                onClick={() => setPhaseIndex(index)}
              >
                <span>0{item.number}</span>{item.label}
              </button>
            ))}
          </div>
          <div className={`cycle-visual cycle-${phase.id}`} role="img" aria-label={`${phase.label}: piston ${phase.pistonAction.toLowerCase()}, ${phase.valveAction.toLowerCase()}`}>
            <div className="cycle-cylinder"><span className="cycle-piston" /><span className="cycle-spark" /></div>
            <div className="cycle-label">{phase.label}</div>
          </div>
          <div className="cycle-copy"><span>{phase.pistonAction}</span><strong>{phase.valveAction}</strong><p>{phase.teachingNote}</p></div>
          <button className="lesson-next" type="button" onClick={() => setPhaseIndex((phaseIndex + 1) % cycle.phases.length)}>Next phase ↗</button>
        </article>

        <article className="lesson-card anatomy-card" id="anatomy" aria-labelledby="anatomy-title">
          <div className="lesson-kicker">02 / Selectable anatomy</div>
          <h3 id="anatomy-title">Point at the hardware</h3>
          <p>Choose one part. The explanation stays scoped to what the B16A evidence can actually support.</p>
          <div className="anatomy-layout">
            <div className="anatomy-diagram" role="img" aria-label={`Simplified B16A anatomy diagram highlighting ${selectedPart.label}`}>
              <span className={`anatomy-shape anatomy-shape-bore ${selectedPart.id === "bore" ? "is-selected" : ""}`} />
              <span className={`anatomy-shape anatomy-shape-stroke ${selectedPart.id === "stroke" ? "is-selected" : ""}`} />
              <span className={`anatomy-shape anatomy-shape-cam ${selectedPart.id === "camshaft" ? "is-selected" : ""}`} />
              <span className={`anatomy-shape anatomy-shape-rocker ${selectedPart.id === "rocker-arms" ? "is-selected" : ""}`} />
              <span className={`anatomy-shape anatomy-shape-pin ${selectedPart.id === "hydraulic-pins" ? "is-selected" : ""}`} />
              <span className={`anatomy-shape anatomy-shape-valves ${selectedPart.id === "valves" ? "is-selected" : ""}`} />
              <small>SCHEMATIC / NOT TO SCALE</small>
            </div>
            <div className="anatomy-list" role="listbox" aria-label="B16A anatomy parts">
              {anatomy.map((part) => <button className={part.id === selectedPart.id ? "is-selected" : ""} type="button" role="option" aria-selected={part.id === selectedPart.id} key={part.id} onClick={() => setAnatomyId(part.id)}><span>{part.category}</span>{part.label}</button>)}
            </div>
          </div>
          <div className="anatomy-detail"><span>{selectedPart.category}</span><strong>{selectedPart.label}</strong><p>{selectedPart.summary}</p><small>{selectedPart.evidenceNote}</small></div>
        </article>
      </div>

      <article className="comparison-card" id="compare" aria-labelledby="comparison-title">
        <div className="comparison-heading"><div><div className="lesson-kicker">03 / Transparent comparison</div><h3 id="comparison-title">{comparison.title}</h3><p>{comparison.intro}</p></div><span className="comparison-mark">↘</span></div>
        <div className="comparison-table" role="table" aria-label="B16A context comparison">
          <div className="comparison-row comparison-head" role="row"><span role="columnheader">Record</span><span role="columnheader">Original rating</span><span role="columnheader">Derived metric</span><span role="columnheader">Context</span></div>
          {comparison.engines.map((engine) => <div className="comparison-row" role="row" key={engine.id}><div role="cell"><strong>{engine.label}</strong><small>{engine.engineCode} · {engine.displacementLitres.toFixed(3)} L</small></div><div role="cell"><strong>{engine.originalRating.display}</strong><small>{engine.evidenceState}</small></div><div role="cell"><strong>{engine.derivedMetrics[0]?.displayValue}</strong><small>calculated · {engine.derivedMetrics[0]?.unit}</small></div><div role="cell"><strong>{engine.contextLabel}</strong><small>{engine.note}</small></div></div>)}
        </div>
        <p className="comparison-note">Formula: {comparison.metricNote}</p>
      </article>

      <div className="learning-lower-grid">
        <article className="glossary-card" id="glossary" aria-labelledby="glossary-title">
          <div className="lesson-kicker">04 / Core glossary</div>
          <h3 id="glossary-title">Words worth keeping</h3>
          <div className="glossary-tabs" role="tablist" aria-label="Glossary terms">
            {glossary.map((entry) => <button type="button" role="tab" aria-selected={entry.id === selectedTerm.id} className={entry.id === selectedTerm.id ? "is-selected" : ""} key={entry.id} onClick={() => setGlossaryId(entry.id)}>{entry.term}</button>)}
          </div>
          <div className="glossary-detail" role="tabpanel"><strong>{selectedTerm.term}</strong><p>{selectedTerm.definition}</p><small>Why it matters: {selectedTerm.whyItMatters}</small></div>
        </article>

        <article className="rotary-card" id="rotary-path" aria-labelledby="rotary-title">
          <div className="lesson-kicker">05 / Rotary path</div>
          <h3 id="rotary-title">{rotaryPath.title}</h3>
          <p>{rotaryPath.intro}</p>
          <ol>{rotaryPath.steps.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol>
        </article>
      </div>

      <article className="pilot-card" id="pilot-families" aria-labelledby="pilot-title">
        <div className="pilot-heading"><div><div className="lesson-kicker">Phase 6 / Pilot families</div><h3 id="pilot-title">Same ontology, different engines</h3><p>These families are next in the research queue. The shared model changes architecture vocabulary without inventing claims.</p></div><span className="pilot-status">{families.length} scaffolds</span></div>
        <div className="pilot-grid">{families.map((family) => { const packet = researchPackets.find((candidate) => candidate.familyId === family.id); return <article className="pilot-family" key={family.id}><span className="pilot-architecture">{family.architecture.replace("-", " ")}</span><h4>{family.label}</h4><p>{family.ontologyNote}</p><small>{packet?.terms.slice(0, 2).map((term) => term.term).join(" · ") ?? family.firstResearchQuestions[0]}</small><strong>{packet?.researchStatus.replaceAll("-", " ") ?? "Research scaffold"}</strong></article>; })}</div>
      </article>
    </section>
  );
}
