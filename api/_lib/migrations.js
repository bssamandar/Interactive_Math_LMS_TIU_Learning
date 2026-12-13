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
];
