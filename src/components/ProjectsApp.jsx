import { useState } from 'react';
import { sfx } from '../utils/sfx';

const FAILOVER_STATES = [
  {
    btn: 'Trigger 429',
    gem: ['active', 'Gemini: Primary'],
    groq: ['', 'Groq: Standby 1'],
    oai: ['', 'OpenAI: Standby 2'],
    log: 'audit_logs: provider=gemini status=200 task=classify+draft cooldown=0s',
  },
  {
    btn: 'Trigger Groq 429',
    gem: ['cool', 'Gemini: 429 (60s)'],
    groq: ['active', 'Groq: Active'],
    oai: ['', 'OpenAI: Standby 2'],
    log: 'audit_logs: gemini->429(cooldown 60s) | reroute->groq status=200',
  },
  {
    btn: 'Reset',
    gem: ['cool', 'Gemini: 429 (48s)'],
    groq: ['cool', 'Groq: 429 (60s)'],
    oai: ['active', 'OpenAI: Active'],
    log: 'audit_logs: groq->429(cooldown 60s) | reroute->openai status=200',
  },
];

const RAG_TRIAL = {
  base: {
    summary: 'Baseline (Kept): 3/12 answered · 33% errors/violations',
    cells: ['OK', 'OK', 'ERR', '--', '--', '--', '--', '--', '--', '--', '--', '--'],
  },
  rev: {
    summary: 'Revised (Rejected): 11/12 answered · 64% errors/violations',
    cells: ['OK', 'ERR', 'ERR', 'OK', 'ERR', 'ERR', 'OK', 'ERR', 'ERR', 'OK', 'ERR', '--'],
  },
};

export default function ProjectsApp() {
  const [tab, setTab] = useState('andri');
  const [stock, setStock] = useState(24);
  const [andriLog, setAndriLog] = useState(
    'SKU: SARDINES-155G | stock=24 | mode=OFFLINE | status=SYNCED'
  );
  const [fStep, setFStep] = useState(0);
  const [ragKey, setRagKey] = useState('base');

  const fState = FAILOVER_STATES[fStep];
  const rag = RAG_TRIAL[ragKey];

  function selectTab(next) {
    setTab(next);
    sfx.click();
  }

  function runSale() {
    const next = Math.max(0, stock - 2);
    setStock(next);
    setAndriLog(
      `BEGIN IMMEDIATE;\nUPDATE inventory SET stock=${next} WHERE sku='SARDINES-155G'; -- -2 sold (PHP 54)\nCOMMIT; -- offline`
    );
    sfx.click();
  }

  function runRestock() {
    const next = stock + 12;
    setStock(next);
    setAndriLog(
      `ML_KIT_OCR: "MEGA SARDINES x12"\nUPDATE inventory SET stock=${next} WHERE sku='SARDINES-155G';\nCOMMIT; -- offline`
    );
    sfx.click();
  }

  return (
    <>
      <div className="tab-row" role="tablist" aria-label="Projects">
        {[
          ['andri', 'Andri POS'],
          ['email', 'AI Email'],
          ['rag', 'Crash Lab'],
          ['more', 'More (3)'],
        ].map(([id, label]) => (
          <button
            key={id}
            className="tab-btn"
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => selectTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'andri' && (
        <div>
          <div className="proj-meta">
            <span className="proj-badge">Project Head · 18th / 105 CodeKada 2026</span>
            <a href="https://github.com/colkeaz/FourPoint---Andri" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <p style={{ margin: '0 0 10px', color: 'var(--muted)' }}>
            Offline mobile inventory and checkout app for sari-sari stores built with React Native,
            TypeScript, Expo, SQLite, and on-device Google ML Kit OCR.
          </p>
          <div className="subpanel" style={{ marginBottom: 0 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--cyber)' }}>
                SQLite offline ledger
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="sys-btn" type="button" onClick={runSale}>
                  Sale (-2)
                </button>
                <button className="sys-btn" type="button" onClick={runRestock}>
                  OCR Restock (+12)
                </button>
              </div>
            </div>
            <pre className="code-out">{andriLog}</pre>
          </div>
        </div>
      )}

      {tab === 'email' && (
        <div>
          <div className="proj-meta">
            <span className="proj-badge">FastAPI · asyncio · Multi-LLM Failover</span>
            <a
              href="https://github.com/colkeaz/ai-email-automation"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
          <p style={{ margin: '0 0 10px', color: 'var(--muted)' }}>
            Asynchronous Gmail workflow connecting Gemini, Groq, and OpenAI APIs with automatic
            provider failover, rate-limit cooldowns, and a FastAPI dashboard backed by SQLite audit
            logs.
          </p>
          <div className="subpanel" style={{ marginBottom: 0 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
                marginBottom: 8,
              }}
            >
              <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--cyber)' }}>
                Provider failover
              </span>
              <button
                className="sys-btn"
                type="button"
                onClick={() => {
                  setFStep((prev) => (prev + 1) % FAILOVER_STATES.length);
                  sfx.click();
                }}
              >
                {fState.btn}
              </button>
            </div>
            <div className="provider-grid">
              <div className={`prov-box ${fState.gem[0]}`}>{fState.gem[1]}</div>
              <div className={`prov-box ${fState.groq[0]}`}>{fState.groq[1]}</div>
              <div className={`prov-box ${fState.oai[0]}`}>{fState.oai[1]}</div>
            </div>
            <pre className="code-out">{fState.log}</pre>
          </div>
        </div>
      )}

      {tab === 'rag' && (
        <div>
          <div className="proj-meta">
            <span className="proj-badge">30-Question RAG Benchmark · Qwen3 4B</span>
            <span className="font-mono" style={{ color: 'var(--dim)' }}>
              Python · Ollama
            </span>
          </div>
          <p style={{ margin: '0 0 10px', color: 'var(--muted)' }}>
            Compared 3- vs. 5-passage retrieval and verified model quotations against source text.
            Rejected a prompt revision after a 12-question trial raised errors/rule violations from
            33% to 64%.
          </p>
          <div className="subpanel" style={{ marginBottom: 0 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--gold)' }}>
                {rag.summary}
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  className="sys-btn"
                  type="button"
                  aria-pressed={ragKey === 'base'}
                  onClick={() => {
                    setRagKey('base');
                    sfx.click();
                  }}
                >
                  Baseline
                </button>
                <button
                  className="sys-btn"
                  type="button"
                  aria-pressed={ragKey === 'rev'}
                  onClick={() => {
                    setRagKey('rev');
                    sfx.click();
                  }}
                >
                  Revised
                </button>
              </div>
            </div>
            <div className="rag-cells">
              {rag.cells.map((c, idx) => (
                <div
                  key={idx}
                  className={`rag-cell ${c === 'OK' ? 'ok' : c === 'ERR' ? 'err' : 'skip'}`}
                  title={`Q${idx + 1}: ${c}`}
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'more' && (
        <div>
          <div className="subpanel">
            <div className="proj-meta">
              <strong style={{ color: 'var(--ink)' }}>SSC Membership Portal</strong>
              <a
                href="https://github.com/colkeaz/membershipcardgenerator"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
              React, JavaScript, Firebase Auth, Firestore RBAC rules, Cloud Functions card signing,
              and tests for input validation, CSV parsing, and signing.
            </p>
          </div>
          <div className="subpanel">
            <div className="proj-meta">
              <strong style={{ color: 'var(--ink)' }}>Composed Image Retrieval</strong>
              <a href="https://github.com/colkeaz/CameoTask" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
              Python, PyTorch, Hugging Face Datasets, Weights &amp; Biases. Trained three multimodal
              encoders with InfoNCE loss; tracked nDCG@5 and nDCG@10.
            </p>
          </div>
          <div className="subpanel" style={{ marginBottom: 0 }}>
            <div className="proj-meta">
              <strong style={{ color: 'var(--ink)' }}>Coastal Assessment Model</strong>
              <span className="proj-badge">3rd Place · Mar 2026</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>
              Machine learning, GIS, and Sentinel-2 satellite imagery; placed third in
              BatStateU&apos;s Industry Innovation Challenge.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
