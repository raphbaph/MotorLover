import { persistenceEventSchema, type DossierRepository, type PersistenceSnapshot } from "./contracts";
import { MemoryDossierRepository } from "./memory-repository";

export async function createDossierBackup(repository: DossierRepository, dossierId: string): Promise<PersistenceSnapshot> {
  return repository.history(dossierId);
}

/** Restore a portable dossier snapshot into the deterministic memory adapter.
 * Production restore jobs can use the same ordering against a SQL adapter.
 */
export async function restoreMemoryDossier(backup: PersistenceSnapshot): Promise<MemoryDossierRepository> {
  const repository = new MemoryDossierRepository();
  const revisions = [...backup.staging].sort((left, right) => left.revision - right.revision);
  const events = [...backup.events].sort((left, right) => left.at.localeCompare(right.at));

  for (const [index, revision] of revisions.entries()) {
    const event = events[index];
    if (!event) throw new Error(`Backup is missing a workflow event for revision ${revision.revision}.`);
    await repository.saveStagingRevision({
      ...revision,
      event: persistenceEventSchema.parse(event),
    });
  }

  const publications = [...backup.publications].sort((left, right) => left.version - right.version);
  for (const publication of publications) {
    await repository.publish({
      id: publication.id,
      dossierId: publication.dossierId,
      revisionId: publication.revisionId,
      snapshot: publication.snapshot,
      publishedBy: publication.publishedBy,
      publishedAt: publication.publishedAt,
      ...(publication.rollbackOfVersion === undefined ? {} : { rollbackOfVersion: publication.rollbackOfVersion }),
    });
  }

  return repository;
}
