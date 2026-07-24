# Backup and restore runbook

The persistence port exposes a complete dossier history: staging revisions,
workflow events, and publication versions.

## Backup

1. Call `createDossierBackup(repository, dossierId)` from a scheduled job.
2. Serialize the returned snapshot as immutable JSON with a timestamp and
   checksum outside the application database.
3. Retain backups according to the deployment retention policy; do not delete
   the latest known-good public version.

## Restore test

1. Load a snapshot into an isolated restore target.
2. Restore staging revisions in revision order and publications in version
   order.
3. Compare the restored snapshot to the backup, including actor identity,
   workflow state, snapshots, rollback metadata, and current-version flags.
4. Record the restore result before using the target for publication.

The repository adapter test suite exercises this round trip against the memory
adapter. The same ordering is the contract for a production SQL restore job.
