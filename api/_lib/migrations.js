// Database migrations, applied in order by api/_lib/schema.js. Kept as JS (not
// .sql files read at runtime) so the serverless bundle always contains them.
// Never edit an applied migration: add a new entry instead.
module.exports = [
  {
    version: '001_init.sql',
    sql: `
-- TIU LMS production schema (Neon Postgres). Applied by tools/db/migrate.js.
-- Test keys live only in the assessments table (never in the public repo).

CREATE TABLE IF NOT EXISTS assessments (
  module_id      text PRIMARY KEY,
  dialect        text NOT NULL DEFAULT 'logic',
  settings       jsonb NOT NULL DEFAULT '{}'::jsonb,
  items          jsonb NOT NULL,
  control_codes  jsonb NOT NULL DEFAULT '[]'::jsonb,
  source_sha256  text,
  imported_at    timestamptz NOT NULL DEFAULT now()
);

-- teacher-controlled exam window, overriding the imported settings
CREATE TABLE IF NOT EXISTS exam_settings (
  module_id        text PRIMARY KEY,
  is_open          boolean NOT NULL DEFAULT false,
  access_code      text,
  attempts         integer,
  time_limit_min   integer,
  pass_percent     integer,
  updated_at       timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS videos (
  module_id   text NOT NULL,
  video_id    text NOT NULL,
  url         text NOT NULL,
  kind        text NOT NULL DEFAULT 'file',
  blob_path   text,
  title       text,
  size_bytes  bigint,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (module_id, video_id)
);

CREATE TABLE IF NOT EXISTS attempts (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id      text NOT NULL,
  student_key    text NOT NULL,
  student_name   text NOT NULL,
  student_group  text NOT NULL,
  student_id     text,
  attempt_no     integer NOT NULL,
  token_hash     text NOT NULL,
  seed           integer NOT NULL,
  item_order     jsonb NOT NULL,
  answers        jsonb NOT NULL DEFAULT '{}'::jsonb,
  started_at     timestamptz NOT NULL DEFAULT now(),
  deadline_at    timestamptz,
  finished_at    timestamptz,
  finish_reason  text,
  score          numeric,
  total          numeric,
  percent        integer,
  passed         boolean,
  graded         jsonb,
  proctor_report jsonb,
  risk_level     text,
  client_ip      text,
  user_agent     text,
  UNIQUE (module_id, student_key, attempt_no)
);
CREATE INDEX IF NOT EXISTS attempts_module_idx ON attempts (module_id, started_at DESC);
CREATE INDEX IF NOT EXISTS attempts_token_idx ON attempts (token_hash);
`,
  },
  {
    // TECH-03: every import is kept as an immutable version and each attempt is bound
    // to the version it started with, so a re-import never changes a running test.
    // Backfill: the current tests become version rows and the running attempts are
    // bound to them (finished attempts keep NULL: they are already graded).
    // Every statement is idempotent (see api/_lib/schema.js).
    version: '002_assessment_versions.sql',
    sql: `
CREATE TABLE IF NOT EXISTS assessment_versions (
  id             bigserial PRIMARY KEY,
  module_id      text NOT NULL,
  dialect        text NOT NULL DEFAULT 'logic',
  settings       jsonb NOT NULL DEFAULT '{}'::jsonb,
  items          jsonb NOT NULL,
  source_sha256  text,
  imported_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS assessment_versions_module_idx ON assessment_versions (module_id, id DESC);
ALTER TABLE assessments ADD COLUMN IF NOT EXISTS version_id bigint;
ALTER TABLE attempts ADD COLUMN IF NOT EXISTS version_id bigint;
WITH ins AS (
  INSERT INTO assessment_versions (module_id, dialect, settings, items, source_sha256, imported_at)
  SELECT module_id, dialect, settings, items, source_sha256, imported_at FROM assessments WHERE version_id IS NULL
  RETURNING id, module_id
)
UPDATE assessments a SET version_id = ins.id FROM ins WHERE a.module_id = ins.module_id;
UPDATE attempts t SET version_id = a.version_id FROM assessments a
 WHERE t.module_id = a.module_id AND t.version_id IS NULL AND t.finished_at IS NULL;
CREATE INDEX IF NOT EXISTS attempts_open_idx ON attempts (module_id, deadline_at) WHERE finished_at IS NULL;
`,
  },
  {
    // Student accounts (registration with a university e-mail, confirmation link, login),
    // server-side progress, and the link between exam attempts and accounts.
    // auth_provider/external_id keep room for a university SSO later (see docs/STUDENT_ACCOUNTS.md).
    version: '003_student_accounts.sql',
    sql: `
CREATE TABLE IF NOT EXISTS students (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email             text NOT NULL,
  password_hash     text,
  full_name         text NOT NULL,
  group_name        text NOT NULL,
  student_id        text NOT NULL,
  status            text NOT NULL DEFAULT 'pending',
  auth_provider     text NOT NULL DEFAULT 'local',
  external_id       text,
  email_verified_at timestamptz,
  verify_sent_at    timestamptz,
  failed_logins     integer NOT NULL DEFAULT 0,
  locked_until      timestamptz,
  created_at        timestamptz NOT NULL DEFAULT now(),
  last_login_at     timestamptz
);
CREATE UNIQUE INDEX IF NOT EXISTS students_email_uq ON students (lower(email));
CREATE UNIQUE INDEX IF NOT EXISTS students_sid_active_uq ON students (lower(student_id)) WHERE status = 'active';
CREATE UNIQUE INDEX IF NOT EXISTS students_external_uq ON students (auth_provider, external_id) WHERE external_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS student_tokens (
  token_hash  text PRIMARY KEY,
  student     uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  kind        text NOT NULL,
  expires_at  timestamptz NOT NULL,
  used_at     timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS student_tokens_student_idx ON student_tokens (student, kind);

CREATE TABLE IF NOT EXISTS student_sessions (
  token_hash   text PRIMARY KEY,
  student      uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  created_at   timestamptz NOT NULL DEFAULT now(),
  expires_at   timestamptz NOT NULL,
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  client_ip    text,
  user_agent   text
);
CREATE INDEX IF NOT EXISTS student_sessions_student_idx ON student_sessions (student);

CREATE TABLE IF NOT EXISTS student_progress (
  student    uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  item_key   text NOT NULL,
  module_id  text NOT NULL,
  attempts   integer NOT NULL DEFAULT 0,
  correct    boolean NOT NULL DEFAULT false,
  first_ok   boolean,
  first_at   timestamptz NOT NULL DEFAULT now(),
  last_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (student, item_key)
);
CREATE INDEX IF NOT EXISTS student_progress_module_idx ON student_progress (module_id);

CREATE TABLE IF NOT EXISTS student_activity (
  id        bigserial PRIMARY KEY,
  student   uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  item_key  text NOT NULL,
  ok        boolean,
  at        timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS student_activity_student_idx ON student_activity (student, at DESC);

-- per-IP counters for registration / reset e-mails (abuse limit)
CREATE TABLE IF NOT EXISTS auth_events (
  id     bigserial PRIMARY KEY,
  kind   text NOT NULL,
  ip     text,
  at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS auth_events_idx ON auth_events (kind, ip, at DESC);

ALTER TABLE attempts ADD COLUMN IF NOT EXISTS account_id uuid;
CREATE INDEX IF NOT EXISTS attempts_account_idx ON attempts (account_id, started_at DESC);
`,
  },
  {
    // Accounts loaded by the teacher from the university list: one common first password that
    // must be changed at the first login. app_settings keeps switches the teacher sets in the panel.
    version: '004_student_import.sql',
    sql: `
ALTER TABLE students ADD COLUMN IF NOT EXISTS must_change_password boolean NOT NULL DEFAULT false;
ALTER TABLE students ADD COLUMN IF NOT EXISTS source text NOT NULL DEFAULT 'self';
CREATE TABLE IF NOT EXISTS app_settings (
  key         text PRIMARY KEY,
  value       text NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now()
);
`,
  },
];
