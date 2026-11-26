export default function handler(_req, res) {
  res.status(200).json({
    ok: true,
    service: 'tinkr-repo-api',
    timestamp: new Date().toISOString(),
  });
}
