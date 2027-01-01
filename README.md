# /pablorodz - Personal Site

> **Solutions & Product Architect profile, shipped software blueprints, and direct contact for Pablo Javier Rodríguez.**

[![Production Website](https://img.shields.io/badge/Live_Site-pablorodz.vercel.app-111114?style=for-the-badge&logo=vercel&logoColor=white)](https://pablorodz.vercel.app)
[![Release](https://img.shields.io/badge/release-v1.1.0-047857?style=for-the-badge)](CHANGELOG.md)
[![GitHub Repository](https://img.shields.io/badge/GitHub-pablorodz-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/pablojavierrodriguez/pablorodz)

[![Next.js](https://img.shields.io/badge/Next.js-16.5-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-61dafb?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-047857.svg)](LICENSE)

- **Live Production:** [https://pablorodz.vercel.app](https://pablorodz.vercel.app)
- **Source Repository:** [https://github.com/pablojavierrodriguez/pablorodz](https://github.com/pablojavierrodriguez/pablorodz)

---

## Overview

Personal portfolio and architecture profile for **Pablo Javier Rodríguez** (`Solutions & Product Architect`), built with a monochrome, mobile-first interface and only 4 runtime dependencies.

### Key Capabilities

- **Selected Work & Architecture Cases:** Interactive showcase for [`gripm`](https://github.com/pablojavierrodriguez/gripm) (`@gripm/board` + `@gripm/playbook` with localized EN/ES board screenshots and `Board`, `MCP`, and `Playbook` views), enterprise System of Record reference pattern & OSS architecture nodes, `DOM`, and `c3admin`.
- **Product X-Ray Modal:** Conceptual solution architecture layers, operational signals, core architectural decisions, declared trade-offs, and documented ADRs for `gripm`, `DOM`, and `c3admin`.
- **Experience Timeline:** Chronological career trajectory across Personal (ex Telecom Argentina) and Cablevisión - Fibertel, with scannable chronological outcome pills, an active indicator on the ongoing role, expandable role context, and 6 curated certifications aligned with the downloadable CVs.
- **Harvard 1-Page CVs (EN / ES):** Ready-to-download bilingual PDF resumes in `public/cv/` accessible from the desktop header, Hero, mobile menu dock, `Cmd+K`, and Contact.
- **Native Bilingual i18n (EN / ES):** Structured JSON dictionaries (`locales/en.json`, `locales/es.json`), SSR language negotiation via `proxy.ts` with `'en'` fallback, and instant client toggle.
- **Live Release Telemetry (`/api/live-stats`):** Real-time GitHub release and npm version lookups for public repos with 1-hour live caching, 60-second fallback TTL, `404` validation for unknown IDs, and clean fallbacks for private repos.
- **Accessibility & Command Palette:** `Cmd+K` quick actions, localized `SkipLink`, reference-counted `lockBodyScroll`, keyboard focus trapping across all dialogs and the mobile menu overlay, and `ArrowLeft`/`ArrowRight` tablist navigation.
- **Agent-Native Recruiter Access (MCP + `llms.txt`):** Zero-dependency stateless Streamable HTTP MCP server (`/mcp`, alias `/api/mcp`), `/.well-known/mcp.json`, `/llms.txt`, `/llms-full.txt`, `Accept: text/markdown` negotiation on `/`, structured JSON profile API (`/api/profile`), and 1-click *Connect AI Agent* onboarding modal.

### Connect an AI Agent / Recruiter Harness

- **Claude Code:**
  ```bash
  claude mcp add --transport http pablorodz https://pablorodz.vercel.app/mcp
  ```
- **Antigravity / Cursor / VS Code Copilot:**
  ```json
  {
    "mcpServers": {
      "pablorodz": {
        "url": "https://pablorodz.vercel.app/mcp"
      }
    }
  }
  ```
- **Direct HTTP / Any LLM:** [`/llms.txt`](https://pablorodz.vercel.app/llms.txt) · [`/llms-full.txt`](https://pablorodz.vercel.app/llms-full.txt) · [`/api/profile`](https://pablorodz.vercel.app/api/profile) · `curl -H "Accept: text/markdown" https://pablorodz.vercel.app`

---

## Tech Stack

| Layer | Technology | Details |
|---|---|---|
| **Framework** | Next.js 16.5 | App Router, Turbopack, Cache Components |
| **UI Library** | React 19.3 + TypeScript 5 | Strict typing, 4 runtime dependencies |
| **Styling** | Tailwind CSS v4 | Semantic monochrome tokens, dark & light themes |
| **Icons** | Custom inline SVG | 15 tree-shaken inline icons (`components/icons.tsx`) |
| **Typography** | IBM Plex Sans & IBM Plex Mono | Self-hosted via `next/font/google` |
| **i18n** | `locales/*.json` + `proxy.ts` | SSR header/cookie negotiation + `useSyncExternalStore` |
| **Testing & CI** | `node:test` + GitHub Actions | Zero-deps unit tests (`tests/unit.test.mjs`) + `@gripm/playbook verify` |
| **Hosting** | Vercel | Production on `main`, preview deployments on `dev` |

---

## Getting Started

### Prerequisites

- Node.js `>= 20.0.0`
- npm

### Local Development

```bash
git clone https://github.com/pablojavierrodriguez/pablorodz.git
cd pablorodz
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification & Production Build

```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
npx -y @gripm/playbook verify
```

---

## Author

**Pablo Javier Rodríguez**
*Solutions & Product Architect*

- **Website:** [https://pablorodz.vercel.app](https://pablorodz.vercel.app)
- **GitHub:** [@pablojavierrodriguez](https://github.com/pablojavierrodriguez)
- **LinkedIn:** [/in/pablojavierrodriguez](https://www.linkedin.com/in/pablojavierrodriguez)
- **Email:** [pabjrodriguez@gmail.com](mailto:pabjrodriguez@gmail.com)
- **Location:** Argentina (ART, UTC-3)

## License

Available under the [MIT License](LICENSE).
