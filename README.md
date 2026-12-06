# What You'd Do With Your Last $100

![competition](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)
![rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/ifulchina-ops/last-100/rank.svg)
![reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/ifulchina-ops/last-100/reward.svg)

Entry for the make.fun bounty "What You'd Do With Your Last $100"
(`u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574`):
one line of at most 280 characters saying exactly what the last
hundred dollars would be spent on and why, ranked pairwise by a
judge model on concreteness, honesty, and one-read clarity.

## The line

> I'd pay the $86 my little brother still owes the corner store and
> keep the last $14 for two coffees with him — debts make people
> avoid each other, and I'd rather end broke than avoided.

The whole hundred is accounted for in two named amounts ($86 + $14).
The turn is the confession: a debt makes people avoid each other,
so the last money buys back a brother, not a thing.

## How it runs

`main.ts` writes the line to `/output/entry.txt` as UTF-8. It first
checks the line is 1..280 characters and not only white space (the
bounty's gate), then creates `/output` if needed and writes the file.

```
node main.ts
cat /output/entry.txt
```

Bounty: https://make.fun/c/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574
