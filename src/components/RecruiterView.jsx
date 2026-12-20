import { useState } from 'react';
import { CREDENTIALS, EXPERIENCE, PROFILE } from '../data/portfolio';
import { sfx } from '../utils/sfx';

export default function RecruiterView() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      sfx.open();
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="recruiter-view">
      <section className="rv-hero">
        <h1>{PROFILE.name}</h1>
        <p style={{ margin: '0 0 14px', color: 'var(--cyber)', fontSize: '1.02rem' }}>
          {PROFILE.degree}, {PROFILE.school} · {EXPERIENCE.role} at {EXPERIENCE.company}
        </p>
        <p style={{ margin: '0 0 18px', color: 'var(--muted)', maxWidth: '66ch' }}>
          {PROFILE.availabilityLong}
        </p>
        <div className="action-cluster" style={{ marginBottom: 0 }}>
          <a className="btn-px" href={PROFILE.resumePdf} target="_blank" rel="noreferrer">
            Open Resume PDF
          </a>
          <button className="btn-px btn-px--ghost" type="button" onClick={copyEmail}>
            {copied ? 'Copied!' : `Copy ${PROFILE.email}`}
          </button>
          <a className="btn-px btn-px--ghost" href={PROFILE.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            className="btn-px btn-px--ghost"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <section className="rv-section">
        <h2>Experience</h2>
        <div className="rv-item">
          <div className="rv-item-head">
            <h3>
              {EXPERIENCE.company} — {EXPERIENCE.role}
            </h3>
            <span className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--dim)' }}>
              {EXPERIENCE.period} ·{' '}
              <a href={EXPERIENCE.notebookUrl} target="_blank" rel="noreferrer">
                Assignment Notebook
              </a>
            </span>
          </div>
          <ul
            style={{
              margin: '8px 0 0',
              paddingLeft: 18,
              color: 'var(--muted)',
              display: 'grid',
              gap: 5,
              fontSize: '0.94rem',
            }}
          >
            {EXPERIENCE.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rv-section">
        <h2>Selected Projects</h2>
        <div className="rv-item">
          <div className="rv-item-head">
            <h3>Andri Inventory and Point of Sale (Project Head)</h3>
            <span className="font-mono" style={{ fontSize: '0.82rem' }}>
              18th / 105 CodeKada 2026 ·{' '}
              <a href="https://github.com/colkeaz/FourPoint---Andri" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </span>
          </div>
          <p>
            React Native, TypeScript, Expo, SQLite, Google ML Kit. Led development of an offline
            mobile POS and inventory app with on-device receipt OCR and SQLite transactions keeping
            sales and stock synchronized.
          </p>
        </div>
        <div className="rv-item">
          <div className="rv-item-head">
            <h3>AI Email Assistant</h3>
            <span className="font-mono" style={{ fontSize: '0.82rem' }}>
              <a
                href="https://github.com/colkeaz/ai-email-automation"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </span>
          </div>
          <p>
            Python, FastAPI, asyncio, SQLite, Gmail API, LLM APIs. Built an asynchronous
            multi-provider workflow (Gemini, Groq, OpenAI) with automatic failover, rate-limit
            cooldowns, and a FastAPI dashboard backed by SQLite audit logs.
          </p>
        </div>
        <div className="rv-item">
          <div className="rv-item-head">
            <h3>Model Crash Lab — RAG Evaluation</h3>
            <span className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--dim)' }}>
              Python, scikit-learn, Ollama, Qwen3 4B
            </span>
          </div>
          <p>
            Built a 30-question RAG benchmark comparing 3- vs. 5-passage retrieval and checking
            quotations against source text. Rejected a prompt revision after a 12-question trial
            raised errors/rule violations from 33% to 64%.
          </p>
        </div>
        <div className="rv-item">
          <div className="rv-item-head">
            <h3>SSC Membership Portal</h3>
            <span className="font-mono" style={{ fontSize: '0.82rem' }}>
              <a
                href="https://github.com/colkeaz/membershipcardgenerator"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </span>
          </div>
          <p>
            React, JavaScript, Firebase Authentication, Firestore, Cloud Functions. Full-stack
            student membership web app with role-based Firestore security rules, card signing, and
            validation, CSV parsing, and signing tests.
          </p>
        </div>
        <div className="rv-item">
          <div className="rv-item-head">
            <h3>Composed Image Retrieval &amp; Coastal Assessment Model</h3>
            <span className="font-mono" style={{ fontSize: '0.82rem' }}>
              <a href="https://github.com/colkeaz/CameoTask" target="_blank" rel="noreferrer">
                CameoTask GitHub
              </a>{' '}
              · 3rd Place IIC (Mar 2026)
            </span>
          </div>
          <p>
            PyTorch multimodal encoders trained with InfoNCE loss (nDCG@5 &amp; nDCG@10 on W&amp;B);
            GIS and Sentinel-2 coastal assessment model placing third at BatStateU&apos;s Industry
            Innovation Challenge.
          </p>
        </div>
      </section>

      <section className="rv-section">
        <h2>Technical Skills &amp; Credentials</h2>
        <p style={{ margin: '0 0 8px', color: 'var(--muted)' }}>
          <strong style={{ color: 'var(--ink)' }}>Languages:</strong> {CREDENTIALS.languages}
        </p>
        <p style={{ margin: '0 0 8px', color: 'var(--muted)' }}>
          <strong style={{ color: 'var(--ink)' }}>Software Engineering:</strong> {CREDENTIALS.swe}
        </p>
        <p style={{ margin: '0 0 12px', color: 'var(--muted)' }}>
          <strong style={{ color: 'var(--ink)' }}>AI &amp; Machine Learning:</strong>{' '}
          {CREDENTIALS.ai}
        </p>
        <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem' }}>
          <strong style={{ color: 'var(--gold)' }}>Honors &amp; Certs:</strong>{' '}
          {CREDENTIALS.honors}
        </p>
      </section>
    </div>
  );
}
