import { useEffect, useRef, useState } from 'react';
import { ARSENAL_MODS, DEX_ENTRIES, FIELD_NOTES } from '../data/portfolio';
import { sfx } from '../utils/sfx';

function DexSprite({ kind }) {
  return (
    <svg width="48" height="48" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      {kind === 'andri' && (
        <>
          <rect x="4" y="2" width="8" height="12" fill="#0F2454" stroke="#3CC8FF" />
          <rect x="5" y="4" width="6" height="5" fill="#3CC8FF" />
          <rect x="6" y="10" width="4" height="2" fill="#E7C56D" />
        </>
      )}
      {kind === 'email' && (
        <>
          <rect x="2" y="4" width="12" height="8" fill="#0F2454" stroke="#E7C56D" />
          <rect x="3" y="5" width="2" height="2" fill="#3CC8FF" />
          <rect x="11" y="5" width="2" height="2" fill="#3CC8FF" />
          <rect x="6" y="8" width="4" height="2" fill="#5EEAD4" />
        </>
      )}
      {kind === 'rag' && (
        <>
          <rect x="3" y="3" width="4" height="4" fill="#5EEAD4" />
          <rect x="9" y="3" width="4" height="4" fill="#FDA4AF" />
          <rect x="3" y="9" width="4" height="4" fill="#FDA4AF" />
          <rect x="9" y="9" width="4" height="4" fill="#3CC8FF" />
        </>
      )}
      {kind === 'ssc' && (
        <>
          <rect x="2" y="3" width="12" height="10" fill="#0F2454" stroke="#5EEAD4" />
          <rect x="4" y="5" width="3" height="3" fill="#E7C56D" />
          <rect x="8" y="6" width="4" height="1" fill="#EEF5FF" />
          <rect x="8" y="8" width="4" height="1" fill="#3CC8FF" />
        </>
      )}
      {kind === 'cameo' && (
        <>
          <rect x="2" y="3" width="5" height="10" fill="#1B4FD8" />
          <rect x="9" y="3" width="5" height="10" fill="#3CC8FF" />
          <rect x="6" y="7" width="4" height="2" fill="#E7C56D" />
        </>
      )}
      {kind === 'coastal' && (
        <>
          <rect x="2" y="9" width="12" height="5" fill="#1B4FD8" />
          <rect x="2" y="7" width="12" height="2" fill="#3CC8FF" />
          <rect x="6" y="2" width="4" height="3" fill="#E7C56D" />
        </>
      )}
    </svg>
  );
}

function ChromaParry() {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    running: false,
    radius: 84,
    speed: 1.65,
    streak: 0,
    best: 0,
    flashColor: null,
    flashAlpha: 0,
    rafId: 0,
  });

  const [running, setRunning] = useState(false);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [status, setStatus] = useState({ text: 'Ready', color: 'var(--ok)' });

  function drawFrame() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const st = stateRef.current;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(28, 56, 112, 0.35)';
    ctx.lineWidth = 1;
    for (let x = 20; x < canvas.width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 20; y < canvas.height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = '#3cc8ff';
    ctx.lineWidth = 2;
    ctx.strokeRect(-18, -18, 36, 36);
    ctx.fillStyle = 'rgba(60, 200, 255, 0.14)';
    ctx.fillRect(-18, -18, 36, 36);
    ctx.restore();

    if (st.running) {
      st.radius -= st.speed;
      if (st.radius <= 6) {
        st.streak = 0;
        setStreak(0);
        setStatus({ text: 'Missed', color: 'var(--bad)' });
        st.flashColor = '#fda4af';
        st.flashAlpha = 0.42;
        sfx.parryMiss();
        st.radius = 84;
        st.speed = 1.65;
      }
      const inWindow = st.radius <= 33 && st.radius >= 18;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(4, st.radius), 0, Math.PI * 2);
      ctx.strokeStyle = inWindow ? '#e7c56d' : 'rgba(231, 197, 109, 0.65)';
      ctx.lineWidth = inWindow ? 4 : 2;
      ctx.stroke();
    } else {
      ctx.fillStyle = '#84a4d6';
      ctx.font = "12px 'IBM Plex Mono', monospace";
      ctx.textAlign = 'center';
      ctx.fillText('Press Start or SPACE', cx, cy + 56);
    }

    if (st.flashAlpha > 0.01) {
      ctx.fillStyle = st.flashColor;
      ctx.globalAlpha = st.flashAlpha;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 1;
      st.flashAlpha *= 0.85;
    }

    if (st.running) {
      st.rafId = requestAnimationFrame(drawFrame);
    }
  }

  function startLoop() {
    const st = stateRef.current;
    st.running = true;
    st.radius = 84;
    st.speed = 1.65;
    setRunning(true);
    setStatus({ text: 'Watch the ring', color: 'var(--cyber)' });
    cancelAnimationFrame(st.rafId);
    drawFrame();
  }

  function stopLoop() {
    const st = stateRef.current;
    st.running = false;
    setRunning(false);
    cancelAnimationFrame(st.rafId);
    drawFrame();
  }

  function attemptParry() {
    const st = stateRef.current;
    if (!st.running) {
      startLoop();
      return;
    }
    if (st.radius <= 34 && st.radius >= 17) {
      st.streak += 1;
      if (st.streak > st.best) st.best = st.streak;
      setStreak(st.streak);
      setBest(st.best);
      const perfect = st.radius <= 29 && st.radius >= 21;
      setStatus({ text: perfect ? 'PERFECT PARRY' : 'PARRIED', color: 'var(--ok)' });
      st.flashColor = '#e7c56d';
      st.flashAlpha = 0.35;
      sfx.parryPerfect();
      st.radius = 86;
      st.speed = Math.min(3.4, 1.65 + st.streak * 0.22);
    } else {
      st.streak = 0;
      setStreak(0);
      setStatus({ text: st.radius > 34 ? 'Too early' : 'Too late', color: 'var(--bad)' });
      st.flashColor = '#fda4af';
      st.flashAlpha = 0.4;
      sfx.parryMiss();
      st.radius = 84;
      st.speed = 1.65;
    }
  }

  useEffect(() => {
    const st = stateRef.current;
    drawFrame();
    function onKey(e) {
      if (e.code === 'Space' && st.running && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        attemptParry();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(st.rafId);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="parry-arena">
        <div className="font-pixel" style={{ fontSize: '0.84rem', color: 'var(--gold)', marginBottom: 4 }}>
          CHROMA PARRY
        </div>
        <div style={{ fontSize: '0.84rem', color: 'var(--muted)', marginBottom: 8 }}>
          Press <strong>SPACE</strong> or click <strong>PARRY</strong> when the gold ring meets the diamond.
        </div>
        <div className="parry-hud">
          <span>
            Streak: <strong style={{ color: 'var(--gold)' }}>{streak}</strong>
          </span>
          <span>
            Best: <strong style={{ color: 'var(--cyber)' }}>{best}</strong>
          </span>
          <span>
            <strong style={{ color: status.color }}>{status.text}</strong>
          </span>
        </div>
        <div className="parry-canvas-wrap">
          <canvas ref={canvasRef} className="parry-canvas" width="380" height="170" />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          <button className="btn-px btn-px--gold" type="button" onClick={attemptParry}>
            PARRY [SPACE]
          </button>
          <button
            className="btn-px btn-px--ghost"
            type="button"
            onClick={() => {
              if (running) stopLoop();
              else startLoop();
              sfx.click();
            }}
          >
            {running ? 'Stop' : 'Start'}
          </button>
        </div>
      </div>

      <div className="subpanel" style={{ marginTop: 14, marginBottom: 0 }}>
        <strong className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--cyber)' }}>
          FIELD NOTES
        </strong>
        <div className="field-tags">
          {FIELD_NOTES.map((item) => (
            <span key={item} className="field-tag">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CodexApp({ activeTab, onTabChange }) {
  const [loadout, setLoadout] = useState('all');
  const [dexIdx, setDexIdx] = useState(0);

  const activeMods = ARSENAL_MODS.filter((m) => loadout === 'all' || m.tr.includes(loadout));
  const totalDrain = activeMods.reduce((sum, m) => sum + m.drain, 0);
  const dex = DEX_ENTRIES[dexIdx];

  return (
    <>
      <div className="tab-row" role="tablist" aria-label="Codex modules">
        {[
          ['arsenal', 'Arsenal'],
          ['dex', 'Stack Dex'],
          ['parry', 'Chroma Parry'],
        ].map(([id, label]) => (
          <button
            key={id}
            className="tab-btn gold-tab"
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            onClick={() => {
              onTabChange(id);
              sfx.click();
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'arsenal' && (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div>
              <strong
                className="font-mono"
                style={{ color: 'var(--gold)', fontSize: '0.82rem', display: 'block' }}
              >
                ARSENAL // CONFIG {loadout.toUpperCase()}
              </strong>
              <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--dim)' }}>
                Active mods: {activeMods.length}/{ARSENAL_MODS.length} · Drain: {totalDrain}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {[
                ['all', 'All'],
                ['swe', 'SWE Config'],
                ['ai', 'AI Config'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  className="sys-btn"
                  type="button"
                  aria-pressed={loadout === id}
                  onClick={() => {
                    setLoadout(id);
                    sfx.click();
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mod-grid">
            {ARSENAL_MODS.map((m) => {
              const match = loadout === 'all' || m.tr.includes(loadout);
              const cls = [
                'wf-mod',
                m.gold ? 'is-gold' : '',
                loadout !== 'all' && match ? 'is-active' : '',
                loadout !== 'all' && !match ? 'is-dim' : '',
              ]
                .filter(Boolean)
                .join(' ');
              return (
                <div key={m.name} className={cls}>
                  <div className="wf-mod-head">
                    <span>{m.pol}</span>
                    <span>{m.drain}</span>
                  </div>
                  <div className="wf-mod-name">{m.name}</div>
                  <div className="wf-mod-rank">
                    {Array.from({ length: m.pips }).map((_, idx) => (
                      <span key={idx} className="wf-pip" />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'dex' && (
        <div className="dex-layout">
          <div className="dex-list" role="listbox" aria-label="Stack Dex entries">
            {DEX_ENTRIES.map((entry, idx) => (
              <button
                key={entry.num}
                className="dex-item"
                type="button"
                role="option"
                aria-selected={idx === dexIdx}
                onClick={() => {
                  setDexIdx(idx);
                  sfx.dex();
                }}
              >
                <span>
                  {entry.num} {entry.name}
                </span>
                <span>&gt;</span>
              </button>
            ))}
          </div>

          <div className="dex-card">
            <div className="dex-top">
              <div className="dex-sprite">
                <DexSprite kind={dex.sprite} />
              </div>
              <div>
                <div className="font-pixel" style={{ fontSize: '0.9rem', color: 'var(--ink)' }}>
                  {dex.num} {dex.name}
                </div>
                <div className="dex-types">
                  {dex.types.map((t) => (
                    <span key={t} className="dex-type">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: '0.86rem', color: 'var(--muted)' }}>
              {dex.note}
            </p>
            <div className="stat-bars">
              {dex.stats.map(([lbl, val]) => (
                <div key={lbl} className="stat-row">
                  <span>{lbl}</span>
                  <div className="stat-track">
                    <div className="stat-fill" style={{ width: `${val}%` }} />
                  </div>
                  <span style={{ color: 'var(--cyber)' }}>{val}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12 }}>
              {dex.repo ? (
                <a
                  href={dex.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono"
                  style={{ fontSize: '0.8rem' }}
                >
                  GitHub &rarr;
                </a>
              ) : (
                <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--gold)' }}>
                  {dex.badge}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'parry' && <ChromaParry />}
    </>
  );
}
