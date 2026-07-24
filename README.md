# MotorLover

MotorLover is a provenance-first, enthusiast-oriented encyclopedia of
passenger-car internal-combustion engines.

The authoritative scope, architecture, research workflow, delegation model,
and first B16A dossier brief are in:

- [V1 execution plan](docs/V1_EXECUTION_PLAN.md)

## Current implementation

WP‑01 through WP‑10 are implemented, with the first WP‑11/WP‑12 workflow
foundation in place: runtime-validated TypeScript contracts, a
bounded source registry and inventory, a provisionally approved B16A ontology,
a source-linked staging dossier, a stable read model, a responsive public
reference page, an accessible VTEC teaching visual, and an append-only workflow
history for research, review, owner release, and publication. The first
persistence slice now includes a PostgreSQL migration, an injected SQL adapter,
a bounded fixture import path, and a local repository adapter for immutable
staging/publication tests. WP‑13 now has a materialized adversarial-review
artifact with qualifier correction diffs, a compression-ratio conflict, and
explicit blockers. Phase 5 now adds the public learning explorer, comparison
view, glossary, and rotary-specific path. Phase 6 adds a shared pilot-family
contract covering inline-four, inline-six, pushrod-V8, and rotary architectures;
BMW, Chevrolet, and Mazda are marked research scaffolds until their evidence
packets are complete. Phase 7 now includes a searchable `/browse` catalog,
structured metadata, sitemap/robots routes, a generated social card, and
source-refresh, correction, performance, accessibility, and backup runbooks.
This is still research-stage work; it is not a publishable B16A dossier.

```sh
npm install
npm run typecheck
npm test
```

Key artifacts:

- [Domain contracts](src/domain/index.ts)
- [B16A Phase 0 fixture](src/domain/fixtures/b16a-phase-0.ts)
- [B16A source registry](src/research/sources/registry.ts)
- [B16A source inventory](research/sources/b16a-source-inventory.md)
- [B16A ontology proposal](research/dossiers/b16a-ontology-proposal.md)
- [B16A staging dossier](src/research/dossiers/b16a-staging.ts)
- [Calculation policy](docs/CALCULATIONS.md)
- [B16A read model](src/read-model/b16a.ts)
- [B16A narrative draft](src/research/dossiers/b16a-narrative.ts)
- [VTEC visual handoff](docs/VTEC_VISUAL.md)
- [Persistence foundation](docs/PERSISTENCE.md)
- [Persistence workflow service](src/persistence/workflow-service.ts)
- [B16A adversarial review](research/reviews/b16a-adversarial-review.md)
- [B16A owner release packet](src/research/release-packets/b16a-owner-release.ts)
- [Learning explorer read model](src/read-model/learning.ts)
- [Pilot family scaffolds](src/research/pilots/families.ts)
- [Pilot research packets](src/research/pilots/research-packets.ts)
- [Browse catalog](src/read-model/catalog.ts)
- [Launch hardening runbooks](docs/SOURCE_REFRESH_RUNBOOK.md)
- [Phase 7 audit](docs/PHASE7_AUDIT.md)
- [Domain glossary](docs/DOMAIN_GLOSSARY.md)
- [Domain decisions](docs/DECISIONS.md)
