# MotorLover v1 execution plan

Status: approved product direction; WP‑01 through WP‑10 implemented; WP‑11 migration, async persistence port, injected PostgreSQL adapter, import path, and memory acceptance slice complete, runtime driver wiring pending; WP‑12 review contracts and correction diffs complete; WP‑13 adversarial review materialized; WP‑14 owner packet prepared but awaiting blocker resolution and owner approval; Phase 5 learning/comparison surfaces complete; Phase 6 family-neutral research packets ready for source inventory; Phase 7 launch hardening complete for the current static release, with future browser-matrix reruns required after visual changes
Last updated: 2026-07-24
First reference dossier: Honda B16A

This document is the self-contained source of truth for planning and delegated
execution. An agent should be able to receive a single work packet from this
plan without being asked to redesign the product.

## 1. Product definition

MotorLover is a beautiful, evidence-forward encyclopedia of passenger-car
internal-combustion engines. It is written for mechanically curious enthusiasts,
not mechanical engineers, while preserving enough depth for expert readers to
inspect the engineering and the evidence.

The product combines:

1. An engaging public encyclopedia.
2. A structured engine and vehicle knowledge base.
3. A provenance-aware research pipeline.
4. A three-stage release workflow.

The experience should feel like a museum exhibit backed by a factory technical
dossier—not a scraped specifications directory and not an openly editable wiki.

## 2. Fixed v1 scope

### Included

- Passenger-car engine applications from model year 1980 onward.
- Coupés, sedans, hatchbacks, wagons, convertibles, roadsters, and comparable
  road-going passenger cars.
- Road-going homologation specials.
- Engine families, material variants, revisions, and calibrations.
- Vehicle applications by market and model year.
- Engineering explanations, development history, character, known weaknesses,
  maintenance sensitivities, tuning significance, swaps, and cultural legacy
  when supported by sufficient evidence.
- Sources in any language.
- English public publishing.
- Earlier history when needed to explain the lineage of an eligible post-1980
  engine.

### Excluded from the catalog

- Trucks and pickups.
- SUVs and crossovers.
- Vans, MPVs, and commercial vehicles.
- Industrial, stationary, agricultural, marine, and aircraft engines.
- Racing-only engines that never had an eligible road-car application.
- A comprehensive catalog of pre-1980 engines or applications.
- Public contributions, user accounts, community moderation, or direct wiki
  editing in v1.
- Modification tutorials or step-by-step tuning instructions.

An eligible engine may have excluded applications. Those applications may be
mentioned briefly when necessary to explain lineage, but they are not cataloged
as normal vehicle applications.

### Initial engine corpus

1. Honda B-series, beginning with the B16A reference dossier.
2. BMW S50/S54 lineage.
3. Chevrolet LS Gen III/IV passenger-car variants only.
4. Mazda 13B road-car family.

This corpus intentionally tests inline-four, inline-six, pushrod V8, and rotary
architectures; naturally aspirated and forced-induction engines; multiple
markets; and different source ecosystems.

## 3. Audience and editorial promise

The primary reader is an enthusiast who may understand displacement, torque,
and camshafts but does not have a mechanical-engineering background.

Each dossier should offer progressive depth:

1. A visual, entertaining explanation of why the engine matters.
2. A clear description of its defining engineering.
3. Variants, specifications, applications, and lineage.
4. Deeper technical explanations, calculations, and diagrams.
5. Sources, uncertainties, conflicts, and revision history.

MotorLover aims to be accurate, but it does not claim impossible certainty.
Its stronger promise is to be forthcoming about what is verified, inferred,
disputed, approximate, or unknown.

Public evidence states:

- **Verified**: directly supported by strong, context-matched evidence.
- **Best-supported**: the preferred interpretation after comparing imperfect
  evidence.
- **Disputed**: credible, context-matched sources disagree.
- **Approximate**: only a range, conversion, or imprecise source is available.
- **Unknown**: the project does not have adequate evidence.
- **Calculated**: produced reproducibly from cited inputs rather than published
  directly by a source.

These evidence states are not workflow states. A claim can be reviewed and
approved for publication while remaining publicly labeled `Disputed`.

## 4. Product surfaces

### Public

- Home and featured stories.
- Engine-family and engine-variant dossiers.
- Vehicle application views.
- Browse and search.
- Engine comparison.
- Lineage timelines.
- Compact learning layer.
- Glossary.
- Sources and uncertainty views.

### Private in v1

- Source registry.
- Research dossier workspace.
- Claim and conflict inspection.
- Adversarial-review diff.
- Release packet and owner approval.

There is one owner and no contributor-management system. Private tools may be
local-only during early development. The model must preserve authorship,
workflow state, and revision history so that a larger editorial system can be
added later.

## 5. Core domain model

### Entity hierarchy

#### Engine family

A recognized engineering lineage spanning related engines.

Examples: Honda B-series; Mazda 13B road-car family.

#### Engine variant

A distinct engine identity created by a material engineering or calibration
change. A variant boundary is justified by one or more of:

- Official engine code.
- Displacement or rotating geometry.
- Induction system.
- Cylinder-head or valve-train design.
- Compression ratio.
- Fuel-delivery system.
- Rated power or torque.
- Emissions-market calibration.
- Important internal hardware.

A new vehicle, transmission, body style, or model year does not by itself create
a new engine variant.

#### Engine revision

A documented change within a variant that matters but does not justify a new
canonical identity. Revisions may be qualified by date, model year, market,
plant, transmission, or application.

#### Vehicle model and generation

The vehicle lineage and the applicable generation.

#### Vehicle variant

A market-, trim-, body-, or model-year-specific vehicle identity when needed to
support an application claim.

#### Application

A many-to-many relationship between an engine variant or revision and a vehicle
variant. It can contain market, date range, model years, transmission,
calibration, and application-specific output.

The same canonical engine may appear in different cars and marques. It must not
be duplicated merely because a customer manufacturer uses a different marketing
name.

#### Organization roles

Store these separately:

- Engineering lineage owner.
- Designer or co-developer.
- Manufacturer.
- Manufacturing plant.
- Brand designation and aliases.
- Licensee or customer marque.

Canonical identity follows engineering lineage; attribution preserves all
relevant roles.

#### Technology

A reusable engineering concept such as DOHC, VTEC, sequential twin
turbocharging, cross-plane crankshaft, or peripheral-port rotary induction.

#### Source

A registered publication, dataset, document, page, or media record.

#### Claim

An atomic factual assertion about an entity or relationship.

#### Media asset

A photograph, illustration, diagram, animation, audio item, or video with
explicit provenance and permitted-use metadata.

### Claim contract

At minimum, a claim needs:

```text
id
subject entity or relationship
predicate
raw value
raw unit, when applicable
normalized value and unit, when applicable
qualifiers
source id
source locator
source language
extraction actor and method
workflow state
public evidence state
review notes
created and updated timestamps
```

Common qualifiers include:

```text
market
model year or date range
engine revision
vehicle application
transmission
fuel grade
rating standard
engine speed
test condition
source publication date
```

Never discard a source’s original units. Canonical calculations use SI, but the
public display leads with the original rating. PS, mechanical horsepower, kW,
SAE net, SAE gross, DIN, and ECE must not be silently conflated.

### Derived metrics

The system may calculate:

- Specific power and torque.
- Bore-to-stroke ratio.
- Mean piston speed.
- Brake mean effective pressure.
- Power and torque density.
- Percentage changes between revisions.

Every derived value must:

1. Be visibly labeled `Calculated`.
2. Identify the formula version.
3. Link to its input claims.
4. Preserve calculation precision separately from display rounding.
5. Become stale automatically when an input claim changes.

### Conflict model

Conflicting claims coexist. A resolution does not delete contrary evidence.

A conflict review records:

- The claims being compared.
- Whether their contexts actually match.
- The preferred interpretation, if any.
- The reason for that preference.
- Whether the conflict blocks release.
- The public-facing explanation.

Common false conflicts to test first:

- PS versus mechanical horsepower.
- Gross versus net ratings.
- DIN, SAE, ECE, or unspecified standards.
- Different markets or emissions calibrations.
- Different model years.
- Family-level versus variant-level values.
- Manual versus automatic transmission ratings.
- Prototype versus production figures.
- Rounding and transcription errors.

## 6. Source and media policy

### Collection strategy

Use broad discovery and curated ingestion:

1. Agents may search the open web broadly.
2. Only registered sources enter repeatable ingestion.
3. A new domain receives a source-policy record before automation.
4. Forums, auction listings, aggregators, and social posts may generate leads;
   they do not silently become authoritative evidence.

### Source registry fields

```text
publisher
title
canonical URL or identifier
publication and retrieval dates
source language
source type
authority context
geographic and model-year coverage
access method
reuse and archival status
refresh policy
known limitations
content fingerprint, when possible
```

Source authority is contextual, not a universal numeric score. Prefer:

1. Contemporaneous homologation or certification records.
2. Factory technical documents and service manuals.
3. Manufacturer engineering and historical publications.
4. Peer-reviewed or professional engineering publications.
5. Reputable period technical journalism.
6. Specialist reference works.
7. Established general or enthusiast databases.
8. Forums, listings, and unsourced pages.

Specificity and context can outweigh nominal tier. A primary US-market source
does not settle a Japanese-market claim.

### Multilingual research

- Research sources in any language.
- Preserve the original relevant passage or table internally where permitted.
- Store an English translation separately.
- Record whether translation was performed by a person, agent, or publisher.
- Prefer home-market documentation for region-specific specifications.
- Public prose is English-first.

### Copyright and storage

- Facts may be extracted and cited; source prose must not be copied into public
  narrative without a compatible license or permission.
- Archive source documents only when permitted.
- Otherwise retain metadata, retrieval date, content fingerprint, and precise
  locator.
- Do not redistribute workshop manuals, books, paywalled papers, or manufacturer
  media merely because an agent could access them.
- Record media rights per asset, not per website.

This is a product policy, not legal advice. Unclear reuse rights are a release
blocker for the affected media, not necessarily for independently written text
supported by the source.

### Visual truth standard

- Use licensed real photography for identifiable engines and cars.
- Create original vector diagrams and animations for mechanisms.
- Verify engine-specific diagrams against technical evidence.
- Record creator, license, attribution, source, and permitted uses for every
  asset.
- Generated imagery may provide clearly illustrative atmosphere but must not
  masquerade as documentary evidence or an accurate cutaway.
- Label simplified diagrams when parts or geometry are omitted.

## 7. Three-stage research and release pipeline

### Stage 1: research assembly

One or more research agents:

1. Register and classify sources.
2. Establish the family, variant, revision, and application boundaries.
3. Extract atomic candidate claims with locators.
4. Preserve original values and units.
5. Normalize aliases, dates, markets, and units.
6. Detect apparent conflicts without prematurely resolving them.
7. Draft evidence-linked narrative sections.
8. Produce a complete staging dossier and research summary.

No stage-1 agent may publish.

### Stage 2: adversarial review

A separate agent receives the staging dossier, source registry, and acceptance
criteria. It must independently inspect important sources rather than merely
editing the first agent’s summary.

The reviewer:

1. Challenges family and variant boundaries.
2. Reopens high-impact citations.
3. Checks market, model-year, transmission, and rating-standard qualifiers.
4. Recalculates conversions and derived metrics.
5. Searches specifically for contradictory primary evidence.
6. Tests vehicle applications for mistaken trims or date ranges.
7. Reviews technical explanations for mechanical errors.
8. Reviews narrative claims for adequate evidentiary support.
9. Reviews image licensing and attribution.
10. Proposes corrections as a review diff.

The reviewer may correct the dossier, but the original value, correction,
reason, and actor remain visible in history.

No stage-2 agent may publish.

### Stage 3: owner release

The owner receives a concise release packet designed for a five-to-ten-minute
review:

- Why the engine matters.
- Coverage summary.
- Source-quality summary.
- Material adversarial corrections.
- Remaining blockers.
- Disclosed disputes.
- Known gaps.
- Media-rights summary.
- Public-page preview.
- Approve, return for research, or reject.

Only blockers prevent release. A disclosed dispute or known nonessential gap may
ship.

### Blocker policy

Typical blockers:

- Uncertain canonical engine identity.
- Incorrect family or variant boundary.
- Unsupported core architecture or specification.
- Unreliable primary vehicle applications.
- A technical explanation that may be mechanically false.
- Missing or incompatible media rights for a required asset.
- Missing provenance for a central narrative claim.

Typical publishable disputes or gaps:

- Conflicting production counts.
- Secondary changeover dates.
- Credible disagreement over a context-specific rating.
- Missing nonessential dimensions or material specifications.
- Unresolved historical interpretation clearly labeled as such.

## 8. Reference technical architecture

Keep v1 a modular monolith. Do not create independent services or introduce a
graph database without demonstrated need.

Recommended baseline:

- TypeScript.
- Next.js App Router for public and private product surfaces.
- PostgreSQL for entities, relationships, claims, workflow, and revisions.
- Drizzle ORM and checked-in migrations.
- Schema validation at all ingestion boundaries.
- Object-storage abstraction for permitted documents and media; local storage
  during early development and an S3-compatible provider in production.
- PostgreSQL full-text and trigram search initially.
- Background jobs implemented behind a small queue abstraction.
- Vitest for domain and ingestion tests.
- Playwright for critical public and release workflows.

Suggested repository shape:

```text
docs/
src/
  app/
    (public)/
    review/
    api/
  components/
  domain/
  db/
  research/
    extractors/
    importers/
    review/
  lib/
research/
  sources/
  dossiers/
  release-packets/
public/
tests/
```

Rules:

- Domain types and validation do not depend on React.
- Public pages consume a stable read model rather than raw database tables.
- Ingestion writes to staging workflow states.
- Publication is a versioned transition, not an in-place flag with no history.
- Source adapters are isolated by domain or dataset.
- The narrative and structured claims remain separate but linked.
- A changed claim can mark dependent calculated values and prose as stale.
- No dedicated search service, CMS, message broker, or graph database in the
  first vertical slice.

Exact dependency versions must be verified against official documentation when
implementation begins.

## 9. B16A reference dossier brief

### Purpose

The B16A is not just the first article. It is the reference fixture that proves
the ontology, provenance model, research workflow, visual system, and public
page.

The work begins with the B16A lineage inside the Honda B-series. It must not
quietly turn into a complete B-series catalog before the vertical slice works.

### Seed sources

These are starting points, not a complete source list:

- Honda, “B16A: Honda’s Innovative Engine with VTEC World-First Variable Valve
  Timing and Lift Technology”:
  https://global.honda/en/tech/engine/car/B16A_integra_vtec/
- Original Japanese version:
  https://global.honda/jp/tech/engine/car/B16A_integra_vtec/
- Honda, “The VTEC Engine / 1989”:
  https://global.honda/en/heritage/episodes/1989vtecengine.html
- Honda, “60 Years of Evolving the Automobile Engine”:
  https://global.honda/en/about/history-digest/75years-history/chapter3/section2_8/
- EPA compliance and historical test-car data for applicable US vehicles:
  https://www.epa.gov/compliance-and-fuel-economy-data
- NHTSA vPIC for applicable US vehicle and manufacturer records:
  https://vpic.nhtsa.dot.gov/api/
- Wikimedia Commons API and per-file license metadata for candidate imagery:
  https://commons.wikimedia.org/wiki/Commons:API

Research agents must add contemporaneous brochures, technical publications,
manuals, homologation records, and market-specific sources where legally and
practically available.

### Required dossier sections

1. **Hero and identity**
   - Correct canonical name.
   - Production context.
   - Defining image with complete rights metadata.
   - A concise statement of why it matters.

2. **At a glance**
   - Architecture.
   - Displacement.
   - Bore and stroke.
   - Aspiration.
   - Valve train.
   - Fuel system.
   - Original rated output and torque with context.

3. **Why it matters**
   - The problem Honda was solving.
   - High-rpm naturally aspirated philosophy.
   - The engine’s place in passenger-car history.

4. **How VTEC works**
   - Enthusiast-first explanation.
   - Verified original mechanism diagram or animation.
   - Low- and high-rpm states.
   - Explicit simplifications.

5. **Architecture**
   - Block and head.
   - Bore/stroke strategy.
   - Combustion chamber and valves.
   - Intake, exhaust, lubrication, and cooling details when supported.
   - Relevant materials and manufacturing details.

6. **Variant and revision map**
   - Establish which labels are variants, revisions, market codes, or aliases.
   - Do not assume internet lists are ontologically correct.
   - Record disputed identities explicitly.

7. **Passenger-car applications**
   - Vehicle, generation, trim, market, model years, transmission, and
     application-specific rating where supported.
   - Exclude ineligible body categories.

8. **Driving character**
   - Evidence-linked explanation of power delivery, rev behavior, sound, and
     intended experience.
   - Clearly distinguish engineering inference from period or community
     description.

9. **Known weaknesses and maintenance sensitivities**
   - Mechanism, affected scope, evidence, factory changes or remedies, and
     uncertainty.
   - No unqualified forum folklore.

10. **Tuning and cultural legacy**
    - Why enthusiasts adopted it.
    - Important tuning or swap patterns at a historical level.
    - No modification tutorial.

11. **Calculated insights**
    - At least bore/stroke ratio, specific output, mean piston speed at rated
      power, and BMEP when inputs permit.
    - Formulas and input claims visible.

12. **Sources and unknowns**
    - Claim-linked citations.
    - Disputes and gaps.
    - Source and media attribution.

### B16A definition of done

- Family, variant, revision, and application boundaries are explicitly stated.
- All core specification values have source locators and context qualifiers.
- Original units remain visible.
- Every application has at least one adequate supporting source.
- Derived metrics are reproducible and labeled.
- The VTEC explanation has passed adversarial mechanical review.
- Required media has compatible rights and complete attribution.
- No release blockers remain.
- Disputes and gaps are public-ready.
- The public page works without requiring the private research interface.
- The owner can understand the release packet in under ten minutes.

## 10. Execution phases and gates

### Phase 0: contracts

Deliver:

- Domain glossary.
- Typed entity and claim contracts.
- Public evidence states and workflow states.
- Source registry contract.
- Conflict and release-packet contracts.
- A small hand-authored B16A fixture demonstrating difficult cases.

Gate:

- The fixture can represent multiple ratings, markets, applications, a
  conflict, original units, and a calculated value without losing provenance.

### Phase 1: B16A research package

Deliver:

- Registered source inventory.
- Proposed ontology for B16A inside the B-series.
- Candidate claims and applications.
- Conflicts and gaps.
- Narrative outline.
- Media shortlist with rights status.

Gate:

- A reviewer can reopen every core claim from its locator.
- The package contains no untraceable copied specifications.

### Phase 2: read model and visual reference

Deliver:

- Stable public dossier read model.
- Static or fixture-backed B16A page.
- Visual system for typography, color, spacing, tables, diagrams, evidence
  labels, and source drawers.
- Responsive desktop and mobile layouts.

Gate:

- The page is compelling before a live database exists.
- It communicates uncertainty without overwhelming the main narrative.

### Phase 3: persistence and workflow

Deliver:

- PostgreSQL schema and migrations.
- Staging and publication versions.
- Research import path.
- Conflict records.
- Adversarial-review diff.
- Owner release packet and approval transition.

Gate:

- The B16A fixture can move through all three stages without manual database
  edits or loss of history.

### Phase 4: verified B16A vertical slice

Deliver:

- Complete stage-1 dossier.
- Independent adversarial review.
- Corrected dossier and review diff.
- Owner-ready release packet.
- Public preview.

Gate:

- Zero blockers.
- Owner approval.

### Phase 5: learning and comparison

Deliver:

- Interactive four-stroke cycle.
- Selectable engine anatomy.
- Core glossary and concept pages.
- Comparison view using original ratings and transparent derived metrics.
- Rotary-specific learning path that does not force piston terminology onto the
  13B.

Gate:

- A non-engineer can understand the defining B16A concepts without leaving the
  site.

Implementation note (2026-07-24): the public dossier now includes the
interactive four-stroke cycle, selectable B16A anatomy, glossary, transparent
1989/1991 comparison, and a rotary-specific learning path. The gate is covered
by the public surface and contract tests; editorial review remains part of
launch hardening.

### Phase 6: remaining pilot families

Run the validated research and release workflow for:

- BMW S50/S54.
- Chevrolet LS Gen III/IV passenger-car subset.
- Mazda 13B road-car family.

Gate:

- The ontology survives all four architectures without family-specific hacks in
  shared domain code.

Implementation note (2026-07-24): shared pilot-family contracts and read-model
scaffolds now represent Honda B-series, BMW S50/S54, Chevrolet LS Gen III/IV,
and Mazda 13B across inline-four, inline-six, pushrod-V8, and rotary
architectures. Each non-Honda family now has a bounded research packet with
ontology checks, architecture vocabulary, and evidence checklists. Only the
Honda B-series is an active reference; the other three remain explicitly
marked research scaffolds until source inventories and dossiers run through
the full workflow.

### Phase 7: launch hardening

Deliver:

- Browse and search.
- Accessibility review.
- Responsive and cross-browser review.
- Performance budgets.
- Metadata, structured data, social cards, sitemap, and robots policy.
- Source-refresh and correction runbooks.
- Backups and restore test.

Implementation note (2026-07-24): the public release now includes `/browse`
search and filters, skip links and explicit focus states, responsive catalog
cards, metadata, JSON-LD, an Open Graph image route, sitemap, robots policy,
performance/accessibility guidance, source-refresh and correction runbooks,
and a deterministic backup/restore test. The static audit has no critical or
high-severity findings; the documented browser matrix is the repeatable check
for future visual changes.

Gate:

- Critical user paths and publication history are tested.
- Every public asset and central claim has inspectable provenance.

## 11. Delegation model

### Keep frontier-level ownership for

- Changes to family, variant, revision, application, or claim semantics.
- Conflict and publication policy.
- Cross-cutting architecture changes.
- Final visual direction and information hierarchy.
- Deciding that an unresolved issue is or is not a blocker.
- Final synthesis after adversarial review.

### Safe to delegate to Terra/Luna at extra-high

- Source discovery within a bounded family or market.
- Source registry population.
- Claim extraction into an already defined contract.
- Application research for a bounded model and market.
- Unit-conversion and derived-metric implementation with tests.
- Database migrations from an approved schema.
- Source-adapter implementation against an approved interface.
- Individual UI components from an approved design and read model.
- Test fixtures, validation tests, accessibility checks, and responsive fixes.
- Adversarial review using the supplied checklist.
- Narrative drafting from an approved evidence packet.

### Do not delegate as an unbounded request

- “Research the entire Honda B-series.”
- “Build the encyclopedia backend.”
- “Design the whole website.”
- “Resolve all conflicting engine data.”
- “Scrape every useful engine site.”

Break these into the packets below.

## 12. Work packets

Each packet should run in its own branch or isolated worktree when multiple
agents work concurrently. Do not assign two packets that edit the same files in
parallel unless one is explicitly review-only.

### Packet dependency map

```text
WP-01 Domain contracts
  ├─ WP-02 Source registry ─ WP-03 Source inventory ─ WP-04 Ontology ─ WP-05 Claims
  │                                                                  └─ WP-08 Narrative
  ├─ WP-06 Calculations
  ├─ WP-07 Read model ──────────────────────────────────────────────── WP-09 Page
  └─ WP-11 Persistence ─ WP-12 Review workflow

WP-03 + approved mechanism explanation ────────────────────────────── WP-10 VTEC visual

WP-05 + WP-06 + WP-08 + WP-10 research/rights review ──────────────── WP-13 Adversarial review

WP-09 + WP-12 + corrected WP-13 dossier ───────────────────────────── WP-14 Release packet
```

After WP-01 is approved, the source-registry, calculations, read-model, and
persistence lanes may proceed concurrently because they own separate
artifacts. WP-04 is a deliberate semantic gate: no broad B16A claim extraction
begins until its ontology proposal is approved.

### WP-01 — Domain contracts

Owner: frontier recommended  
Prerequisites: none

Objective:

Define executable types and validation contracts for entities, claims,
qualifiers, sources, conflicts, workflow states, public evidence states,
calculations, and release packets.

Deliverables:

- Domain types.
- Runtime validation.
- Hand-authored B16A edge-case fixture.
- Contract tests.
- Short decision log for ambiguities.

Acceptance:

- Satisfies the Phase 0 gate.
- Does not include database or UI implementation.

### WP-02 — Source registry design

Owner: Terra/Luna extra-high  
Prerequisites: approved source contract from WP-01

Objective:

Implement and document the source registry format and seed it only with the
approved B16A starting sources.

Deliverables:

- Validated source records.
- Authority-context and rights-status fields.
- Tests for missing locators and ambiguous rights.

Non-goals:

- Bulk web crawling.
- Claim extraction.
- Downloading or committing copyrighted manuals.

### WP-03 — B16A source inventory

Owner: Terra/Luna extra-high  
Prerequisites: WP-02

Objective:

Find and classify primary and strong secondary sources needed for the required
B16A dossier sections.

Deliverables:

- Source inventory by question and market.
- Coverage matrix.
- Missing-source list.
- Media candidates with per-file rights status.

Acceptance:

- Each source is registered.
- Every source has a reason for inclusion and known limitation.
- Search results alone are not treated as evidence.

### WP-04 — B16A ontology proposal

Owner: Terra/Luna extra-high; frontier approves  
Prerequisites: WP-01 and WP-03

Objective:

Propose B-series family, B16A variant, revision, alias, and application
boundaries without extracting the full dossier.

Deliverables:

- Entity map.
- Alias map.
- Boundary rationale.
- Ambiguities requiring decision.

Acceptance:

- Does not create a variant merely for a vehicle application.
- Separates marketing aliases and organization roles.
- Frontier approval before dependent packets proceed.

### WP-05 — B16A claims and applications

Owner: Terra/Luna extra-high  
Prerequisites: approved WP-04

Objective:

Extract the structured B16A claims, revisions, and eligible passenger-car
applications into staging.

Deliverables:

- Valid claims with exact locators.
- Application records with qualifiers.
- Conflict candidates.
- Explicit unknowns.
- Extraction summary.

Acceptance:

- Original ratings and units preserved.
- No unsupported aggregation of market-specific values.
- Every core claim can be reopened from its source.

### WP-06 — Calculations library

Owner: Terra/Luna extra-high  
Prerequisites: WP-01

Objective:

Implement versioned, pure calculation functions for the approved derived
metrics.

Deliverables:

- Formula implementations.
- Unit and rounding policy.
- Boundary and reference tests.
- Dependency metadata linking outputs to input claim IDs.

Acceptance:

- No calculation consumes a context-ambiguous input.
- Display rounding never mutates stored calculation precision.

### WP-07 — Dossier read model

Owner: frontier specifies; Terra/Luna implements  
Prerequisites: WP-01 and B16A fixture

Objective:

Create a stable, presentation-ready read model that combines approved narrative,
claims, applications, conflicts, calculations, sources, and media.

Acceptance:

- UI code does not interpret raw claim semantics.
- Evidence labels and original units survive transformation.
- Missing data is represented intentionally.

### WP-08 — B16A narrative draft

Owner: Terra/Luna extra-high  
Prerequisites: WP-05

Objective:

Draft the required dossier narrative from the evidence packet.

Deliverables:

- Sectioned English narrative.
- Paragraph-to-claim links.
- Explicit statements of inference.
- Glossary candidates.

Acceptance:

- No paragraph depends on an unregistered source.
- No copied source prose.
- Tone is enthusiast-first, technically precise, and not a tuning tutorial.

### WP-09 — Visual reference page

Owner: frontier establishes direction; Terra/Luna implements bounded components  
Prerequisites: WP-07 and approved narrative outline

Objective:

Create the fixture-backed responsive B16A public dossier and core visual system.

Deliverables:

- Page and reusable components.
- Evidence/source interactions.
- Variant and application views.
- Responsive states.
- Accessibility and visual-regression coverage.

Non-goals:

- Database integration.
- General-purpose CMS.
- All site pages.

### WP-10 — VTEC explanatory visual

Owner: frontier art/teaching direction; Terra/Luna implementation possible  
Prerequisites: WP-03 and approved mechanism explanation

Objective:

Create an original, verified explanation of low- and high-rpm VTEC operation.

Acceptance:

- Mechanically reviewed.
- Simplifications labeled.
- Keyboard and reduced-motion behavior provided.
- No unlicensed manufacturer diagram is traced or redistributed.

### WP-11 — Persistence and versioned publishing

Owner: Terra/Luna extra-high  
Prerequisites: WP-01 and approved architecture

Objective:

Implement PostgreSQL persistence, staging workflow, immutable publication
versions, and migrations.

Acceptance:

- Complete round-trip of the fixture.
- Publication does not erase staging history.
- Rollback restores a prior public version.

### WP-12 — Adversarial review workflow

Owner: Terra/Luna extra-high  
Prerequisites: WP-05, WP-06, and WP-11

Objective:

Implement review findings, correction diffs, blocker classification, and the
owner release packet.

Acceptance:

- Original and corrected values remain inspectable.
- Reviewer cannot publish.
- Owner summary fits the required review format.

### WP-13 — Independent B16A adversarial review

Owner: a separate extra-high agent with no authorship role  
Prerequisites: WP-05, WP-06, WP-08, and the technical and rights-review inputs
from WP-10. The review may be recorded manually before WP-12 is implemented.

Objective:

Execute the Stage 2 checklist independently.

Deliverables:

- Findings by severity.
- Reopened-source log.
- Contradictory-evidence search log.
- Proposed corrections.
- Remaining disputes, gaps, and blockers.

Acceptance:

- Important claims are checked against sources, not just the research summary.
- Mechanical explanation, calculations, applications, and media rights are all
  included.

### WP-14 — Owner release packet and preview

Owner: frontier synthesis  
Prerequisites: WP-09 public preview, WP-12 workflow, and WP-13 corrections
applied

Objective:

Produce the final B16A packet and public preview for owner approval.

Acceptance:

- Zero unacknowledged blockers.
- Every remaining dispute or gap has a public-safe explanation.
- Review can be completed in under ten minutes.

## 13. Standard agent handoff prompt

Use this template when delegating a packet:

```text
You are executing MotorLover work packet <ID and title>.

Read docs/V1_EXECUTION_PLAN.md completely. Treat its fixed scope, terminology,
source policy, and acceptance criteria as binding. Do not redesign the product
or expand beyond this packet.

Objective:
<copy packet objective>

Prerequisites available:
<list exact artifacts/commits/files>

Owned files or artifact paths:
<list>

Required deliverables:
<copy and clarify>

Acceptance tests:
<copy and clarify>

Non-goals:
<copy and add boundaries>

Rules:
- Never invent a source, quote, locator, application, or specification.
- Preserve original values and units.
- Record unknowns and conflicts instead of guessing.
- Do not publish or change release state.
- Do not copy copyrighted source prose into public content.
- Do not change domain semantics. Raise a decision request if the approved
  contract cannot represent the evidence.
- Keep unrelated workspace changes intact.
- Finish with changed artifacts, verification performed, unresolved issues,
  and the exact acceptance criteria met or missed.
```

For adversarial review, add:

```text
You are independent of the research author. Reopen central sources yourself.
Your job is to find plausible mistakes, missing context, and contradictory
evidence—not to polish the original summary.
```

If a packet exposes a domain decision that it is not authorized to make, return
this compact decision request instead of inventing a local workaround:

```text
Decision needed:
Evidence that exposed the issue:
Why the current contract is insufficient:
Option A:
Option B:
Recommended option and reason:
Artifacts and later packets affected:
Can useful work continue while this is unresolved?:
```

## 14. Quality checks required before each release

### Data

- No orphan claims, sources, variants, or applications.
- Core claims have locators.
- Context qualifiers are sufficient.
- Original units are preserved.
- Calculated values link to inputs and formula versions.
- Conflicts retain all compared evidence.

### Editorial

- “Why it matters” is clear to an enthusiast.
- Technical explanations are accurate at their declared level of simplification.
- Narrative assertions link to adequate claims.
- Inference and community experience are labeled.
- Unknowns are not filled with plausible prose.

### Media

- Rights and attribution recorded per asset.
- Documentary and illustrative visuals are distinguishable.
- Diagrams have passed technical review.
- Alt text is informative.

### Product

- Main dossier works on mobile and desktop.
- Keyboard navigation and reduced motion are supported.
- Evidence detail is available without overwhelming the core story.
- Search engines can access approved public content but not staging.
- Publication history is recoverable.

## 15. Explicitly deferred decisions

Do not block the B16A vertical slice on:

- Public accounts or submissions.
- Contributor reputation.
- A dedicated search service.
- A graph database.
- Automated high-volume crawling.
- Automated publishing.
- Native mobile applications.
- Localization of the public interface.
- Commercial model or advertising.
- Complete branding and final project name.
- Coverage beyond the four pilot families.

Revisit these only after the B16A release workflow has been proven.

## 16. Immediate next action

Resolve the Phase 4 review blockers, wire the PostgreSQL adapter to a runtime
driver, and run the B16A owner approval transition. In parallel, begin bounded
source inventories for the three Phase 6 research scaffolds using the shared
pilot-family contract.
