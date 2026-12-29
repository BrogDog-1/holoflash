// Stable API proxy: holoflash.app/api/* and api.holoflash.app/api/*
// forwards to whichever payout tunnel is currently registered.
const { readBases } = require('./_registry');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  const path = (req.query && req.query.path) || 'status';
  const bases = await readBases();
  if (!bases.length) return res.status(503).json({ error: 'no_api_registered' });
  const body = req.method === 'POST' ? JSON.stringify(req.body || {}) : undefined;
  let lastErr = 'api_unreachable';
  for (const base of bases) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 8000);
      let r;
      try {
        r = await fetch(`${base}/api/${path}`, {
          method: req.method,
          headers: { 'Content-Type': 'application/json' },
          body,
          signal: ctl.signal,
        });
      } finally { clearTimeout(timer); }
      const text = await r.text();
      let j = null;
      try { j = JSON.parse(text); } catch (e) { /* not json */ }
      if (j === null) { lastErr = 'http_' + r.status; continue; }
      return res.status(r.status).json(j);
    } catch (e) { lastErr = String(e && e.message || e); }
  }
  return res.status(502).json({ error: lastErr });
};
