// HTML for every page, built from the deal data. Every deal value is escaped
// before it goes into the page. Cards carry all seven fields the finder promises:
// product, store, sale price, usual price, discount, store link and check time.

import { checkedLong, checkedShort, escapeHtml, pctText, saveAmount, usd } from "./format.js";
import { DISCOUNT_STEPS, SORTS } from "./filters.js";
import { VERDICTS } from "./verdict.js";

function option(value, label, current) {
  return `<option value="${escapeHtml(value)}"${String(value) === String(current) ? " selected" : ""}>${escapeHtml(label)}</option>`;
}

export function filterBar(state, facets) {
  return `<form class="filters" id="filters" onsubmit="return false">
  <label class="search">Search
    <input type="search" name="q" value="${escapeHtml(state.q)}" placeholder="TV, headphones, LEGO…" autocomplete="off">
  </label>
  <label>Category
    <select name="category">
      ${option("All", "All categories", state.category)}
      ${facets.categories.map((c) => option(c, c, state.category)).join("")}
    </select>
  </label>
  <label>Store
    <select name="store">
      ${option("All", "All stores", state.store)}
      ${facets.stores.map((s) => option(s, s, state.store)).join("")}
    </select>
  </label>
  <label>Discount
    <select name="discount">
      ${DISCOUNT_STEPS.map((s) => option(s.value, s.label, state.minDiscount)).join("")}
    </select>
  </label>
  <label>Sort
    <select name="sort">
      ${SORTS.map((s) => option(s.value, s.label, state.sort)).join("")}
    </select>
  </label>
</form>`;
}

export function statsStrip(deals) {
  const total = deals.reduce((a, d) => a + saveAmount(d), 0);
  const deepest = Math.max(...deals.map((d) => d.pct));
  const halfOff = deals.filter((d) => d.pct >= 50).length;
  const newLows = deals.filter((d) => d.verdict === "NEW LOW").length;
  return `<p class="stats"><strong>${deals.length} deals</strong> checked today
  · <strong>${usd(total)}</strong> total savings
  · deepest cut <strong>${deepest}%</strong>
  · <strong>${halfOff}</strong> deals at 50%+ off
  · <strong>${newLows}</strong> all-time lows
  · all prices read on the store's own page, Nov 28, 2026</p>`;
}

export function card(d) {
  const v = VERDICTS[d.verdict];
  return `<article class="card">
  <div class="card-top">
    <span class="badge">-${pctText(d).replace(" off", "")}</span>
    <span class="verdict ${v.css}">${v.label}</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escapeHtml(d.title)}</a></h3>
  <p class="card-meta"><strong>${escapeHtml(d.store)}</strong> · ${escapeHtml(d.category)}</p>
  <p class="card-price"><span class="sale">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="save-inline">Save ${usd(saveAmount(d))}</span></p>
  <p class="card-foot"><span class="checked">Checked ${checkedShort(d.checked)}</span>
  <a class="storelink" href="${escapeHtml(d.url)}" rel="noopener">View at ${escapeHtml(d.store)} ↗</a></p>
</article>`;
}

export function resultsHtml(deals, shown, state) {
  const count =
    shown.length === deals.length
      ? `Showing all <strong>${shown.length}</strong> deals`
      : `Showing <strong>${shown.length}</strong> of ${deals.length} deals`;
  return `<p class="count">${count} · sorted by ${escapeHtml(SORTS.find((s) => s.value === state.sort).label.toLowerCase())}</p>
${shown.length === 0
    ? `<p class="empty">No deal matches those filters. <a href="#/">Clear the filters</a> to see all ${deals.length} deals.</p>`
    : `<div class="grid">${shown.map(card).join("")}</div>`}`;
}

export function listPage(deals, shown, state, facets) {
  return `${statsStrip(deals)}
${filterBar(state, facets)}
<div id="results">${resultsHtml(deals, shown, state)}</div>`;
}

export function detailPage(d) {
  const v = VERDICTS[d.verdict];
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<h1 class="deal-title">${escapeHtml(d.title)}</h1>
<p class="deal-meta"><strong>${escapeHtml(d.store)}</strong> · ${escapeHtml(d.category)} · ${escapeHtml(d.brand)}</p>
<div class="deal-box">
  <p class="deal-price"><span class="sale big">${usd(d.price)}</span>
  <s class="was big">${usd(d.was)}</s>
  <span class="badge big">-${pctText(d).replace(" off", "")}</span></p>
  <p class="deal-save">You save ${usd(saveAmount(d))} off the store's usual price.</p>
  <p><a class="storebtn" href="${escapeHtml(d.url)}" rel="noopener">View it at ${escapeHtml(d.store)} ↗</a></p>
</div>
<div class="verdict-box ${v.css}">
  <p><strong>${v.label}</strong> — ${escapeHtml(v.meaning)}</p>
  <p class="evidence">Evidence: ${escapeHtml(d.evidence)}</p>
</div>
<dl class="facts">
  <dt>Store</dt><dd>${escapeHtml(d.store)}</dd>
  <dt>Category</dt><dd>${escapeHtml(d.category)}</dd>
  <dt>Sale price</dt><dd>${usd(d.price)}</dd>
  <dt>Usual price</dt><dd>${usd(d.was)} (${pctText(d)})</dd>
  <dt>Price checked</dt><dd>${checkedLong(d.checked)}</dd>
  <dt>Read in</dt><dd>${escapeHtml(d.source)}</dd>
</dl>
${d.note ? `<p class="deal-note">Note: ${escapeHtml(d.note)}</p>` : ""}
<p class="back"><a href="#/">&larr; Back to all deals</a></p>`;
}

export function missingPage() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
