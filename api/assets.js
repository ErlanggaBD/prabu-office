'use strict';

const fs = require('fs');
const path = require('path');

const PUBLIC = path.join(__dirname, '..', 'public');

const MIME = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
};

module.exports = async function assets(req, res) {
  try {
    // URL path like /assets/js/vendor/jspdf.js -> public/assets/js/vendor/jspdf.js
    let rel = req.url || '/';
    if (rel.indexOf('?') >= 0) rel = rel.slice(0, rel.indexOf('?'));
    rel = rel.replace(/^\/assets\//, 'assets/');
    const file = path.join(PUBLIC, rel);
    const resolved = path.resolve(file);
    const publicResolved = path.resolve(PUBLIC);
    if (!resolved.startsWith(publicResolved + path.sep) && resolved !== publicResolved) {
      res.statusCode = 403;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.end('forbidden');
    }
    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.end('not found');
    }
    const ext = path.extname(resolved).toLowerCase();
    res.statusCode = 200;
    res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.end(fs.readFileSync(resolved));
  } catch (e) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end('Gagal memuat aset: ' + (e && e.message ? e.message : 'error'));
  }
};
