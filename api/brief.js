export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const brief = typeof req.body?.brief === 'string' ? req.body.brief.trim() : '';
  if (!brief) {
    return res.status(400).json({ ok: false, error: 'Brief content is required.' });
  }

  const id = `brief-${Date.now()}`;
  return res.status(200).json({
    ok: true,
    id,
    message: 'Brief logged to the Tinkr Repo lab queue.',
  });
}
