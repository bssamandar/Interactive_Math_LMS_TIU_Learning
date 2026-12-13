#!/usr/bin/env node
// Applies api/_lib/migrations.js (the API also does this by itself on first use).
// Usage: DATABASE_URL=postgres://... node tools/db/migrate.js
const db = require('../../api/_lib/db.js');
require('../../api/_lib/schema.js').migrate(console.log).then(() => db.end()).catch((e) => { console.error(e.message); process.exit(1); });
