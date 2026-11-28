// The finder: hash routes, filter wiring, rendering. The site needs no network:
// every deal is already in data.js.
//
//   #/                              the grid, filters in their default state
//   #/?q=…&category=…&store=…&discount=…&sort=…   the grid, filters applied
//   #/deal/<id>                     one deal
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { CHECKED_DAY, deals } from "./data.js";
import { DEFAULT_STATE, applyFilters, facets } from "./filters.js";
import { detailPage, listPage, missingPage, resultsHtml } from "./views.js";

const app = document.getElementById("app");
const FACETS = facets(deals);

function stateFromHash() {
  const state = { ...DEFAULT_STATE };
  const hash = location.hash.slice(1);
  if (!hash.startsWith("/?")) return state;
  const params = new URLSearchParams(hash.slice(2));
  if (params.get("q") !== null) state.q = params.get("q");
  if (params.get("category") !== null) state.category = params.get("category");
  if (params.get("store") !== null) state.store = params.get("store");
  if (params.get("discount") !== null) state.minDiscount = Number(params.get("discount")) || 0;
  if (params.get("sort") !== null) state.sort = params.get("sort");
  return state;
}

function stateToHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category !== "All") params.set("category", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.minDiscount) params.set("discount", String(state.minDiscount));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const query = params.toString();
  return query ? `#/?${query}` : "#/";
}

function renderList(state) {
  const shown = applyFilters(deals, state);
  app.innerHTML = listPage(deals, shown, state, FACETS);
  const form = document.getElementById("filters");
  // Re-render only the results block on input, so the search box never loses focus.
  form.addEventListener("input", () => {
    const data = new FormData(form);
    const next = {
      q: data.get("q") ?? "",
      category: data.get("category") ?? "All",
      store: data.get("store") ?? "All",
      minDiscount: Number(data.get("discount")) || 0,
      sort: data.get("sort") ?? "discount",
    };
    history.replaceState(null, "", stateToHash(next));
    document.getElementById("results").innerHTML = resultsHtml(deals, applyFilters(deals, next), next);
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealGrid`;
    app.innerHTML = found ? detailPage(found) : missingPage();
  } else {
    document.title = `DealGrid — Black Friday + Cyber Monday ${CHECKED_DAY}`;
    renderList(stateFromHash());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
