'use strict';

// Migrasi skema dan data untuk fitur fixed HTML (DP / Pelunasan, counter baru, direct blob).
// Aman dijalankan berulang kali (IF NOT EXISTS / try-catch per ALTER).

require('dotenv').config({ path: '.env.local' });
require('dotenv').config({ path: '.env' });

const cfg = require('../lib/config');
const { db, t } = require('../lib/db');
const { defaultCounters } = require('../lib/numbers');
const { now } = require('../lib/util');

const ALTERS = [
  `ALTER TABLE ${t('files')} MODIFY sha256 CHAR(64) NULL`,
  `ALTER TABLE ${t('files')} MODIFY kind ENUM('po','pdf','logo','bukti','spt_masa','spt_tahunan') NOT NULL`,
];

async function main() {
  if (!cfg.name || cfg.name === 'nama_database' || !cfg.user || !cfg.host) {
    throw new Error('Isi TIDB_HOST, TIDB_USER, TIDB_PASSWORD, dan TIDB_NAME di .env.local dulu.');
  }

  for (const stmt of ALTERS) {
    try {
      await db().query(stmt);
      console.log('OK:', stmt);
    } catch (e) {
      console.log('LEWAT (kolom sudah sesuai):', stmt, '->', e.message);
    }
  }

  const defaults = defaultCounters();
  for (const [k, seq] of Object.entries(defaults)) {
    await db().execute(
      `INSERT IGNORE INTO ${t('counters')} (doc_type, seq, updated_at) VALUES (?, ?, ?)`,
      [k, seq, now()]
    );
  }
  console.log('Counter tersedia:', JSON.stringify(defaults));

  const rows = await db().query(`SELECT doc_type, seq FROM ${t('counters')} ORDER BY doc_type`);
  console.log('Counter saat ini:', JSON.stringify(rows[0] || []));

  await db().end();
  console.log('Migrasi selesai.');
}

main().catch(async (e) => {
  console.error('Migrasi gagal:', e && e.message ? e.message : e);
  try { await db().end(); } catch (_) { /* abaikan */ }
  process.exit(1);
});
