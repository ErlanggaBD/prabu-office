'use strict';

// Direct Vercel Blob upload for files larger than the 4.5 MB function body limit.
// 1. POST files.token   -> client token (server generates via @vercel/blob handleUpload)
// 2. Client PUT file to https://blob.vercel-storage.com/?pathname=... with Bearer token
// 3. POST file.register  -> save metadata to prabu_files after successful upload

const { handleUpload } = require('@vercel/blob/client');
const { db, t, qOne } = require('../../lib/db');
const { currentUser, requireUser, requireCsrf } = require('../../lib/auth');
const { needPost } = require('../../lib/util');
const { now, s, j } = require('../../lib/util');
const { auditLog } = require('../../lib/audit');
const cfg = require('../../lib/config');

const KINDS = ['po', 'pdf', 'logo', 'bukti', 'spt_masa', 'spt_tahunan'];
const MAX_BYTES = { logo: 3 * 1024 * 1024, bukti: 15 * 1024 * 1024, spt_masa: 15 * 1024 * 1024, spt_tahunan: 15 * 1024 * 1024 };

function maxSize(kind) { return MAX_BYTES[kind] || 25 * 1024 * 1024; }
function allowed(kind) {
  if (kind === 'logo') return ['image/jpeg','image/png','image/webp','image/gif'];
  if (['pdf','spt_masa','spt_tahunan'].includes(kind)) return ['application/pdf'];
  if (kind === 'bukti') return ['application/pdf','image/jpeg','image/png','image/webp'];
  return ['application/pdf','image/jpeg','image/png','image/webp','image/gif','image/heic','image/heif'];
}

module.exports = async function filesRoute(req, res, user, body) {
  let route = '';
  if (req && req.url) {
    try { route = new URL(req.url || '/', 'http://localhost').searchParams.get('r') || ''; } catch (_) { route = ''; }
  }
  route = String(route);

  if (route === 'files.token') {
    needPost(req);
    requireUser(user);
    requireCsrf(req, user, body);
    if (!cfg.blobToken || String(cfg.blobToken).startsWith('dummy')) {
      throw new Error('Direct upload belum tersedia di lokal. Unggah lewat fungsi (maks 4,5 MB).');
    }
    const { pathname, contentType, clientPayload } = body || {};
    if (!pathname) throw new Error('pathname kosong.');
    const kind = (clientPayload && clientPayload.kind) || 'po';
    if (!KINDS.includes(kind)) throw new Error('Jenis file tidak dikenali.');
    const mime = contentType || 'application/octet-stream';
    if (!allowed(kind).includes(mime)) throw new Error('Jenis file tidak diizinkan: ' + mime);
    const result = await handleUpload({
      body,
      request: { headers: (req.headers || {}) },
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: allowed(kind),
        tokenPayload: JSON.stringify({ kind }),
      }),
    });
    return { ok: true, clientToken: result.clientToken };
  }

  if (route === 'file.register') {
    needPost(req);
    requireUser(user);
    requireCsrf(req, user, body);
    const { url, pathname, kind, originalName, sizeBytes, sha256, meta } = body || {};
    if (!url || !pathname) throw new Error('url atau pathname kosong.');
    const k = KINDS.includes(kind) ? kind : 'po';
    const original = s(originalName || pathname.split('/').pop() || 'file', 255);
    const nowDate = new Date().toLocaleString('sv-SE', { timeZone: cfg.tz || 'Asia/Jakarta' });
    const ym = nowDate.slice(0, 7).replace('-', '');
    const storedName = pathname.split('/').pop();
    const relPath = 'uploads/' + k + '/' + ym + '/' + storedName;
    const txId = meta && meta.transactionId ? parseInt(meta.transactionId, 10) : null;
    const docType = meta && meta.docType ? s(meta.docType, 10) : null;
    const refKey = meta && meta.refKey ? s(meta.refKey, 255) : null;

    const st = await db().execute(
      `INSERT INTO ${t('files')}
       (kind, transaction_id, doc_type, ref_key, original_name, stored_name, rel_path, mime, size_bytes, sha256, uploaded_by, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [k, txId, docType, refKey, original, storedName, relPath, mime, Number(sizeBytes || 0), sha256 || null, user.id, now()]
    );
    const id = Number(st[0].insertId);
    if (txId && k === 'po') {
      await db().execute(`UPDATE ${t('transactions')} SET po_file_id = ? WHERE id = ?`, [id, txId]);
    }
    if (txId && k === 'pdf') {
      await db().execute(
        `INSERT INTO ${t('transaction_documents')} (transaction_id, doc_type, doc_no, file_id, generated_at)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE file_id = VALUES(file_id), generated_at = VALUES(generated_at)`,
        [txId, docType || 'ALL', meta && meta.docNo ? String(meta.docNo) : null, id, now()]
      );
    }
    if (refKey && ['spt_masa','spt_tahunan'].includes(k)) {
      const note = String(meta && meta.label ? meta.label : '') + ' ' + String(meta && meta.period ? meta.period : '');
      await db().execute(
        `INSERT INTO ${t('tax_done')} (period_key, done, file_id, note, updated_at)
         VALUES (?, 1, ?, ?, ?)
         ON DUPLICATE KEY UPDATE done = 1, file_id = VALUES(file_id), note = VALUES(note), updated_at = VALUES(updated_at)`,
        [refKey, id, note.trim() || null, now()]
      );
    }
    await auditLog('file.upload', k, String(id), { path: url }, user.id);
    return {
      ok: true,
      id, kind: k, url,
      path: 'storage/' + relPath,
      originalName: original,
      mime,
      size: Number(sizeBytes || 0),
      sha256: sha256 || null,
    };
  }

  return { ok: false, error: 'route tidak dikenali' };
};
