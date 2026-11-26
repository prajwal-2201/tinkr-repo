import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

const blueprints = {
  marketplace: {
    label: 'Output / Production direction',
    title: 'Marketplace foundation',
    description:
      'Start with the two-sided user journey. Prototype discovery and transactions; then define identity, listings, moderation, payments, and measurable trust signals.',
    stack: ['Next.js / React', 'PostgreSQL', 'Stripe Connect', 'Search Index'],
  },
  'field app': {
    label: 'Output / Production direction',
    title: 'Field-ready mobile architecture',
    description:
      'Map the work that happens without a connection. Design offline-first capture, local sync queues, conflict handling, and a focused Android interface.',
    stack: ['Kotlin / React Native', 'SQLite Local Queue', 'Sync Engine', 'REST / gRPC'],
  },
  'internal operations': {
    label: 'Output / Production direction',
    title: 'Workflow-first operations system',
    description:
      'Trace the real handoffs first. Build around clear roles, a shared data model, auditability, and integrations that remove duplicate work.',
    stack: ['React + TypeScript', 'Node.js API', 'PostgreSQL', 'Audit Log'],
  },
  'subscription product': {
    label: 'Output / Production direction',
    title: 'SaaS product foundation',
    description:
      'Validate the smallest valuable workflow. Then establish tenant boundaries, role governance, billing integration, observability, and an upgrade path.',
    stack: ['React', 'Node.js', 'Multi-tenant DB', 'Billing & RBAC'],
  },
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'tinkr-repo-api', timestamp: new Date().toISOString() });
});

app.post('/api/refine', (req, res) => {
  const raw = typeof req.body?.concept === 'string' ? req.body.concept.trim().slice(0, 80) : '';
  const idea = raw || 'a new product idea';
  const preset = blueprints[idea.toLowerCase()];

  if (preset) {
    return res.json(preset);
  }

  return res.json({
    label: 'Output / Production direction',
    title: 'A testable product architecture',
    description: `For "${idea}", identify the core user and one valuable workflow. Prototype it, test the riskiest assumption, then define the data model, delivery path, and scale only where evidence warrants it.`,
    stack: ['Discovery Prototype', 'Core Data Model', 'Iterative Ship'],
  });
});

app.post('/api/brief', (req, res) => {
  const brief = typeof req.body?.brief === 'string' ? req.body.brief.trim() : '';
  if (!brief) {
    return res.status(400).json({ ok: false, error: 'Brief content is required.' });
  }

  const briefsDir = path.join(__dirname, 'data');
  fs.mkdirSync(briefsDir, { recursive: true });
  const id = `brief-${Date.now()}`;
  const record = {
    id,
    createdAt: new Date().toISOString(),
    brief,
  };
  fs.writeFileSync(path.join(briefsDir, `${id}.json`), JSON.stringify(record, null, 2));

  return res.json({
    ok: true,
    id,
    message: 'Brief logged to the Tinkr Repo lab queue.',
  });
});

const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Tinkr Repo server listening on http://localhost:${PORT}`);
});
