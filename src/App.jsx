import { useEffect, useRef, useState } from 'react';
import CodexApp from './components/CodexApp';
import OsWindow from './components/OsWindow';
import ProjectsApp from './components/ProjectsApp';
import RecruiterView from './components/RecruiterView';
import StarfieldCanvas from './components/StarfieldCanvas';
import TerminalApp from './components/TerminalApp';
import { EXPERIENCE, PROFILE } from './data/portfolio';
import { setSfxEnabled, sfx } from './utils/sfx';

const INITIAL_WINDOWS = {
  readme: { open: true, z: 30 },
  projects: { open: true, z: 25 },
  exp: { open: false, z: 26 },
  codex: { open: false, z: 35 },
  term: { open: false, z: 32 },
};

function getInitialProjectsPos() {
  if (typeof window === 'undefined' || window.innerWidth <= 900) {
    return { top: 52, left: 556 };
  }
  const avail = window.innerWidth - 140;
  return avail < 1130
    ? { top: 78, left: Math.max(36, avail - 570) }
    : { top: 52, left: 556 };
}

export default function App() {
  const [booted, setBooted] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      return reduced || sessionStorage.getItem('lukeos_booted') === '1';
    } catch {
      return reduced;
    }
  });
  const [bootPct, setBootPct] = useState(0);
  const [crtOn, setCrtOn] = useState(true);
  const [sfxOn, setSfxOn] = useState(false);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [clock, setClock] = useState('--:--');
  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [focusedId, setFocusedId] = useState('readme');
  const topZRef = useRef(40);
  const [codexTab, setCodexTab] = useState('arsenal');
  const [copied, setCopied] = useState(false);

  // BIOS boot timer (fast + skippable)
  useEffect(() => {
    if (booted) return undefined;
    const iv = setInterval(() => {
      setBootPct((p) => {
        const next = Math.min(100, p + 25);
        if (next >= 100) {
          clearInterval(iv);
          setTimeout(() => {
            setBooted(true);
            try {
              sessionStorage.setItem('lukeos_booted', '1');
            } catch {
              // ignore storage errors
            }
          }, 200);
        }
        return next;
      });
    }, 140);

    function onKey(e) {
      if (e.key === 'Escape') {
        clearInterval(iv);
        setBooted(true);
        try {
          sessionStorage.setItem('lukeos_booted', '1');
        } catch {
          // ignore
        }
      }
    }
    window.addEventListener('keydown', onKey);
    return () => {
      clearInterval(iv);
      window.removeEventListener('keydown', onKey);
    };
  }, [booted]);

  // Clock
  useEffect(() => {
    function tick() {
      setClock(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }
    tick();
    const iv = setInterval(tick, 15000);
    return () => clearInterval(iv);
  }, []);

  // CRT body class
  useEffect(() => {
    document.body.classList.toggle('crt-on', crtOn);
  }, [crtOn]);

  function skipBoot() {
    setBooted(true);
    try {
      sessionStorage.setItem('lukeos_booted', '1');
    } catch {
      // ignore
    }
  }

  function focusWin(id) {
    topZRef.current += 1;
    const next = topZRef.current;
    setWindows((w) => ({ ...w, [id]: { ...w[id], z: next } }));
    setFocusedId(id);
  }

  function openWin(id) {
    if (recruiterMode) setRecruiterMode(false);
    topZRef.current += 1;
    const next = topZRef.current;
    setWindows((w) => ({ ...w, [id]: { open: true, z: next } }));
    setFocusedId(id);
    sfx.open();
  }

  function closeWin(id) {
    setWindows((w) => ({ ...w, [id]: { ...w[id], open: false } }));
    if (focusedId === id) setFocusedId('');
    sfx.close();
  }

  function openCodex(tab = 'arsenal') {
    setCodexTab(tab);
    openWin('codex');
  }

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

  const projectsPos = getInitialProjectsPos();

  return (
    <>
      <StarfieldCanvas />
      <div className="crt-vignette" aria-hidden="true" />

      {!booted && (
        <div className="boot-screen" role="dialog" aria-label="LukeOS startup">
          <div className="boot-inner">
            <div className="boot-head">
              <span>LUKE.OS // BIOS 2.6</span>
              <button className="sys-btn" type="button" onClick={skipBoot}>
                Skip [ESC]
              </button>
            </div>
            <pre className="boot-lines">
              {'POST: BatStateU BS-CS // Batangas, PH\n' +
                'MOUNT: /exp/flyrank_ai .............. [OK]\n' +
                'MOUNT: /work/andri_pos_ocr .......... [OK]\n' +
                'MOUNT: /work/ai_email_failover ...... [OK]\n' +
                'MOUNT: /codex/arsenal_dex_parry ..... [OK]\n' +
                'BOOT: Starting desktop...'}
            </pre>
            <div className="boot-bar">
              <div className="boot-fill" style={{ width: `${bootPct}%` }} />
            </div>
          </div>
        </div>
      )}

      <header className="topbar">
        <div className="topbar-left">
          <div className="os-brand">
            <svg width="20" height="20" viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true">
              <rect width="14" height="14" fill="#091531" />
              <rect x="0" y="0" width="14" height="1" fill="#3CC8FF" />
              <rect x="0" y="13" width="14" height="1" fill="#E7C56D" />
              <rect x="0" y="0" width="1" height="14" fill="#3CC8FF" />
              <rect x="13" y="0" width="1" height="14" fill="#E7C56D" />
              <rect x="3" y="3" width="1" height="7" fill="#EEF5FF" />
              <rect x="3" y="9" width="3" height="1" fill="#EEF5FF" />
              <rect x="8" y="3" width="1" height="7" fill="#3CC8FF" />
              <rect x="9" y="3" width="2" height="1" fill="#3CC8FF" />
              <rect x="10" y="4" width="1" height="2" fill="#3CC8FF" />
              <rect x="9" y="6" width="2" height="1" fill="#3CC8FF" />
            </svg>
            LUKE<span className="gold">.OS</span>
          </div>
          <span className="status-pill">
            <span className="px-dot" />
            Open: May/June 2027 SWE &amp; AI Intern
          </span>
        </div>

        <div className="topbar-right">
          <button
            className="sys-btn"
            id="crtToggle"
            type="button"
            aria-pressed={crtOn}
            onClick={() => {
              setCrtOn((v) => !v);
              sfx.click();
            }}
          >
            CRT: {crtOn ? 'On' : 'Off'}
          </button>
          <button
            className="sys-btn"
            id="sfxToggle"
            type="button"
            aria-pressed={sfxOn}
            onClick={() => {
              const next = !sfxOn;
              setSfxOn(next);
              setSfxEnabled(next);
            }}
          >
            SFX: {sfxOn ? 'On' : 'Off'}
          </button>
          <button
            className="sys-btn sys-btn--recruiter"
            id="recruiterToggle"
            type="button"
            aria-pressed={recruiterMode}
            onClick={() => {
              setRecruiterMode((v) => !v);
              window.scrollTo({ top: 0 });
              sfx.click();
            }}
          >
            {recruiterMode ? 'Back to LukeOS' : 'Recruiter View'}
          </button>
          <span className="sys-clock">{clock}</span>
        </div>
      </header>

      {recruiterMode ? (
        <RecruiterView />
      ) : (
        <>
          <div className="os-stage">
            <nav className="desktop-icons" aria-label="Desktop applications">
              <button
                className={`desk-icon${windows.readme.open ? ' is-active' : ''}`}
                type="button"
                onClick={() => openWin('readme')}
              >
                <svg width="34" height="34" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
                  <rect x="2" y="1" width="10" height="14" fill="#0B1B40" stroke="#3CC8FF" strokeWidth="1" />
                  <rect x="10" y="1" width="3" height="3" fill="#E7C56D" />
                  <rect x="4" y="5" width="6" height="1" fill="#EEF5FF" />
                  <rect x="4" y="8" width="6" height="1" fill="#84A4D6" />
                  <rect x="4" y="11" width="4" height="1" fill="#3CC8FF" />
                </svg>
                <span className="desk-icon-label">README.sys</span>
              </button>

              <button
                className={`desk-icon${windows.projects.open ? ' is-active' : ''}`}
                type="button"
                onClick={() => openWin('projects')}
              >
                <svg width="34" height="34" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
                  <rect x="1" y="3" width="14" height="11" fill="#0B1B40" stroke="#3CC8FF" strokeWidth="1" />
                  <rect x="1" y="2" width="6" height="2" fill="#3CC8FF" />
                  <rect x="4" y="7" width="3" height="3" fill="#E7C56D" />
                  <rect x="9" y="7" width="4" height="1" fill="#EEF5FF" />
                  <rect x="9" y="9" width="3" height="1" fill="#84A4D6" />
                </svg>
                <span className="desk-icon-label">PROJECTS.exe</span>
              </button>

              <button
                className={`desk-icon${windows.exp.open ? ' is-active' : ''}`}
                type="button"
                onClick={() => openWin('exp')}
              >
                <svg width="34" height="34" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
                  <rect x="2" y="2" width="12" height="12" fill="#0B1B40" stroke="#5EEAD4" strokeWidth="1" />
                  <rect x="4" y="10" width="2" height="2" fill="#3CC8FF" />
                  <rect x="7" y="7" width="2" height="5" fill="#5EEAD4" />
                  <rect x="10" y="4" width="2" height="8" fill="#E7C56D" />
                </svg>
                <span className="desk-icon-label">FLYRANK.log</span>
              </button>

              <button
                className={`desk-icon${windows.codex.open ? ' is-active' : ''}`}
                type="button"
                onClick={() => openCodex('arsenal')}
              >
                <svg width="34" height="34" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
                  <rect x="2" y="2" width="12" height="12" fill="#0E1E47" stroke="#E7C56D" strokeWidth="1" />
                  <rect x="7" y="4" width="2" height="2" fill="#E7C56D" />
                  <rect x="5" y="6" width="6" height="4" fill="#3CC8FF" />
                  <rect x="7" y="7" width="2" height="2" fill="#040B1C" />
                  <rect x="7" y="10" width="2" height="2" fill="#E7C56D" />
                </svg>
                <span className="desk-icon-label">CODEX.app</span>
              </button>

              <button
                className={`desk-icon${windows.term.open ? ' is-active' : ''}`}
                type="button"
                onClick={() => openWin('term')}
              >
                <svg width="34" height="34" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
                  <rect x="1" y="2" width="14" height="12" fill="#040B1C" stroke="#3CC8FF" strokeWidth="1" />
                  <rect x="3" y="5" width="1" height="1" fill="#5EEAD4" />
                  <rect x="4" y="6" width="1" height="1" fill="#5EEAD4" />
                  <rect x="5" y="7" width="1" height="1" fill="#5EEAD4" />
                  <rect x="4" y="8" width="1" height="1" fill="#5EEAD4" />
                  <rect x="3" y="9" width="1" height="1" fill="#5EEAD4" />
                  <rect x="7" y="9" width="4" height="1" fill="#E7C56D" />
                </svg>
                <span className="desk-icon-label">TERMINAL.sh</span>
              </button>
            </nav>

            <main className="window-layer">
              {windows.readme.open && (
                <OsWindow
                  id="win-readme"
                  title="README.sys"
                  tag="// dossier"
                  initialPos={{ top: 14, left: 12 }}
                  width={520}
                  zIndex={windows.readme.z}
                  focused={focusedId === 'readme'}
                  onFocus={() => focusWin('readme')}
                  onClose={() => closeWin('readme')}
                >
                  <div className="hero-dossier-head">
                    <div className="avatar-frame">
                      <svg width="58" height="58" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
                        <rect width="16" height="16" fill="#040B1C" />
                        <rect x="4" y="2" width="8" height="2" fill="#1B4FD8" />
                        <rect x="3" y="4" width="10" height="5" fill="#0F2454" />
                        <rect x="4" y="5" width="8" height="2" fill="#3CC8FF" />
                        <rect x="5" y="5" width="2" height="1" fill="#EEF5FF" />
                        <rect x="9" y="5" width="2" height="1" fill="#EEF5FF" />
                        <rect x="5" y="9" width="6" height="1" fill="#E7C56D" />
                        <rect x="3" y="10" width="10" height="4" fill="#132D66" />
                        <rect x="7" y="10" width="2" height="3" fill="#E7C56D" />
                      </svg>
                    </div>
                    <div>
                      <h1 className="dossier-name">{PROFILE.name}</h1>
                      <p className="dossier-sub">
                        BS Computer Science (BatStateU &apos;28) · ML Intern @ FlyRank AI
                      </p>
                    </div>
                  </div>

                  <p className="dossier-bio">{PROFILE.bio}</p>

                  <div className="kv-strip">
                    <div className="kv-box">
                      <small>Standing</small>
                      <strong>{PROFILE.standing}</strong>
                    </div>
                    <div className="kv-box">
                      <small>Competitions</small>
                      <strong>{PROFILE.awards}</strong>
                    </div>
                    <div className="kv-box">
                      <small>Availability</small>
                      <strong>{PROFILE.availability}</strong>
                    </div>
                  </div>

                  <div className="action-cluster">
                    <a
                      className="btn-px"
                      href={PROFILE.resumePdf}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Resume PDF
                    </a>
                    <button
                      className="btn-px btn-px--gold"
                      type="button"
                      onClick={() => openCodex('arsenal')}
                    >
                      Open Codex
                    </button>
                    <button className="btn-px btn-px--ghost" type="button" onClick={copyEmail}>
                      {copied ? 'Copied!' : 'Copy email'}
                    </button>
                  </div>

                  <div className="quick-links">
                    <a href={PROFILE.github} target="_blank" rel="noreferrer">
                      github.com/colkeaz
                    </a>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                      linkedin.com/in/lukeandrepaala
                    </a>
                    <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                  </div>
                </OsWindow>
              )}

              {windows.projects.open && (
                <OsWindow
                  id="win-projects"
                  title="PROJECTS.exe"
                  tag="// workbench"
                  initialPos={projectsPos}
                  width={570}
                  zIndex={windows.projects.z}
                  focused={focusedId === 'projects'}
                  onFocus={() => focusWin('projects')}
                  onClose={() => closeWin('projects')}
                >
                  <ProjectsApp />
                </OsWindow>
              )}

              {windows.exp.open && (
                <OsWindow
                  id="win-exp"
                  title="FLYRANK.log"
                  tag="// internship"
                  initialPos={{ top: 90, left: 210 }}
                  width={580}
                  zIndex={windows.exp.z}
                  focused={focusedId === 'exp'}
                  onFocus={() => focusWin('exp')}
                  onClose={() => closeWin('exp')}
                >
                  <div className="proj-meta">
                    <strong style={{ fontSize: '1.1rem', color: 'var(--ink)' }}>
                      {EXPERIENCE.company} — {EXPERIENCE.role}
                    </strong>
                    <span className="font-mono" style={{ color: 'var(--cyber)' }}>
                      {EXPERIENCE.period}
                    </span>
                  </div>
                  <div className="kv-strip">
                    {EXPERIENCE.metrics.map((m) => (
                      <div key={m.label} className="kv-box">
                        <small>{m.label}</small>
                        <strong style={m.gold ? { color: 'var(--gold)' } : undefined}>
                          {m.value}
                        </strong>
                      </div>
                    ))}
                  </div>
                  <ul
                    style={{
                      margin: '0 0 14px',
                      paddingLeft: 18,
                      color: 'var(--muted)',
                      display: 'grid',
                      gap: 8,
                    }}
                  >
                    {EXPERIENCE.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <a
                    className="btn-px btn-px--ghost"
                    href={EXPERIENCE.notebookUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Assignment Notebook
                  </a>
                </OsWindow>
              )}

              {windows.codex.open && (
                <OsWindow
                  id="win-codex"
                  title="CODEX.app"
                  tag="// arsenal · dex · parry"
                  initialPos={{ top: 40, left: 260 }}
                  width={650}
                  zIndex={windows.codex.z}
                  focused={focusedId === 'codex'}
                  gold
                  onFocus={() => focusWin('codex')}
                  onClose={() => closeWin('codex')}
                >
                  <CodexApp activeTab={codexTab} onTabChange={setCodexTab} />
                </OsWindow>
              )}

              {windows.term.open && (
                <OsWindow
                  id="win-term"
                  title="TERMINAL.sh"
                  tag="// tty1"
                  initialPos={{ top: 130, left: 160 }}
                  width={560}
                  zIndex={windows.term.z}
                  focused={focusedId === 'term'}
                  onFocus={() => focusWin('term')}
                  onClose={() => closeWin('term')}
                >
                  <TerminalApp
                    onOpenCodex={openCodex}
                    onSetRecruiter={(v) => setRecruiterMode(v)}
                  />
                </OsWindow>
              )}
            </main>
          </div>

          <nav className="dock" aria-label="Window dock">
            {[
              ['readme', 'README.sys'],
              ['projects', 'PROJECTS.exe'],
              ['exp', 'FLYRANK.log'],
              ['codex', 'CODEX.app'],
              ['term', 'TERMINAL.sh'],
            ].map(([id, label]) => (
              <button
                key={id}
                className={`dock-btn${windows[id].open ? ' is-open' : ''}`}
                type="button"
                onClick={() => openWin(id)}
              >
                {label}
              </button>
            ))}
            <a
              className="dock-btn"
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--gold)', borderColor: 'var(--gold)' }}
            >
              Resume.pdf
            </a>
          </nav>
        </>
      )}
    </>
  );
}
