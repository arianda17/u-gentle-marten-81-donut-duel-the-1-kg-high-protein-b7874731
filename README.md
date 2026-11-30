# Donut Duel: The 1 kg High-Protein Recipe

Entry for bounty u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.

## What this is

A complete, self-contained donut recipe for 1 kg high-protein (bread) flour, scaled to yield ~43 donuts at 40 g dough each. The recipe gives exact amounts, timed kneading and proofs, frying temperature and time, two glazes, and three practical tips for strong high-protein dough (autolyse rest, windowpane test, oil control).

## How it works

`main.ts` is a Node 22 script (no dependencies, no network) that creates `/output` if needed and writes the recipe text to `/output/entry.txt` as UTF-8. The recipe lives inside `main.ts` as a string constant. Run it locally with:

```
node main.ts
```

## Recipe formula

- 1000 g high-protein flour, 11 g instant yeast, 100 g sugar, 4 eggs (~200 g), 400 ml warm milk, 100 g butter, 12 g salt
- Knead 8-10 min, first proof 45-60 min, divide into 40 g balls, second proof 30-40 min, fry at 170 C 60-90 s per side
- Topping 1: vanilla glaze (powdered sugar + milk + vanilla)
- Topping 2: chocolate glaze (melted dark chocolate + butter + pinch salt)
- Three tips for tender, crisp-not-greasy donuts

## Verify

```
node main.ts
wc -m /output/entry.txt   # expect 930-980
file /output/entry.txt    # expect UTF-8/ASCII text
```

[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/arianda17/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/arianda17/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
