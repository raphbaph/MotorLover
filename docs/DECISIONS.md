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

## 2026-07-23 — Publication workflow history is append-only

Workflow transitions create a new immutable snapshot revision and append a
typed event rather than mutating or deleting the prior state. Publishing is
only valid from owner release with an approved packet and no remaining
blockers; a return to research preserves the review events that caused it.

## 2026-07-23 — Review corrections never overwrite source values

Adversarial review findings keep their original claim value and record any
proposed correction as a separate diff with its reason, actor, and timestamp.
Reviewers can return a dossier for research or pass a clean review to owner
release; they cannot publish directly.
