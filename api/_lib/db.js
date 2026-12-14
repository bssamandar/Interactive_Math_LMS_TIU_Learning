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
    impl = {
      query: async (text, params = []) => (await pool.query(text, params)).rows,
      tx: async (stmts) => {
        const c = await pool.connect();
        try {
          await c.query('BEGIN');
          const out = [];
          for (const s of stmts) out.push((await c.query(s.text, s.params || [])).rows);
          await c.query('COMMIT');
          return out;
        } catch (e) { await c.query('ROLLBACK').catch(() => {}); throw e; } finally { c.release(); }
      },
      end: () => pool.end(),
    };
  } else {
    const { neon } = require('@neondatabase/serverless');
    const sql = neon(url);
    impl = {
      query: (text, params = []) => sql.query(text, params),
      // one non-interactive transaction over HTTP: all statements commit together or none
      tx: (stmts) => sql.transaction(stmts.map((s) => sql.query(s.text, s.params || []))),
      end: async () => {},
    };
  }
  return impl;
}

const query = (text, params) => connect().query(text, params);
const one = async (text, params) => (await query(text, params))[0] || null;
// [{text, params}] in one transaction; returns the rows of every statement
const tx = (stmts) => connect().tx(stmts);
module.exports = { query, one, tx, end: () => (impl ? impl.end() : null) };
