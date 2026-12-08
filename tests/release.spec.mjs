/** Test saved report navigation and chart interactions without a browser. */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { JSDOM } from "jsdom";
import { Script } from "node:vm";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
async function open(file, search = "") {
  const source = await readFile(path.join(root, "docs", file), "utf8");
  const dom = new JSDOM(source, {
    runScripts: "outside-only",
    pretendToBeVisual: true,
    url:
      "https://kat-kat-m.github.io/nyc-capital-projects-analysis/" +
      file +
      search,
  });
  const w = dom.window;
  w.matchMedia = () => ({ matches: true, addEventListener() {} });
  w.IntersectionObserver = class {
    observe() {}
    unobserve() {}
  };
  w.ResizeObserver = class {
    observe() {}
    unobserve() {}
  };
  w.HTMLElement.prototype.scrollIntoView = function () {};
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  w.SVGElement.prototype.getBBox = function () {
    return { x: 0, y: 0, width: 100, height: 20 };
  };
  for (const script of w.document.querySelectorAll("script"))
    if (script.type !== "application/json")
      new Script(script.textContent).runInContext(dom.getInternalVMContext());
  return dom;
}
const report = await open("index.html");
try {
  const w = report.window,
    d = w.document;
  assert.equal(d.querySelectorAll("[role=tab]").length, 7);
  for (const id of ["tab-predictive", "panel-predictive", "rolling-model-data"])
    assert(!d.getElementById(id));
  for (const tab of [
    "classification",
    "typologies",
    "overview",
    "pid-budget",
    "schedule",
    "historical",
    "definitions",
  ]) {
    d.getElementById("tab-" + tab).click();
    assert.equal(d.getElementById("panel-" + tab).hidden, false, tab);
  }
  for (const view of ["overview", "budget", "schedule"])
    assert.match(
      d.querySelector(`iframe[data-view="${view}"]`).getAttribute("src"),
      new RegExp("view=" + view),
    );
  d.getElementById("tab-classification").click();
  const search = d.getElementById("search");
  search.value = "PID 595";
  search.dispatchEvent(new w.Event("input", { bubbles: true }));
  assert.equal(d.querySelectorAll("#projectTableBody tr").length, 1);
  assert.match(
    d.getElementById("projectTableBody").textContent,
    /Oakwood Beach/,
  );
  d.getElementById("search-clear").click();
  assert.match(d.getElementById("resultCount").textContent, /3,618/);
  d.getElementById("tab-typologies").click();
  const filter = d.getElementById("ty-filter");
  filter.value = "review";
  filter.dispatchEvent(new w.Event("change", { bubbles: true }));
  assert.match(
    d.getElementById("ty-count").textContent,
    /47 Infrastructure PIDs match/,
  );
  d.getElementById("tab-historical").click();
  assert.equal(
    d.querySelectorAll("#historical-coverage-chart .historical-bar").length,
    24,
  );
} finally {
  report.window.close();
}
for (const view of ["overview", "budget", "schedule"]) {
  const dom = await open("charts.html", "?view=" + view);
  try {
    const d = dom.window.document,
      shown = [...d.querySelectorAll("section.snap")].filter((s) => !s.hidden);
    assert.equal(shown.length, { overview: 11, budget: 5, schedule: 7 }[view]);
    assert(!d.querySelector("image"), "No photos in public chart export");
    assert.match(
      d.getElementById("pipeline-chart").textContent,
      /19 in May 2023/,
    );
    assert.match(d.getElementById("combined-duration").textContent, /223/);
    assert.match(
      d.getElementById("key-findings").textContent,
      /Delay reasons differ by typology/,
    );
    assert.equal(d.querySelectorAll("#c1 svg").length, 1);
    d.querySelector('#tabs3 button[data-t="t"]').click();
    assert.equal(d.querySelectorAll("#c3t .r").length, 12);
    assert.match(d.getElementById("construction-coverage").textContent, /287/);
    d.getElementById("exbtn").click();
    assert.equal(d.getElementById("expop").hidden, false);
    assert.match(d.getElementById("expop").textContent, /Red Hook/);
    d.querySelector("#expop .x").click();
    assert(d.getElementById("expop").hidden);
    for (const b of d.querySelectorAll("#seg button")) {
      b.click();
      assert(d.querySelectorAll("#c5 path").length > 0);
    }
    const cells = [...d.querySelectorAll("#a-14 svg rect")].filter(
      (r) => r.getAttribute("height") === "25",
    );
    assert.equal(cells.length, 105);
    const rows = new Map();
    for (const cell of cells) {
      const y = cell.getAttribute("y");
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push(cell);
    }
    assert.equal(rows.size, 15);
    for (const row of rows.values()) {
      const max = Math.max(
        ...row.map((r) => Number(r.nextElementSibling.textContent)),
      );
      for (const cell of row)
        assert.equal(
          cell.getAttribute("fill") === "#F28E2B",
          Number(cell.nextElementSibling.textContent) === max && max > 0,
        );
    }
  } finally {
    dom.window.close();
  }
}
console.log(
  "Seven tabs, roster searches, historical coverage, chart views, budget controls and per-row highlights passed.",
);

// D3 timer handles are not needed after all isolated DOMs have closed.
process.exit(0);
