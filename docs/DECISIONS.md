# Domain decisions

## 2026-07-23 — Applications are relationships, not engine variants

An application connects an engine variant (and optionally a revision) to a
vehicle variant. This prevents a new canonical engine identity being created
solely because a model year, body, vehicle, or transmission changes.

## 2026-07-23 — Claim provenance is a union

Source-derived claims require a registered source and at least one locator.
Calculated claims instead require a calculation record and its input claim IDs.
This keeps derived values reproducible without inventing a source citation.

## 2026-07-23 — Evidence and workflow are independent axes

An owner may approve a claim that remains publicly labeled `Disputed` or
`Approximate`; a claim may not be published simply because it reached owner
review. The contracts preserve these as separate fields.

## 2026-07-23 — The B16A record is a Phase 0 fixture, not research output

The fixture intentionally contains provisional locators and explicit review
notes so it can exercise edge cases without being mistaken for a publishable
dossier. WP-03 through WP-05 must replace them with reopened, exact evidence.
