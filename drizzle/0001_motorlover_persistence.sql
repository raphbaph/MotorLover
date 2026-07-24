-- MotorLover v1 persistence foundation.
-- The JSONB payloads preserve the validated domain contracts exactly while
-- the identity columns support indexed workflow and publication queries.

CREATE TABLE IF NOT EXISTS motorlover_dossiers (
  id TEXT PRIMARY KEY,
  subject_entity_id TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS motorlover_dossier_revisions (
  id TEXT PRIMARY KEY,
  dossier_id TEXT NOT NULL REFERENCES motorlover_dossiers(id),
  revision INTEGER NOT NULL CHECK (revision > 0),
  workflow_state TEXT NOT NULL CHECK (workflow_state IN (
    'research-assembly', 'adversarial-review', 'owner-release',
    'published', 'returned-for-research', 'rejected'
  )),
  snapshot JSONB NOT NULL,
  created_by TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL,
  UNIQUE (dossier_id, revision)
);

CREATE INDEX IF NOT EXISTS motorlover_dossier_revisions_dossier_idx
  ON motorlover_dossier_revisions (dossier_id, revision DESC);

CREATE TABLE IF NOT EXISTS motorlover_workflow_events (
  id TEXT PRIMARY KEY,
  dossier_id TEXT NOT NULL REFERENCES motorlover_dossiers(id),
  from_state TEXT CHECK (from_state IN (
    'research-assembly', 'adversarial-review', 'owner-release',
    'published', 'returned-for-research', 'rejected'
  )),
  to_state TEXT NOT NULL CHECK (to_state IN (
    'research-assembly', 'adversarial-review', 'owner-release',
    'published', 'returned-for-research', 'rejected'
  )),
  actor_id TEXT NOT NULL,
  actor_display_name TEXT NOT NULL,
  actor_role TEXT NOT NULL CHECK (actor_role IN ('researcher', 'reviewer', 'owner', 'system')),
  reason TEXT NOT NULL,
  occurred_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS motorlover_workflow_events_dossier_idx
  ON motorlover_workflow_events (dossier_id, occurred_at ASC);

CREATE TABLE IF NOT EXISTS motorlover_publication_versions (
  id TEXT PRIMARY KEY,
  dossier_id TEXT NOT NULL REFERENCES motorlover_dossiers(id),
  revision_id TEXT NOT NULL REFERENCES motorlover_dossier_revisions(id),
  version INTEGER NOT NULL CHECK (version > 0),
  snapshot JSONB NOT NULL,
  published_by TEXT NOT NULL,
  published_at TIMESTAMPTZ NOT NULL,
  rollback_of_version INTEGER,
  is_current BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE (dossier_id, version)
);

CREATE UNIQUE INDEX IF NOT EXISTS motorlover_publication_current_idx
  ON motorlover_publication_versions (dossier_id)
  WHERE is_current = TRUE;

CREATE TABLE IF NOT EXISTS motorlover_dossier_fragments (
  id TEXT PRIMARY KEY,
  dossier_id TEXT NOT NULL REFERENCES motorlover_dossiers(id),
  revision INTEGER NOT NULL CHECK (revision > 0),
  fragment_kind TEXT NOT NULL CHECK (fragment_kind IN (
    'entity', 'application', 'claim', 'source', 'conflict',
    'calculation', 'media-asset'
  )),
  payload JSONB NOT NULL,
  UNIQUE (dossier_id, revision, fragment_kind, id)
);

CREATE INDEX IF NOT EXISTS motorlover_dossier_fragments_lookup_idx
  ON motorlover_dossier_fragments (dossier_id, revision, fragment_kind);
