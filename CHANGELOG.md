# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [1.2.0] - 2026-12-30

Mobile-first UX hardening, modal accessibility, live-stats resilience, zero-deps tests, and project ADRs in X-Ray.

### Added

- Zero-dependency unit tests (`tests/unit.test.mjs` via `node:test`) covering
  `lockBodyScroll` reference counting and `/api/live-stats` validation,
  fallback TTL, and CDN `Cache-Control` headers.
- GitHub Actions CI workflow (`.github/workflows/ci.yml`) running `tsc`, `lint`,
  `npm test`, `npm run build`, and `npx -y @gripm/playbook verify`.
- Documented project ADRs and declared architectural trade-offs inside
  `ProductXRayModal` for `gripm`, `DOM`, and `c3admin`.
- Localized English screenshot (`public/images/projects/gripm-board-en.png`)
  with English board and demo cards served automatically when locale is `en`.
- `CV (PDF)` download button and minimal `LinkedIn` / `GitHub` links inside the
  mobile navigation overlay dock.

### Changed

- Experience timeline redesigned as scannable chronological outcome pills
  (`2026 -> 2025 -> 2024`) with concise mobile labels, active ongoing indicator
  on the current role, CTO process scope pill for `2016 - 2019`, expandable
  role context, zero company duplication, and 6 core certifications aligned 1:1
  with both downloadable CVs.
- Unified section 02 naming to `Experience` / `Experiencia` across navigation,
  headings, and `CommandPalette`.
- Added `Remote`, `ES/EN`, and `Argentina (UTC-3)` to Hero and Contact metadata,
  and marked the `IBM MAS` / `SAP S/4HANA` card explicitly as `Reference pattern`.
- Compressed `public/images/pablo-portrait-dark.jpg` from 627 KB to 16 KB,
  pruned 25 unused icons from `components/icons.tsx`, removed dead fields from
  `lib/content.ts`, and cleaned personal links from JSON-LD `sameAs`.

### Fixed

- Mobile navigation redesigned with minimal borderless chrome (`/pablorodz` +
  `ES/EN` + menu) and a full-viewport overlay rendered outside `<header>` with
  overlay collision guards (`open-palette`, `open-xray`, `open-specs`).
- Unified `24px` (`px-6`) horizontal rhythm, `100svh` mobile hero cover,
  compact mobile footer spacing, and zero wrapping/truncation at `360px` in EN
  and ES.
- 100% WCAG 2.2 SC 2.5.8 / Apple HIG `44x44px` touch targets, M3 `>= 8dp`
  button spacing, and `>= 12px` mobile typography across primary and secondary
  interactive states (`MCP`/`Playbook`, `Credentials`, `X-Ray`, `Site Specs`).
- Removed broken public GitHub link (404) on the private `DOM` card (replaced
  with `Private · MIT soon`) and stopped public 404 GitHub API queries for
  private repos (`dom`, `c3admin`).
- Hardened `/api/live-stats`: `404` for unknown `?id=`, 60-second TTL for
  failed upstream lookups in memory and CDN `Cache-Control` (both single-item
  and aggregate endpoints), `clearTimeout` in `finally`, and single-item
  fallback shape preserved on `catch`.
- Excluded `images/` and `cv/` from `proxy.ts` matcher so static assets and PDFs
  never receive `Set-Cookie: lang=...`.
- Reference-counted `lockBodyScroll` (`lib/modal-utils.ts`) to eliminate
  `overflow: hidden` race conditions between overlays and modals, fixed desktop
  initial focus in `ProductXRayModal`, added `Tab`/`Shift+Tab` focus traps,
  prevented mid-row clipping in `CommandPalette` (`tabIndex={-1}` +
  `aria-autocomplete="list"`), inherited pointer cursor on interactive `<p>`
  children, and added `ArrowLeft`/`ArrowRight` tablist keyboard navigation.
- Fully localized `SkipLink`, mobile dock labels, `SiteSpecsModal`,
  `ThemeToggle`, and aligned `LanguageProvider` SSR/navigator fallback to `'en'`.
- Resolved transitive devDependency `npm audit` vulnerabilities (`0` remaining).

## [1.1.0] - 2026-12-29

Monochrome Solutions & Product Architect redesign with live portfolio telemetry.

### Added

- Monochrome dark/light design system built on IBM Plex Sans & Mono with
  zero external icon libraries.
- Interactive `SelectedWorkSection` featuring `gripm` (`Board`, `MCP`,
  `Playbook`), enterprise System of Record / OSS architecture nodes, `DOM`, and
  `c3admin`.
- `ProductXRayModal` blueprint and engineering signals modal for `gripm`,
  `DOM`, and `c3admin`.
- Live release telemetry via `/api/live-stats` (GitHub releases & npm latest
  versions with 1h cache and graceful fallbacks) surfaced in cards and
  `SiteSpecsModal`.
- Harvard 1-page downloadable CVs in English and Spanish (`public/cv/`).
- Structured `locales/en.json` and `locales/es.json` i18n dictionaries.
- Minimal console signature (`ConsoleEasterEgg`).

## [1.0.0] - 2026-12-01

First production release: a profile summary and a way to get in touch.

### Added

- Bilingual ES/EN experience timeline with the six roles from the 2026 CV,
  each outcome metric folded into the role that produced it.
- Three business-stage cards and four one-line engineering/product principles.
- Collapsible technical spec sheet per system, keyboard accessible, closed by
  default.
- Contact section, command palette, and live telemetry bar.

### Changed

- Scope narrowed to profile summary plus contact; copy trimmed across sections.
- Education reflects the completed Advertising degree only. The suspended
  Systems Engineering program is mentioned as partial studies.
- Home page HTML is ~20% smaller after folding the enterprise cases into the
  experience timeline.

### Removed

- Enterprise impact case cards and the interactive "Delta Operacional" panel.
- Unused dependencies (`@base-ui/react`, `class-variance-authority`, `cn`,
  `shadcn`, `playwright`) and the orphaned `components.json`.

### Fixed

- Snapshot card footer no longer clipped on 393px viewports.
- Stale role titles and dates in the hero snapshot.
