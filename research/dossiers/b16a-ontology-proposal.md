# B16A ontology proposal (WP‑04)

Status: provisionally approved for bounded B16A research

This proposal is the semantic gate for claims and applications. It does not
publish specifications and it does not treat internet engine lists as an
ontology.

## Entity map

```text
Honda Motor Co., Ltd. (organization)
└── Honda B-series (engine family)
    ├── Honda B16A (engine variant, official code)
    │   ├── Japanese-market launch revision (1989 Integra context)
    │   └── Japanese-market later revision (1991 Civic context)
    └── Honda B16A3 (engine variant, official code and US calibration)
        └── US-market application revision(s), pending source review

Honda Integra (vehicle model)
└── DA generation (vehicle generation)
    └── 1989 Japanese XSi (vehicle variant)

Honda Civic del Sol (vehicle model)
└── EG generation (vehicle generation)
    └── 1994 US VTEC (vehicle variant)

Application = engine variant + optional engine revision + vehicle variant
```

The same engine identity remains one engine variant when it appears in another
eligible passenger car. A new application does not create a duplicate engine.

## Boundary rationale

### Honda B-series — family

The family contains related Honda passenger-car engine identities. Earlier
history may be referenced when it explains the lineage, but the public catalog
starts with eligible post-1980 passenger-car applications.

### Honda B16A — variant

`B16A` is retained as the canonical identity because it is an official engine
code. Integra, Civic, and CR-X/del Sol applications remain relationships. A
market or model year alone does not create a new variant.

### Honda B16A3 — variant

`B16A3` is not an alias of `B16A`. It has its own official code and represents a
market calibration/application boundary that must remain inspectable. The
inventory currently treats its US application as a candidate pending reopened
vehicle-level evidence.

### B16A revisions

The 1989 Japanese Integra launch context and the later 1991 Japanese Civic
context are modeled as revisions under `B16A` until source review demonstrates
that an official code or material internal change requires a separate variant.
Their rated outputs remain separate, qualified claims. They must not be
averaged or presented as one universal B16A rating.

## Alias map

| Label encountered | Canonical treatment | Reason |
| --- | --- | --- |
| `B16A` | Engine-variant identity | Official engine code |
| `B16A (Japan)` / `JDM B16A` | Scoped alias for `B16A` | Market shorthand, not a second engine |
| `B16A3` | Separate engine-variant identity | Official code and market calibration boundary |
| `1.6 VTEC` / `DOHC VTEC 1.6` | Descriptive search aliases only | Marketing/description labels are not canonical engine codes |
| Integra XSi / Civic SiR / Civic del Sol VTEC | Vehicle trim/application labels | Vehicle identity must not become engine identity |
| B16A2 / B16B | Out of this bounded B16A proposal; candidate sibling variants | Official codes require separate review, not aliasing |

## Application boundary

Cataloged applications must be eligible road-going passenger cars and carry
market, model-year, vehicle variant, transmission, and application-specific
output qualifiers when known. A racing-only use, commercial body, or excluded
vehicle category is not a normal application.

The current fixture contains two structural applications to exercise the
relationship model. The US del Sol record is not release-ready until a primary
or government vehicle-level source is reopened.

## Decisions needed during research

| Question | Evidence that will decide it | Current state |
| --- | --- | --- |
| Does each Japanese B16A power change remain a revision? | Official code, rotating geometry, head/valvetrain, compression, calibration, and internal-hardware evidence | Open; keep revision-qualified until reviewed |
| Are 1992 CR-X del Sol and Civic applications the same B16A revision? | Home-market application records and model-year-specific technical sources | Open |
| What is the exact B16A3 changeover and US scope? | Period brochure/spec sheet, EPA record, NHTSA identity record, and service documentation | Open |
| Are B16A2/B16B in the same public family dossier? | Official family lineage and a separate variant boundary review | Deferred; do not fold into B16A claims |
| Which displayed ratings are comparable? | Rating standard, market, fuel/test condition, and engine-speed qualifiers | Open; never silently convert PS to hp |

## Proposed approval

WP‑04 is approved for WP‑05 bounded claims extraction with these constraints:

- Do not create variants for body style, trim, transmission, or model year alone.
- Do not merge official engine codes as aliases.
- Do not publish any fixture claim without replacing its provisional locator.
- Treat every open question above as an explicit uncertainty, not a guessed
  boundary.
