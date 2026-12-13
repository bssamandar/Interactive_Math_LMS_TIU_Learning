// One query interface for Neon (HTTP driver, used on Vercel) and a plain
// Postgres server (pg, for local development and tests: DB_DRIVER=pg).
let impl = null;

function connect() {
  if (impl) return impl;
  const url = process.env.DATABASE_URL;
  if (!url) throw Object.assign(new Error('DATABASE_URL is not set'), { status: 500 });
  if (process.env.DB_DRIVER === 'pg') {
    const { Pool } = require('pg');
    const pool = new Pool({ connectionString: url, max: 3 });
    impl = { query: async (text, params = []) => (await pool.query(text, params)).rows, end: () => pool.end() };
  } else {
    const { neon } = require('@neondatabase/serverless');
    const sql = neon(url);
    impl = { query: (text, params = []) => sql.query(text, params), end: async () => {} };
  }
  return impl;
}

const query = (text, params) => connect().query(text, params);
const one = async (text, params) => (await query(text, params))[0] || null;
module.exports = { query, one, end: () => (impl ? impl.end() : null) };
