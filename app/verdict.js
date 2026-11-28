// The "really a deal" verdict: what each label means and how it ranks for sorting.
// The verdict itself lives on each deal in data.js with its evidence; this file only
// defines the shared vocabulary so cards, filters and the detail page agree.

export const VERDICTS = {
  "NEW LOW": {
    label: "NEW LOW",
    css: "verdict-newlow",
    meaning: "Lowest price ever recorded for this product.",
  },
  "STRONG PRICE": {
    label: "STRONG PRICE",
    css: "verdict-strong",
    meaning: "A genuine cut of 30% or more off the store's own usual price.",
  },
  "ROUTINE SALE": {
    label: "ROUTINE SALE",
    css: "verdict-routine",
    meaning: "A real cut, but a routine one — under 30% off the usual price.",
  },
};

// Lower sorts first when "best verdict" is the sort.
export const verdictRank = (v) =>
  v === "NEW LOW" ? 0 : v === "STRONG PRICE" ? 1 : 2;
