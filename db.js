const fs = require('fs');
const path = require('path');
const { Pool, types } = require('pg');

// DATE columns stay as 'YYYY-MM-DD' text (no time-zone shift)
types.setTypeParser(1082, (v) => v);

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function migrate() {
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(sql);
}

module.exports = { pool, migrate, query: (text, params) => pool.query(text, params) };
