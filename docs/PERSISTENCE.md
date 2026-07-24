# Persistence foundation

The first persistence slice keeps the domain contracts independent from a
database driver while making the PostgreSQL shape explicit.

## Storage shape

[`drizzle/0001_motorlover_persistence.sql`](../drizzle/0001_motorlover_persistence.sql)
defines the initial PostgreSQL migration:

- `motorlover_dossiers` stores the stable dossier identity.
- `motorlover_dossier_revisions` stores immutable staging snapshots.
- `motorlover_workflow_events` stores the append-only transition history,
  including actor display name and role so workflow contracts round-trip
  without lossy reconstruction.
- `motorlover_publication_versions` stores public snapshots, including
  rollback publications without deleting prior versions.
- `motorlover_dossier_fragments` provides indexed fragment records for entities,
  applications, claims, sources, conflicts, calculations, and media assets.

The complete validated dossier remains in each revision and publication
snapshot. Fragment rows are an indexed read/write seam, not a lossy replacement
for the source-linked domain contracts.

## Local adapter

[`DossierRepository`](../src/persistence/contracts.ts) is the async persistence
port shared by adapters. [`MemoryDossierRepository`](../src/persistence/memory-repository.ts)
implements the same invariants without requiring a live database. It is used
for contract tests and local development while the PostgreSQL connection and
migration runner are added. It deep-clones snapshots, rejects skipped
revisions, retains all staging history, and models rollback as a new current
publication version.

[`importStagingRevision`](../src/persistence/importer.ts) is the bounded import
path used by database-backed adapters. It provisions the dossier identity and
persists exactly one caller-supplied workflow event plus immutable snapshot;
it does not synthesize transitions or flatten source-linked data.

[`startAndPersistWorkflow`](../src/persistence/workflow-service.ts) and
`transitionAndPersistWorkflow` connect the domain transition contract to the
repository port. The fixture can therefore be persisted through every workflow
state and published without hand-editing database rows.

## PostgreSQL adapter

[`PostgresDossierRepository`](../src/persistence/postgres-repository.ts)
implements the same port against an injected transaction-capable SQL client.
The adapter owns dossier provisioning, revision sequencing, event persistence,
publication versioning, and rollback-as-a-new-version. A concrete `pg` or
Drizzle client can be supplied by the application runtime without changing the
domain or import contracts.

## Next database step

Wire the adapter to the deployment's PostgreSQL driver and run the migration in
an environment with a real connection. The public read model should continue
to consume stable repository results rather than raw database rows.
