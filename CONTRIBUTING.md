# Contributing and publishing

## Corrections

Use GitHub Issues or a pull request. Identify the tab/chart, proposed correction and supporting evidence. Keep private source files and personal contact information out of issues.

## Update process

1. Fetch `main` and work on a separate branch.
2. Edit maintained files under `src/`. Chart updates belong in `src/chart-view.html`; preserve the reviewed data, eligible samples and Notes.
3. Run `npm run build`, `npm run check` and `npm test`.
4. Inspect changed chart previews and review the source/generated diff.
5. Stage an explicit file list. Confirm no workbook, raw export, archive, photograph, personal correspondence or local path is included.
6. Open a pull request and merge the authorised change. GitHub Pages serves `docs/` on `main`.
7. Check the deployment status and fetch the live report and chart view. The report URL remains https://kat-kat-m.github.io/nyc-capital-projects-analysis/.

Commit source and both generated HTML outputs together. Do not edit `docs/` independently or reintroduce the removed predictive tab as a hidden section. The classification roster and historical pilot require separate analytical review before their data are changed.

Use a GitHub no-reply commit address. Preserve third-party licence notices and attribution to public sources and team contributions. Earlier privacy-cleaned history must not be restored from an old clone.
