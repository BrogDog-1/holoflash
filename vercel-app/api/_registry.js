// Shared tunnel registry stored in Vercel Blob (bases.json).
const BLOB_API = 'https://blob.vercel-storage.com';
let cache = { at: 0, bases: [] };

async function readBases() {
  if (Date.now() - cache.at < 10000 && cache.bases.length) return cache.bases;
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return cache.bases;
  try {
    const r = await fetch(`${BLOB_API}/?prefix=bases.json&limit=1`, {
      headers: { authorization: `Bearer ${token}` },
    });
    if (!r.ok) return cache.bases;
    const j = await r.json();
    const blob = (j.blobs || []).find((b) => b.pathname === 'bases.json');
    if (!blob) return cache.bases;
    const data = await (await fetch(blob.url + '?t=' + Date.now())).json();
    if (Array.isArray(data.api_bases) && data.api_bases.length) {
      cache = { at: Date.now(), bases: data.api_bases };
    }
  } catch (e) { /* keep cache */ }
  return cache.bases;
}

async function writeBases(bases) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) throw new Error('blob_not_configured');
  const body = JSON.stringify({ api_bases: bases, updated: new Date().toISOString() });
  const r = await fetch(`${BLOB_API}/bases.json`, {
    method: 'PUT',
    headers: {
      authorization: `Bearer ${token}`,
      'x-api-version': '7',
      'x-content-type': 'application/json',
      'x-add-random-suffix': '0',
      'x-allow-overwrite': '1',
      'x-cache-control-max-age': '0',
    },
    body,
  });
  if (!r.ok) throw new Error('blob_write_' + r.status);
  cache = { at: Date.now(), bases };
  return r.json().catch(() => ({}));
}

module.exports = { readBases, writeBases };
