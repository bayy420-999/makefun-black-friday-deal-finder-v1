# DealGrid — Black Friday deal finder, variant 1 (dense deal grid)

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/bayy420-999/makefun-black-friday-deal-finder-v1/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/bayy420-999/makefun-black-friday-deal-finder-v1/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A dense Black Friday + Cyber Monday deal finder: 45 real deals, each read live on
its store's own product page on Nov 28, 2026, shown in a tight five-column grid.
Every card carries the product, the store, the sale price, the store's own usual
price, the discount, a link to the store and the time the price was checked — plus
an honest verdict (NEW LOW / STRONG PRICE / ROUTINE SALE) with the evidence behind
it. Search and filters by category, store and discount all work; the grid sorts by
biggest discount, biggest saving, best verdict, or price.

## The deals

45 deals across 11 categories and 6 stores (Best Buy, Dyson, Target, KitchenAid,
SharkNinja, Garmin), $10,311.51 of total savings, deepest cut 66.7%. Every price
in `app/data.js` was verified against the research file: sale price, usual price,
discount arithmetic and the store URL all match the live check.

## Run it

```sh
# Serve the static site
node serve.ts
# then open http://localhost:8080

# Hand it in (writes /output: app/, screenshots/, dossier.json)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` is a Node 22 program (standard library only). `app/` is plain static
files with no build step and no network: ES modules, one CSS file, system fonts.
