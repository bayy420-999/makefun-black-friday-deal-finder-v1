// Formatting helpers: money, percents, check times, HTML escaping. One job only.

export const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const saveAmount = (d) => d.was - d.price;

export const pctText = (d) => `${d.pct % 1 === 0 ? d.pct.toFixed(0) : d.pct.toFixed(1)}% off`;

// "Nov 28, 09:56 UTC" — short, fits on a card.
export const checkedShort = (iso) => {
  const d = new Date(iso);
  const mon = d.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
  const day = d.getUTCDate();
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${mon} ${day}, ${hh}:${mm} UTC`;
};

// "Nov 28, 2026, 09:56 UTC" — full form for the detail page.
export const checkedLong = (iso) => {
  const d = new Date(iso);
  const mon = d.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
  const day = d.getUTCDate();
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${mon} ${day}, 2026, ${hh}:${mm} UTC`;
};
