module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  // Vercel supplies the approximate country; no GPS, address or IP is returned.
  const value = req.headers['x-vercel-ip-country'];
  const country = typeof value === 'string' && /^[A-Z]{2}$/.test(value) ? value : null;
  return res.status(200).json({ country });
};
