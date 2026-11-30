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

async function splitFromPo(id) {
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
  const existingNo = (tx.nums && tx.nums.INV) || docNumbers.INV || '';
  const numTx = {
    docDate: txRow.doc_date || tx.docDate || now().slice(0, 10),
    clientCode: txRow.client_code || tx.clientCode || '',
  };
  const company = await getCompany();
  const numbers = existingNo
    ? [existingNo].concat(await allocateInvoiceNumbers(1, numTx, company))
    : await allocateInvoiceNumbers(2, numTx, company);

  const ppn = n(txRow.ppn);
  const grand = money(txRow.grand_total);
  const dpPct = n(txRow.dp_pct) > 0 ? n(txRow.dp_pct) : 30;
  const dpGrand = money(grand * dpPct / 100);
  const sisaGrand = money(grand - dpGrand);

  const common = {
    src: 0,
    source: 0,
    transaction_id: txId,
    date: dateOnly(txRow.doc_date || tx.docDate),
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
      no: numbers[0],
      items: [{ n: `DP ${dpPct}%`, q: 1, u: 'ls', p: itemPriceFor(dpGrand, ppn) }],
    }),
    Object.assign({}, common, {
      id: newId(),
      invoiceType: 'pelunasan',
      no: numbers[1],
      items: [{ n: `Pelunasan ${money(100 - dpPct)}%`, q: 1, u: 'ls', p: itemPriceFor(sisaGrand, ppn) }],
    }),
  ];

  for (const inv of invoices) await upsertInvoice(inv);

  return { invoices, counters: await getCounters() };
}

module.exports = { splitFromPo, itemPriceFor, newId };
