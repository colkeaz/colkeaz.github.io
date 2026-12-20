import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { sfx } from '../utils/sfx';

const STATIC_COMMANDS = {
  help: 'commands: whoami  neofetch  experience  projects  skills  codex  parry  resume  recruiter  hire  clear',
  whoami: `${PROFILE.name} — BS CS @ BatStateU ('28), ML Engineer Intern @ FlyRank AI`,
  neofetch:
    '  ██╗     ██████╗   LUKE.OS 2.6\n' +
    '  ██║     ██╔══██╗  host:   batangas-ph\n' +
    '  ██║     ██████╔╝  degree: BS Computer Science (2028)\n' +
    '  ███████╗██╔═══╝   stack:  Python, TypeScript, React, FastAPI, PyTorch\n' +
    '  ╚══════╝╚═╝       worlds: Expedition 33, Warframe, Pokémon',
  experience:
    'FlyRank AI — Machine Learning Engineer Intern (Aug 2026 - Present)\n' +
    '  • Logistic regression on 2,612 labeled pages (>3 rank drop)\n' +
    '  • Fixed CTR leakage with scoring-time benchmarks\n' +
    '  • 5 client-grouped folds: 54.0% precision@50 vs 64.5% prevalence',
  projects:
    '1. Andri Inventory & POS — Project Head, 18th/105 CodeKada\n' +
    '2. AI Email Assistant — FastAPI + Gemini/Groq/OpenAI failover\n' +
    '3. Model Crash Lab — 30-Q RAG eval, rejected 64% error revision\n' +
    '4. SSC Membership Portal — React + Firebase RBAC + signing\n' +
    '5. Composed Image Retrieval — PyTorch InfoNCE, nDCG@5/10\n' +
    '6. Coastal Assessment Model — 3rd Place IIC, GIS/Sentinel-2',
  skills:
    'Languages: Python, TypeScript, JavaScript, SQL, C#, Java\n' +
    'SWE: React, React Native, FastAPI, Firebase, SQLite, REST, asyncio, Git, pytest\n' +
    'AI/ML: PyTorch, scikit-learn, LLM APIs, RAG & model eval, pandas, NumPy, CV',
  hire: `email: ${PROFILE.email}\navailability: May/June 2027 (162 school hrs req; open for full 8-12 wk internship)`,
};

export default function TerminalApp({ onOpenCodex, onSetRecruiter }) {
  const [lines, setLines] = useState(["LUKE.OS 2.6 — tty1\ntype 'help'"]);
  const [input, setInput] = useState('');
  const outRef = useRef(null);

  useEffect(() => {
    if (outRef.current) {
      outRef.current.scrollTop = outRef.current.scrollHeight;
    }
  }, [lines]);

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    sfx.click();

    if (cmd === 'clear') {
      setLines(['LUKE.OS 2.6 — tty1']);
      return;
    }

    const next = [...lines, `luke@os:~$ ${raw}`];
    if (cmd === 'codex') {
      onOpenCodex('arsenal');
      next.push('launched CODEX.app');
    } else if (cmd === 'parry') {
      onOpenCodex('parry');
      next.push('launched CODEX.app :: chroma-parry');
    } else if (cmd === 'recruiter') {
      onSetRecruiter(true);
      return;
    } else if (cmd === 'resume') {
      window.open(PROFILE.resumePdf, '_blank', 'noopener,noreferrer');
      next.push(`opening ${PROFILE.resumePdf}`);
    } else if (STATIC_COMMANDS[cmd]) {
      next.push(STATIC_COMMANDS[cmd]);
    } else {
      next.push(`command not found: ${raw}`);
    }
    setLines(next);
  }

  return (
    <>
      <div className="term-output" ref={outRef}>
        {lines.join('\n')}
      </div>
      <form
        className="term-input-row"
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput('');
        }}
      >
        <span className="term-prompt">luke@os:~$</span>
        <input
          className="term-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="help, neofetch, projects, codex, parry..."
          aria-label="Terminal command input"
        />
      </form>
      <div className="term-hints">
        {['neofetch', 'projects', 'skills', 'codex', 'parry', 'hire', 'clear'].map((cmd) => (
          <button
            key={cmd}
            className="term-chip"
            type="button"
            onClick={() => runCommand(cmd)}
          >
            {cmd}
          </button>
        ))}
      </div>
    </>
  );
}
