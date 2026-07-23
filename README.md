# MotorLover

MotorLover is a provenance-first, enthusiast-oriented encyclopedia of
passenger-car internal-combustion engines.

The authoritative scope, architecture, research workflow, delegation model,
and first B16A dossier brief are in:

- [V1 execution plan](docs/V1_EXECUTION_PLAN.md)

## Current implementation

WP‑01 through WP‑09 are implemented: runtime-validated TypeScript contracts, a
bounded source registry and inventory, a provisionally approved B16A ontology,
a source-linked staging dossier, a stable read model, and a responsive public
reference page. This is still research-stage work; it is not a publishable
B16A dossier.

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
- [Domain glossary](docs/DOMAIN_GLOSSARY.md)
- [Domain decisions](docs/DECISIONS.md)
