const express = require('express');
const path = require('path');
const app = express();
const API_URL = (process.env.API_URL || '').replace(/\/+$/, '');

app.get('/health', (req, res) => {
  res.status(200).json({ ok: true });
});

app.use('/api', express.json(), async (req, res) => {
  if (!API_URL) return res.status(503).json({ error: 'API_URL not set' });
  try {
    const qs = req.url;
    const opts = { method: req.method, headers: {} };
    if (!['GET', 'HEAD'].includes(req.method) && req.body !== undefined && Object.keys(req.body || {}).length) {
      opts.body = JSON.stringify(req.body);
      opts.headers['Content-Type'] = 'application/json';
    }
    const r = await fetch(API_URL + qs, opts);
    const text = await r.text();
    res.status(r.status);
    const ct = r.headers.get('content-type');
    if (ct) res.set('Content-Type', ct);
    res.send(text);
  } catch (e) {
    res.status(502).json({ error: 'upstream unavailable' });
  }
});

app.use(express.static(path.join(__dirname, 'public')));

const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => console.log('listening on ' + port));
