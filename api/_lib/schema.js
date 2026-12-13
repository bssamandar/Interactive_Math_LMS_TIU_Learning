// Applies db/migrations/*.sql once each (tracked in schema_migrations). Runs from
// tools/db/migrate.js and automatically on the first API call after a deploy, so
// a fresh Neon database needs no manual step.
const fs = require('fs');
const path = require('path');
const db = require('./db.js');

const DIR = path.join(__dirname, '../../db/migrations');
let done = null;

async function migrate(log = () => {}) {
  await db.query('CREATE TABLE IF NOT EXISTS schema_migrations (version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())');
  const have = new Set((await db.query('SELECT version FROM schema_migrations')).map((r) => r.version));
  for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.sql')).sort()) {
    if (have.has(f)) { log('skip  ' + f); continue; }
    const sql = fs.readFileSync(path.join(DIR, f), 'utf8').replace(/^\s*--.*$/gm, '');
    for (const stmt of sql.split(/;\s*(?:\n|$)/).map((s) => s.trim()).filter(Boolean)) await db.query(stmt);
    await db.query('INSERT INTO schema_migrations (version) VALUES ($1) ON CONFLICT DO NOTHING', [f]);
    log('apply ' + f);
  }
}

const ensure = () => (done ||= migrate().catch((e) => { done = null; throw e; }));
module.exports = { migrate, ensure };
