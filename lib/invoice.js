'use strict';

const crypto = require('crypto');
const { t, q, qOne } = require('./db');
const { jd, n, now } = require('./util');
const { getCompany, upsertInvoice, getCounters } = require('./store');
const { allocateInvoiceNumbers } = require('./numbers');

function money(v) {
  return Math.round((n(v) + Number.EPSILON) * 100) / 100;
}

function newId() {
  return crypto.randomBytes(6).readUIntBE(0, 6);
}

function itemPriceFor(grand, ppn) {
  const factor = 1 + n(ppn) / 100;
  const base = money(n(grand) / factor);
  const ppnAmt = money(base * n(ppn) / 100);
  return money(n(grand) - ppnAmt);
}

function dateOnly(v) {
  const s = String(v === undefined || v === null ? '' : v).trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : now().slice(0, 10);
}

function splitLineItems(txItems, portionGrand, grand, ppn) {
  const factor = 1 + n(ppn) / 100;
  const portionBase = money(n(portionGrand) / factor);
  const source = (Array.isArray(txItems) ? txItems : []).map((it) => {
    const qty = n(it.qty ?? it.q);
    const price = n(it.price ?? it.p);
    const disc = n(it.disc);
    return {
      desc: String(it.desc ?? it.n ?? '-').trim() || '-',
      qty,
      unit: String(it.unit ?? it.u ?? 'ls').trim() || 'ls',
      line: money(qty * price * (1 - disc / 100)),
    };
  });
  const total = source.reduce((a, x) => a + x.line, 0);
  let allocated = 0;
  return source.map((x, i) => {
    const isLast = i === source.length - 1;
    const share = total > 0 ? x.line / total : (source.length ? 1 / source.length : 0);
    const amount = source.length
      ? (isLast ? money(portionBase - allocated) : money(portionBase * share))
      : 0;
    allocated = money(allocated + amount);
    const price = x.qty ? money(amount / x.qty) : 0;
    return { n: x.desc, q: x.qty, u: x.unit, p: price };
  });
}

async function splitFromPo(id, opts = {}) {
  const invoiceRow = await qOne(
    `SELECT id, transaction_id FROM ${t('invoice_entries')} WHERE id = ?`,
    [parseInt(id, 10) || 0]
  );
  const txId = parseInt(invoiceRow && invoiceRow.transaction_id, 10) || parseInt(id, 10) || 0;
  const txRow = await qOne(
    `SELECT * FROM ${t('transactions')} WHERE id = ?`,
    [txId]
  );
  if (!txRow) throw new Error('PO tidak ditemukan.');

  const already = await qOne(
    `SELECT id FROM ${t('invoice_entries')}
     WHERE transaction_id = ? AND invoice_type IN ('dp','pelunasan') LIMIT 1`,
    [txId]
  );
  if (already) throw new Error('Invoice DP dan pelunasan untuk PO ini sudah dibuat.');

  const tx = jd(txRow.payload_json, {});
  const docNumbers = jd(txRow.doc_numbers, {});
  const existingNo = String((tx.nums && tx.nums.INV) || docNumbers.INV || '').trim();
  const customDpNo = String(opts.dpNo || '').trim();
  const customLpNo = String(opts.lpNo || '').trim();
  let dpNo = customDpNo || existingNo;
  const needDp = dpNo ? 0 : 1;
  const needLp = customLpNo ? 0 : 1;
  const invoiceDate = dateOnly(opts.date || txRow.doc_date || tx.docDate);
  const numTx = {
    docDate: invoiceDate,
    clientCode: txRow.client_code || tx.clientCode || '',
  };
  const company = await getCompany();
  const allocated = await allocateInvoiceNumbers(needDp + needLp, numTx, company);
  if (!dpNo) dpNo = allocated[0] || '';
  const lpNo = customLpNo || allocated[allocated.length - 1] || '';

  const ppn = n(txRow.ppn);
  const grand = money(txRow.grand_total);
  const fallbackPct = n(txRow.dp_pct) > 0 ? n(txRow.dp_pct) : 30;
  const rawPct = (opts.dpPct === undefined || opts.dpPct === null || opts.dpPct === '')
    ? fallbackPct : n(opts.dpPct);
  const dpPct = Math.min(100, Math.max(0, rawPct));
  const hasAmount = opts.dpAmount !== undefined && opts.dpAmount !== null && opts.dpAmount !== '';
  const rawDp = hasAmount ? money(n(opts.dpAmount)) : money(grand * dpPct / 100);
  const dpGrand = Math.min(grand, Math.max(0, rawDp));
  const effPct = grand > 0 ? Math.round(dpGrand / grand * 10000) / 100 : dpPct;
  const sisaGrand = money(grand - dpGrand);

  const common = {
    src: 0,
    source: 0,
    transaction_id: txId,
    date: invoiceDate,
    dpPct: effPct,
    client: txRow.client_name || tx.clientName || '-',
    addr: txRow.client_addr || tx.clientAddr || '',
    pono: txRow.po_no || tx.poNo || '',
    ppn,
    paid: false,
    pd: '',
    acct: '',
    ref: '',
    cut: 0,
  };

  const invoices = [
    Object.assign({}, common, {
      id: newId(),
      invoiceType: 'dp',
      no: dpNo,
      dpPct: effPct,
      items: splitLineItems(tx.items, dpGrand, grand, ppn),
    }),
    Object.assign({}, common, {
      id: newId(),
      invoiceType: 'pelunasan',
      no: lpNo,
      dpPct: effPct,
      items: splitLineItems(tx.items, sisaGrand, grand, ppn),
    }),
  ];

  for (const inv of invoices) await upsertInvoice(inv);

  return { invoices, counters: await getCounters() };
}

module.exports = { splitFromPo, splitLineItems, itemPriceFor, newId };
