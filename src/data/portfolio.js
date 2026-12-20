export const PROFILE = {
  name: 'Luke Andre V. Paala',
  shortName: 'Luke Paala',
  location: 'Batangas, Philippines',
  school: 'Batangas State University - TNEU, Alangilan Campus',
  degree: 'BS Computer Science (Expected Summer 2028)',
  standing: "Dean's List (2024–2026)",
  awards: '1st Quiz Bee · 3rd IIC',
  availability: 'May/Jun 2027 (162+ hrs)',
  availabilityLong:
    'Open to full-time Software Engineering and AI Engineering internships starting May/June 2027 (Batangas or Taguig City, Philippines; 162 minimum university credit hours, available for full 8–12 week midyear programs).',
  bio: 'I build reliable web, mobile, and applied AI software tested against real constraints—from offline sari-sari store POS systems to multi-provider LLM failover and honest RAG evaluation.',
  email: 'paala.luke24@gmail.com',
  github: 'https://github.com/colkeaz',
  linkedin: 'https://www.linkedin.com/in/lukeandrepaala/',
  resumePdf: '/Luke_Andre_Paala_Resume.pdf',
};

export const EXPERIENCE = {
  company: 'FlyRank AI',
  role: 'Machine Learning Engineer Intern',
  period: 'Aug 2026 – Present',
  notebookUrl:
    'https://github.com/colkeaz/MLInternship/blob/main/work/notebooks/w02_ml_task_framing.ipynb',
  metrics: [
    { label: 'Dataset', value: '2,612 pages' },
    { label: 'Validation', value: '5 client folds' },
    { label: 'Precision@50', value: '54.0% vs 64.5%', gold: true },
  ],
  bullets: [
    'Trained logistic regression on 2,612 labeled pages to predict monthly search ranking drops exceeding three positions.',
    'Eliminated data leakage by computing click-through rate benchmarks strictly from data available at scoring time.',
    'Evaluated model performance across five client-grouped folds; held-out mean precision at 50 (54.0% vs. 64.5% drop prevalence) showed linear features did not generalize to unseen clients.',
  ],
};

export const ARSENAL_MODS = [
  { name: 'Python', pol: 'CORE', drain: 10, tr: ['swe', 'ai'], pips: 5, gold: true },
  { name: 'TypeScript', pol: 'APP', drain: 8, tr: ['swe'], pips: 4, gold: false },
  { name: 'FastAPI', pol: 'API', drain: 9, tr: ['swe', 'ai'], pips: 4, gold: true },
  { name: 'React / Native', pol: 'UI', drain: 8, tr: ['swe'], pips: 4, gold: false },
  { name: 'PyTorch', pol: 'ML', drain: 9, tr: ['ai'], pips: 4, gold: true },
  { name: 'scikit-learn', pol: 'ML', drain: 9, tr: ['ai'], pips: 5, gold: true },
  { name: 'RAG & Eval', pol: 'AI', drain: 9, tr: ['ai'], pips: 4, gold: true },
  { name: 'SQL & SQLite', pol: 'DATA', drain: 7, tr: ['swe', 'ai'], pips: 4, gold: false },
  { name: 'Firebase / RBAC', pol: 'SEC', drain: 7, tr: ['swe'], pips: 4, gold: false },
  { name: 'pytest & Git', pol: 'QA', drain: 6, tr: ['swe', 'ai'], pips: 4, gold: false },
  { name: 'asyncio / REST', pol: 'SYS', drain: 7, tr: ['swe', 'ai'], pips: 4, gold: false },
  { name: 'C# / Java / JS', pol: 'LANG', drain: 6, tr: ['swe'], pips: 3, gold: false },
];

export const DEX_ENTRIES = [
  {
    num: '#001',
    name: 'Andri POS',
    types: ['MOBILE', 'OFFLINE'],
    note: 'Led offline sari-sari store POS & inventory app with Google ML Kit OCR and SQLite transactions. Placed 18th of 105 at CodeKada 2026.',
    repo: 'https://github.com/colkeaz/FourPoint---Andri',
    badge: '',
    stats: [
      ['SYS', 90],
      ['LEAD', 95],
      ['OCR', 74],
    ],
    sprite: 'andri',
  },
  {
    num: '#002',
    name: 'AI Email Bot',
    types: ['ASYNC', 'LLM'],
    note: 'Asynchronous Gmail classifier & reply drafter across Gemini, Groq, and OpenAI with automatic failover, cooldowns, and FastAPI/SQLite audit logs.',
    repo: 'https://github.com/colkeaz/ai-email-automation',
    badge: '',
    stats: [
      ['API', 92],
      ['FAIL', 90],
      ['LLM', 88],
    ],
    sprite: 'email',
  },
  {
    num: '#003',
    name: 'Crash Lab',
    types: ['RAG', 'EVAL'],
    note: '30-question RAG documentation benchmark (Qwen3 4B / Ollama). Rejected a prompt revision after error/rule violations rose from 33% to 64%.',
    repo: '',
    badge: 'Benchmark · Qwen3 4B',
    stats: [
      ['EVAL', 96],
      ['RAG', 90],
      ['QA', 88],
    ],
    sprite: 'rag',
  },
  {
    num: '#004',
    name: 'SSC Portal',
    types: ['WEB', 'SEC'],
    note: 'Student membership portal with registration, approvals, digital cards, role-based Firestore rules, Cloud Functions signing, and validation tests.',
    repo: 'https://github.com/colkeaz/membershipcardgenerator',
    badge: '',
    stats: [
      ['WEB', 90],
      ['RBAC', 88],
      ['TEST', 84],
    ],
    sprite: 'ssc',
  },
  {
    num: '#005',
    name: 'CameoTask',
    types: ['VISION', 'TORCH'],
    note: 'Three PyTorch composed image-and-text retrieval models trained with InfoNCE loss; tracked nDCG@5 and nDCG@10 in Weights & Biases.',
    repo: 'https://github.com/colkeaz/CameoTask',
    badge: '',
    stats: [
      ['DL', 90],
      ['IR', 88],
      ['EVAL', 86],
    ],
    sprite: 'cameo',
  },
  {
    num: '#006',
    name: 'Coastal GIS',
    types: ['GIS', 'SAT'],
    note: 'Sentinel-2 satellite imagery + GIS spatial model for coastal assessment. Placed 3rd at BatStateU Industry Innovation Challenge (March 2026).',
    repo: '',
    badge: '3rd Place · Mar 2026',
    stats: [
      ['GIS', 88],
      ['DATA', 85],
      ['ML', 88],
    ],
    sprite: 'coastal',
  },
];

export const FIELD_NOTES = [
  'Clair Obscur: Expedition 33',
  'Warframe',
  'Pokémon',
  'Procedural Game Engines',
];

export const CREDENTIALS = {
  languages: 'Python, TypeScript, JavaScript, SQL, C#, Java',
  swe: 'React, React Native, FastAPI, Firebase, SQLite, REST APIs, asyncio, Git, pytest',
  ai: 'PyTorch, scikit-learn, LLM APIs, RAG & model evaluation, pandas, NumPy, computer vision',
  honors:
    "Dean's List (2024–2026), 1st Place Collegiate Quiz Bee, 3rd Place Industry Innovation Challenge (Mar 2026), Google Foundations of Cybersecurity (Jun 2026), DataCamp ML Fundamentals & Deep Learning with PyTorch (Jul 2026).",
};
