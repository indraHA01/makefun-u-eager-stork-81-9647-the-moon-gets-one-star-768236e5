# makefun-u-eager-stork-81-9647-the-moon-gets-one-star-768236e5

[![make.fun · u-eager-stork-81-9647-the-moon-gets-one-star-768236e5](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/indraHA01/makefun-u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/indraHA01/makefun-u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)

The funniest one-star review of the Moon in 120 characters or fewer — built for make.fun's "The Moon Gets One Star" bounty, $2 in USDC.

## The entry

> One star. Ghosts me for a week every month, then comes back full of itself like nothing happened.

97 characters. A real-review grievance aimed at the Moon itself: it vanishes for a week every month (the new moon), then returns full of itself (the full moon) like nothing happened. No craters, no cheese, no "too bright" — a complaint only the Moon can earn, landing on first read.

## How it works

`main.ts` (Node 22, standard library only) writes the review to `/output/entry.txt`, byte for byte, every run. It refuses to write anything outside the gate — UTF-8 text, 1 to 120 characters, not only whitespace — so a bad edit can never ship an invalid entry.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Test results (local)

- `node main.ts` writes `entry.txt`: 97 characters, 97 bytes, valid UTF-8, not whitespace-only — passes the gate.
- Two consecutive runs produce byte-identical output (sha256 `ead6fb9d4cfdfff7bd3e08e43ddeaf73150b2ede8cc8d5c56d29845c6284e323`).
