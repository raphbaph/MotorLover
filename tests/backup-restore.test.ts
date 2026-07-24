import { describe, expect, it } from "vitest";

import { createDossierBackup, restoreMemoryDossier } from "../src/persistence/backup.js";
import { MemoryDossierRepository } from "../src/persistence/memory-repository.js";
import { startAndPersistWorkflow, transitionAndPersistWorkflow } from "../src/persistence/workflow-service.js";

const actor = { id: "backup-owner", displayName: "Backup owner", role: "owner" as const };

describe("dossier backups", () => {
  it("round-trips staging, workflow history, and publication versions", async () => {
    const repository = new MemoryDossierRepository();
    const started = await startAndPersistWorkflow(repository, {
      subjectId: "dossier-backup-fixture",
      eventId: "backup-start",
      actor,
      at: "2026-07-24T00:00:00.000Z",
      reason: "Create a backup fixture.",
      dossierSnapshot: { version: 1 },
    });
    await transitionAndPersistWorkflow(repository, started.workflow, {
      to: "adversarial-review",
      eventId: "backup-review",
      actor,
      at: "2026-07-24T01:00:00.000Z",
      reason: "Review the backup fixture.",
      dossierSnapshot: { version: 2 },
    });

    const backup = await createDossierBackup(repository, "dossier-backup-fixture");
    const restored = await restoreMemoryDossier(backup);

    await expect(restored.history("dossier-backup-fixture")).resolves.toEqual(backup);
  });
});
