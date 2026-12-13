// Applies the migrations in api/_lib/migrations.js once each (tracked in
// schema_migrations). Runs from tools/db/migrate.js and automatically on the first
// API call that needs the database, so a fresh Neon database needs no manual step.
const db = require('./db.js');
const MIGRATIONS = require('./migrations.js');

let done = null;

async function migrate(log = () => {}) {
  await db.query('CREATE TABLE IF NOT EXISTS schema_migrations (version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())');
  const have = new Set((await db.query('SELECT version FROM schema_migrations')).map((r) => r.version));
  for (const m of MIGRATIONS) {
    if (have.has(m.version)) { log('skip  ' + m.version); continue; }
    const sql = m.sql.replace(/^\s*--.*$/gm, '');
    for (const stmt of sql.split(/;\s*(?:\n|$)/).map((s) => s.trim()).filter(Boolean)) await db.query(stmt);
    await db.query('INSERT INTO schema_migrations (version) VALUES ($1) ON CONFLICT DO NOTHING', [m.version]);
    log('apply ' + m.version);
  }
}

const ensure = () => (done ||= migrate().catch((e) => { done = null; throw e; }));
module.exports = { migrate, ensure };
