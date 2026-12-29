// Watchdog registers current tunnel bases here (shared secret).
const { writeBases, readBases } = require('./_registry');

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    return res.status(200).json({ api_bases: await readBases() });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const secret = process.env.REGISTER_SECRET;
  const body = req.body || {};
  if (!secret || body.secret !== secret) return res.status(403).json({ error: 'forbidden' });
  const bases = (body.api_bases || []).filter(
    (b) => typeof b === 'string' && /^https:\/\/[a-z0-9.-]+$/.test(b));
  if (!bases.length) return res.status(400).json({ error: 'no_bases' });
  try {
    await writeBases(bases.slice(0, 8));
    return res.status(200).json({ ok: true, api_bases: bases });
  } catch (e) {
    return res.status(500).json({ error: String(e && e.message || e) });
  }
};
