# Data provenance and coverage

## Source records

The report combines the supplied classification roster with NYC capital-project MCP records covering project/schedule detail, budget/spend history, schedule history and fiscal-year finance. Reporting observations span May 2023–May 2026 across ten reports. Publication on 8 December 2026 does not imply a new upstream refresh.

The main roster contains 3,618 PIDs: 2,300 Infrastructure and 1,318 Public Building. Of the Infrastructure typologies, 2,253 are assigned and 47 remain unassigned. Chart samples differ according to the dates, classifications and funding links needed by each calculation.

## December chart snapshot

The public chart view is exported from the reviewed Infrastructure presentation, including the teammate's final budget update. The snapshot retains displayed figures, Notes and interactive budget controls. It does not copy the private Excel workbooks or raw exports. Its source and output are `src/chart-view.html` and `docs/charts.html`.

The retained report payloads support classification, typology and historical/reference views. No replacement classification roster or historical workbook was introduced. The predictive tab, predictive runtime modules and model-result payloads are removed from this release; previous commits are not rewritten.

## Historical data

The Historical Data tab retains the earlier workbook-based pilot: 24 reports from September 2013 to January 2023, 1,012 legacy identifiers and 7,230 observations. It is an all-project-type source with a stated above-$25m admission basis, not a reviewed Infrastructure roster. Legacy PIDs require identity checks against names and funding references before joining to current PIDs. Provisional classification, duplicate and completion checks remain explicit in that tab.

## Public/private boundary

Published: the HTML report, chart snapshot, required embedded project/chart values, maintained source, tests and documentation. The HTML is more detailed than a screenshot because it supports search and Notes.

Not published: Excel workbooks, raw CSV/TSV or database exports, audit ZIPs, private correspondence, local backups, site-visit photos or local computer paths. The ignore rules and release check prohibit these source-file types. Only an explicit reviewed file list is staged.

The public build reconstructs the saved presentation, not the original MCP retrieval, data joins or model fitting. Classification remains a reviewed analytical decision, not a fact established solely by MCP access or AI assistance.
