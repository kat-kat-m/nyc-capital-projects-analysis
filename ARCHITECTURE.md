# Report architecture

## Maintained files

| Path                                                     | Responsibility                                                                   |
| -------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `src/report.html`                                        | Report shell, classification/typology tables, historical content and definitions |
| `src/manifest.json`                                      | Script, style and retained dataset order                                         |
| `src/styles/report.css`                                  | Report-shell styling                                                             |
| `src/js/shared.js`, `classification.js`, `typologies.js` | Search, filtering and roster views                                               |
| `src/js/charts.js`                                       | Retained shared chart helpers                                                    |
| `src/js/historical.js`                                   | Historical coverage chart                                                        |
| `src/js/navigation.js`                                   | Seven-tab navigation and chart-frame loading/height messages                     |
| `src/chart-view.html`                                    | Reviewed December chart snapshot, scoped styles, D3 data and interactions        |
| `src/vendor/`                                            | D3 and licence                                                                   |
| `scripts/build.mjs`                                      | Assemble the report and copy the chart view                                      |
| `scripts/check.mjs`                                      | Syntax, build currency, counts and publication checks                            |
| `tests/release.spec.mjs`                                 | DOM tests of tabs, searches, chart views and interactions                        |
| `docs/index.html`, `docs/charts.html`                    | Generated GitHub Pages outputs                                                   |

## Chart integration

The Overview, Budget and Schedule panels load `charts.html?view=overview`, `?view=budget` and `?view=schedule`. The isolated document preserves the reviewed charts' styles, units, notes and interactive controls without leaking its styles or identifiers into the report tables. Each panel offers a separate-window link. Chart frames load on first use and send height messages; the parent validates origin and source window before resizing.

The December export contains 11 overview/findings slides, five budget slides and seven schedule slides. It includes no title/divider photos or source workbooks. The chart data remain saved values; exporting does not query the MCP or recalculate the analysis.

## Build and data

The builder preserves three report payloads from the existing generated report: `projectData`, `typologyData` and `descriptive-data`. It assembles maintained scripts/styles in manifest order and copies `src/chart-view.html` to `docs/charts.html`. Both generated outputs must be committed with their source.

Predictive scripts and the `additional-prediction-data` and `rolling-model-data` payloads are no longer part of the release. Old predictive hash links fall back to Overview. Predictive analysis is not moved into another tab.

`npm run check` confirms both outputs are current. `npm test` exercises actual DOM interactions and compares expected chart samples; it is not an upstream data audit or browser pixel test. Review rendered SVG previews for layout and readability.
