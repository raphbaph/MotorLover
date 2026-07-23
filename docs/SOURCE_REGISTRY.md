# Source registry

WP‑02 registers sources before claims are extracted. A registry record answers
four separate questions:

1. What is the source and who published it?
2. What questions and markets is it suitable for?
3. Where can a researcher reopen it?
4. What text and media reuse is permitted or still uncertain?

The registry deliberately distinguishes a discovery locator from a claim
locator. A source URL or API root is enough to register a discovery lead, but a
published claim must carry a precise page, table, section, figure, timestamp,
API path, or archive reference through `sourceCitationSchema`.

Rights are assessed at the source level and again per media asset. `unknown`
rights are not silently promoted to permission: they remain visible and can
block the affected media at release.

The seed registry in
[`src/research/sources/registry.ts`](../src/research/sources/registry.ts)
contains only the seven sources explicitly listed in the V1 B16A brief. It is
not a broad crawl and it does not claim that all registered sources are
sufficient for publication.
