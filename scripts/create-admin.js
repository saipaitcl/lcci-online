// Create (or reset) a teacher/admin account.
// Usage:  node scripts/create-admin.js <login-id> "<Name>" <password>
//   e.g.  node scripts/create-admin.js admin "Sai Pai" 'a-strong-password'
require('../load-env');
const bcrypt = require('bcryptjs');
const db = require('../db');

(async () => {
  const [code, name, pw] = process.argv.slice(2);
  if (!code || !name || !pw || pw.length < 8) {
    console.log('Usage: node scripts/create-admin.js <login-id> "<Name>" <password (8+ chars)>');
    process.exit(1);
  }
  await db.migrate();
  const hash = await bcrypt.hash(pw, 10);
  await db.query(
    `INSERT INTO users (student_code, name, password_hash, role) VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (student_code) DO UPDATE SET name = $2, password_hash = $3, role = 'admin', active = TRUE`,
    [code, name, hash]);
  console.log(`Admin "${code}" is ready. Log in at /login`);
  await db.pool.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
