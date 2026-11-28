# Black Friday Ledger

[![Black Friday deal finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/xb1jaa/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/xb1jaa/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard)

A Black Friday deal finder with 34 real deals from Best Buy, Walmart, Target
and Amazon — each checked on Sat 28 Nov 2026, with its sale price, usual
price, store link, check time and an honest verdict: a new low, a strong
price, or a routine sale.

## What it does

- Search and filters by category, store, discount and verdict, plus sorting
  (best deals first, biggest discount, price, name)
- Every card shows the product, store, sale price, usual price, discount, a
  link to the product at the store, when the price was checked and where it
  was read
- A detail page per deal with the full evidence and a cross-store comparison
  where the same product is cheaper elsewhere
- Works as plain static files under `app/` with no network request, on
  desktop and on a phone

## How the deals were checked

Every price was read on 28 Nov 2026 from the store's own product or search
page, or from a deals roundup that names the store. The source is named on
each card. Best Buy lists a "comparable value" rather than a proven earlier
sale price, and the site says so. Nothing here is invented, and nothing is a
price from an earlier sale.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` into the output directory and
writes `dossier.json` with the vendored make.fun library.
