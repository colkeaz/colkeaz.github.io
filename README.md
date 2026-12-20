# Luke Andre V. Paala — Portfolio (`colkeaz.github.io`)

Live site: **[https://colkeaz.github.io](https://colkeaz.github.io)**

Interactive dark-blue cyber workstation portfolio (`LukeOS`) with a **1-click Recruiter View**, built with React 19, Vite 8, and automated GitHub Actions CI/CD deployment to GitHub Pages.

## Highlights

- **1-Click Recruiter View:** Instant switch from the interactive desktop to a clean, single-column editorial summary with direct links to GitHub repositories, the `FlyRank AI` assignment notebook, and the latest Resume PDF.
- **Interactive Project Workbench (`PROJECTS.exe`):** Offline SQLite ledger simulator (*Andri POS*), multi-provider 429 rate-limit failover bench (*AI Email Assistant*), and 12-question RAG evaluation matrix (*Model Crash Lab*).
- **Personal Codex (`CODEX.app`):** Modular skill polarity loadout (`Arsenal`), pixel-sprite project index (`Stack Dex`), and a 60fps Canvas timing-parry mini-game (`Chroma Parry`).
- **Live Terminal (`TERMINAL.sh`):** Interactive CLI (`help`, `neofetch`, `projects`, `skills`, `codex`, `parry`, `resume`, `recruiter`, `hire`).
- **Atmospheric Layer:** Mouse-reactive multi-layer Canvas starfield + neural constellation mesh, toggleable CRT scanlines, and optional pure Web Audio 8-bit micro-SFX.

## Local Development

```bash
npm ci
npm run dev
```

## Verification & Deployment

Every push to `main` runs `.github/workflows/deploy.yml`:
1. `npm ci`
2. `npm run lint`
3. `npm run build`
4. Automated deployment to GitHub Pages (`https://colkeaz.github.io`)
