# Persistence foundation

The first persistence slice keeps the domain contracts independent from a
database driver while making the PostgreSQL shape explicit.

## Storage shape

[`drizzle/0001_motorlover_persistence.sql`](../drizzle/0001_motorlover_persistence.sql)
defines the initial PostgreSQL migration:

- `motorlover_dossiers` stores the stable dossier identity.
- `motorlover_dossier_revisions` stores immutable staging snapshots.
- `motorlover_workflow_events` stores the append-only transition history.
- `motorlover_publication_versions` stores public snapshots, including
  rollback publications without deleting prior versions.
- `motorlover_dossier_fragments` provides indexed fragment records for entities,
  applications, claims, sources, conflicts, calculations, and media assets.

The complete validated dossier remains in each revision and publication
snapshot. Fragment rows are an indexed read/write seam, not a lossy replacement
for the source-linked domain contracts.

## Local adapter

[`MemoryDossierRepository`](../src/persistence/memory-repository.ts) implements
the same invariants without requiring a live database. It is used for contract
tests and local development while the PostgreSQL connection and migration
runner are added. It deep-clones snapshots, rejects skipped revisions, retains
all staging history, and models rollback as a new current publication version.

## Next database step

Add the PostgreSQL driver and Drizzle query layer behind the persistence module.
The public read model should continue to consume stable repository results
rather than raw database rows.
