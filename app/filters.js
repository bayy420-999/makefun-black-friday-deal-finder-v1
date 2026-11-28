// Filter + sort state and logic. Pure functions over the deal list — no DOM here,
// so the same rules drive the list view, the result count and the screenshot routes.

import { verdictRank } from "./verdict.js";

export const DEFAULT_STATE = {
  q: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  sort: "discount",
};

export const SORTS = [
  { value: "discount", label: "Biggest discount" },
  { value: "saving", label: "Biggest saving $" },
  { value: "verdict", label: "Best verdict first" },
  { value: "low", label: "Lowest price" },
  { value: "high", label: "Highest price" },
];

export const DISCOUNT_STEPS = [
  { value: 0, label: "Any discount" },
  { value: 30, label: "30%+ off" },
  { value: 40, label: "40%+ off" },
  { value: 50, label: "50%+ off" },
];

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  const shown = deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (d.pct < state.minDiscount) return false;
    if (q !== "" && !`${d.title} ${d.brand} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const sorted = [...shown];
  if (state.sort === "discount") sorted.sort((a, b) => b.pct - a.pct || b.was - b.price - (a.was - a.price));
  if (state.sort === "saving") sorted.sort((a, b) => b.was - b.price - (a.was - a.price));
  if (state.sort === "verdict") sorted.sort((a, b) => verdictRank(a.verdict) - verdictRank(b.verdict) || b.pct - a.pct);
  if (state.sort === "low") sorted.sort((a, b) => a.price - b.price);
  if (state.sort === "high") sorted.sort((a, b) => b.price - a.price);
  return sorted;
}

export function facets(deals) {
  const categories = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  return { categories, stores };
}
