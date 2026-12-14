// Applies the migrations in api/_lib/migrations.js once each (tracked in
// schema_migrations). Runs from tools/db/migrate.js and automatically on the first
// API call that needs the database, so a fresh Neon database needs no manual step.
//
// Several serverless instances may start at the same moment and all call migrate().
// Every migration therefore runs in ONE transaction that first takes a database-wide
// advisory lock: concurrent runners queue behind it, and because every migration is
// written to be idempotent (IF NOT EXISTS, guarded backfills) the runner that waited
// finds nothing left to do. The in-process `done` promise only avoids repeat work.
const db = require('./db.js');
const MIGRATIONS = require('./migrations.js');

const LOCK = { text: 'SELECT pg_advisory_xact_lock(7311420151)' }; // arbitrary app-wide key
const TABLE = { text: 'CREATE TABLE IF NOT EXISTS schema_migrations (version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())' };

const statements = (sql) => sql.replace(/^\s*--.*$/gm, '').split(/;\s*(?:\n|$)/).map((s) => s.trim()).filter(Boolean);

let done = null;

async function migrate(log = () => {}) {
  await db.tx([LOCK, TABLE]);
  const have = new Set((await db.query('SELECT version FROM schema_migrations')).map((r) => r.version));
  for (const m of MIGRATIONS) {
    if (have.has(m.version)) { log('skip  ' + m.version); continue; }
    await db.tx([LOCK, TABLE, ...statements(m.sql).map((text) => ({ text })),
      { text: 'INSERT INTO schema_migrations (version) VALUES ($1) ON CONFLICT DO NOTHING', params: [m.version] }]);
    log('apply ' + m.version);
  }
}

const ensure = () => (done ||= migrate().catch((e) => { done = null; throw e; }));
module.exports = { migrate, ensure, statements };
