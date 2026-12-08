# NYC Capital Projects Analysis

An interactive report of NYC capital-project classifications, Infrastructure typologies, budgets and schedules.

**[Open the report](https://kat-kat-m.github.io/nyc-capital-projects-analysis/)** · [Open the latest charts](https://kat-kat-m.github.io/nyc-capital-projects-analysis/charts.html?view=overview)

## Current publication · 8 December 2026

The report retains **3,618 master PIDs: 2,300 Infrastructure and 1,318 Public Building**. Its current reporting window is May 2023–May 2026, across ten reporting periods. Each chart states its own eligible sample; this is a presentation update, not a fresh source-data download.

The seven tabs are Classification Model, Infrastructure Typology, Infrastructure Overview, Budget Analysis, Schedule Analysis, Historical Data and Data Definitions. **Predictive Analysis has been removed from this release**, including its runtime scripts and embedded model-result payloads.

Overview, Budget and Schedule now use the reviewed Infrastructure presentation charts. This includes the teammate's five final budget charts, the revised schedule callouts, row-relative delay-reason highlights and updated Key Findings. The historical-data pilot remains separate from the current roster and analysis.

A PID identifies a schedule. A financial record is identified by managing agency and FMS ID; the links can be many-to-many. Counts and financial totals require different aggregation rules. A forecast moving later is not proof of final lateness against an approved original deadline.

## Build and check

Requires Node.js 22 or later:

```sh
npm ci
npm run build
npm run check
npm test
```

GitHub Pages serves `docs/` on `main`. `docs/index.html` is the report and `docs/charts.html` provides the isolated interactive chart views. Open the report over a local web server when testing embedded charts; the chart file can also be opened on its own.

## Documentation

- [Architecture](ARCHITECTURE.md): source, chart integration and build.
- [Methodology](METHODOLOGY.md): units, samples and chart definitions.
- [Data provenance](DATA_PROVENANCE.md): coverage and publication boundaries.
- [Contributing](CONTRIBUTING.md): editing, validation and release.
- [Release notes](CHANGELOG.md): current update.
- [Third-party notices](THIRD_PARTY_NOTICES.md): library attribution.

This is collaborative analysis of public records. Private workbooks, raw exports, audit archives, correspondence, local backups and site-visit photographs are not included in this release.
