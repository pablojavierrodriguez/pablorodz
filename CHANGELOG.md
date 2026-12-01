# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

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
