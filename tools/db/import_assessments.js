#!/usr/bin/env node
// Loads the restricted thematic-control tests (with keys) into the database from
// the command line. (The admin panel's "Testlar → import" does the same in the browser.)
// Usage: DATABASE_URL=... node tools/db/import_assessments.js [restricted/build] [--only M01,M02]
const fs = require('fs');
const path = require('path');
const db = require('../../api/_lib/db.js');
const { importOne } = require('../../api/_lib/importer.js');

const args = process.argv.slice(2);
const onlyArg = args.indexOf('--only');
const only = onlyArg >= 0 ? new Set(args[onlyArg + 1].split(',')) : null;
const root = path.resolve(args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--only') || 'restricted/build');
const content = path.join(__dirname, '../../content/modules');

(async () => {
  await require('../../api/_lib/schema.js').migrate();
  const mods = fs.readdirSync(root).filter((m) => /^M\d\d$/.test(m) && (!only || only.has(m))).sort();
  if (!mods.length) throw new Error(`no module folders in ${root}`);
  for (const m of mods) {
    const f = path.join(root, m, 'assessment.json');
    if (!fs.existsSync(f)) { console.log(m, 'no assessment.json, skipped'); continue; }
    const dialect = JSON.parse(fs.readFileSync(path.join(content, m, 'module.json'), 'utf8')).dialect || 'logic';
    const r = await importOne(JSON.parse(fs.readFileSync(f, 'utf8')), dialect);
    console.log(`${r.module}: ${r.items} items, ${r.dialect}, sha256 ${r.sha256.slice(0, 12)}`);
  }
  await db.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
