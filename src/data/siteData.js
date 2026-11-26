export const SERVICES = [
  {
    id: 'web',
    label: 'Websites & platforms',
    index: '01',
    name: 'Digital flagships, built to move.',
    description:
      'High-performance websites and full-stack web platforms engineered for speed, conversion, and the next stage of growth.',
    outcome: 'Fast, scalable web foundations',
    diagram: ['IDEA', 'BUILD', 'SCALE'],
  },
  {
    id: 'mobile',
    label: 'Android & mobile',
    index: '02',
    name: 'Software that goes with you.',
    description:
      'Native and cross-platform Android and mobile experiences built for smooth performance, offline resilience, and hardware efficiency.',
    outcome: 'Reliable mobile ecosystems',
    diagram: ['FIELD', 'SYNC', 'MOVE'],
  },
  {
    id: 'software',
    label: 'Custom software',
    index: '03',
    name: 'The tool your workflow deserves.',
    description:
      "Purpose-built applications and internal tools shaped around your actual operations—not someone else's template.",
    outcome: 'Less friction, better operations',
    diagram: ['MAP', 'MAKE', 'USE'],
  },
  {
    id: 'crm',
    label: 'Custom CRMs',
    index: '04',
    name: 'A CRM that fits the business.',
    description:
      'Bespoke customer and operations systems that replace recurring SaaS bloat with a workflow your team can truly own.',
    outcome: 'A system built around your team',
    diagram: ['TEAMS', 'DATA', 'FLOW'],
  },
  {
    id: 'saas',
    label: 'SaaS platforms',
    index: '05',
    name: 'From idea to enduring product.',
    description:
      'Multi-tenant SaaS foundations with thoughtful architecture, billing integration plans, role governance, and maintainable code.',
    outcome: 'A product ready to evolve',
    diagram: ['TEST', 'SHIP', 'GROW'],
  },
];

export const LAB_PRESETS = [
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'field app', label: 'Field app' },
  { id: 'internal operations', label: 'Internal operations' },
  { id: 'subscription product', label: 'Subscription product' },
];

export const LAB_BLUEPRINTS = {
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

export const PROCESS_STAGES = [
  {
    no: '01',
    name: 'DISCOVER',
    code: 'STAGE 01 / DEFINE THE QUESTION',
    title: 'Discover what matters.',
    description: 'Find the real problem, the people affected, and the constraints worth respecting.',
    tradeOff: 'Time spent understanding the problem reduces assumptions later.',
    ringRotate: 0,
    ringScale: 1,
    ringRadius: '50%',
    lineRotate: -25,
  },
  {
    no: '02',
    name: 'PROTOTYPE',
    code: 'STAGE 02 / MAKE IT TANGIBLE',
    title: 'Prototype the shape.',
    description: 'Build the smallest useful version that can make an idea concrete.',
    tradeOff: 'Speed is valuable here; polish can wait until the direction earns it.',
    ringRotate: 33,
    ringScale: 1.08,
    ringRadius: '18%',
    lineRotate: -3,
  },
  {
    no: '03',
    name: 'TEST',
    code: 'STAGE 03 / LOOK FOR FRICTION',
    title: 'Test the assumptions.',
    description: 'Put the prototype against real tasks and observe where it holds or breaks.',
    tradeOff: 'A failed assumption discovered early is useful information.',
    ringRotate: 66,
    ringScale: 1.16,
    ringRadius: '50%',
    lineRotate: 19,
  },
  {
    no: '04',
    name: 'REFINE',
    code: 'STAGE 04 / REMOVE THE NOISE',
    title: 'Refine with evidence.',
    description: 'Keep what works, simplify what does not, and make the structure more resilient.',
    tradeOff: 'Every added feature has a maintenance cost.',
    ringRotate: 99,
    ringScale: 1.24,
    ringRadius: '18%',
    lineRotate: 41,
  },
  {
    no: '05',
    name: 'SHIP',
    code: 'STAGE 05 / HAND IT OVER',
    title: 'Ship something ownable.',
    description: 'Release the working system with decisions and next steps made clear.',
    tradeOff: 'Shipping is a beginning, not a claim that learning is finished.',
    ringRotate: 132,
    ringScale: 1.32,
    ringRadius: '50%',
    lineRotate: 63,
  },
];

export const MANIFESTO_ITEMS = [
  {
    index: '01',
    title: 'UNDERSTAND THE TRADE-OFFS',
    body: 'There is rarely one perfect solution. We make the options and their consequences understandable so decisions can be made with context.',
  },
  {
    index: '02',
    title: 'KNOW WHAT IT COSTS',
    body: 'Build choices affect both the work now and the effort needed to maintain it later. Those implications should be visible, not hidden in jargon.',
  },
  {
    index: '03',
    title: 'OWN YOUR CODE',
    body: 'Clients own their code. The system should be yours to understand, change, and carry forward without being locked in.',
  },
  {
    index: '04',
    title: 'LEARN AS WE BUILD',
    body: 'Education is part of the process. Questions are useful; explanations should be plain enough to act on.',
  },
];

export const OPERATING_PRINCIPLES = [
  {
    kicker: '01 / Collective intelligence',
    title: 'Built by a community.',
    body: 'Engineers, designers, and founders share tested patterns, tools, and honest critique. Every project benefits from the collective lab.',
  },
  {
    kicker: '02 / Clarity over jargon',
    title: 'Understand every decision.',
    body: 'We explain architecture, stack trade-offs, scalability, and infrastructure costs. You know what you are building and why.',
  },
  {
    kicker: '03 / Make it real',
    title: 'Product first. Always.',
    body: 'From raw concept to functional software, we test what matters early rather than selling elaborate plans that never ship.',
  },
  {
    kicker: '04 / Your foundations',
    title: 'Own the codebase.',
    body: 'Your product should be yours to evolve. Clean handover and full codebase ownership are part of the work.',
  },
  {
    kicker: '05 / Freedom to move',
    title: 'Zero vendor lock-in.',
    body: 'We choose technology for fit, not dependency. Your team stays free to operate, extend, and change direction.',
  },
  {
    kicker: '06 / Curiosity at work',
    title: 'Question the obvious.',
    body: 'We explore unconventional concepts in the sandbox, then keep only what holds up under real-world pressure.',
  },
];

export const WORK_ARCHIVE = [
  {
    metaLeft: 'FIELD NOTES / 001',
    metaRight: 'IN PROGRESS',
    glyph: '[↗]',
    title: 'EXPERIMENT SLOT / DETAILS COMING SOON',
    note: 'FRAGMENT: A QUESTION, A CONSTRAINT, A POSSIBLE DIRECTION. FULL NOTES WILL LIVE HERE WHEN THEY EXIST.',
    variant: 'dark',
  },
  {
    metaLeft: 'SYSTEM FRAGMENTS / 002',
    metaRight: 'IN PROGRESS',
    glyph: '{ }',
    title: 'EXPERIMENT SLOT / DETAILS COMING SOON',
    note: 'FRAGMENT: INTERFACES, LOGIC, AND THE SPACE BETWEEN THEM. NO PROJECT CLAIM ATTACHED.',
    variant: 'soft',
  },
  {
    metaLeft: 'FIELD NOTES / 003',
    metaRight: 'IN PROGRESS',
    glyph: '/ /',
    title: 'EXPERIMENT SLOT / DETAILS COMING SOON',
    note: 'FRAGMENT: A PLACEHOLDER FOR AN OBSERVATION WORTH SHARING WHEN THE WORK IS READY.',
    variant: 'light',
  },
  {
    metaLeft: 'SANDBOX LOG / 004',
    metaRight: 'OPEN SLOT',
    glyph: '[ ]',
    title: 'EXPERIMENT SLOT / OPEN FOR COLLABORATION',
    note: 'FRAGMENT: A NEW SYSTEM TAKING SHAPE. REAL METRICS AND CODE ARCHITECTURE WILL LAND HERE ONCE VALIDATED.',
    variant: 'dark',
  },
];

export const DEFAULT_BRIEF_TEMPLATE = `PROJECT BRIEF / TINKR REPO

The problem we are trying to solve:
Who this is for:
What people need to do with it:
What exists today:
What a first useful version must do:
Constraints, integrations, and timeline:
What we are still unsure about:`;
