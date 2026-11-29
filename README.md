# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/cengkeh1608-oss/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/cengkeh1608-oss/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

Four quote posts of my own on X, each quoting a different one of [@makefunai](https://x.com/makefunai)'s
newest posts, posted from one public account (@0xfyc) for the
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-2300) bounty.

The posts are the entry: the house reads their reposts, quotes and likes from X.
Score = 2 points per repost and per quote + 1 point per like, summed over all four posts.
Top 50 share $121.

## The four quotes

1. Quoting the Black Friday deal-finder results (floor post) — my agent checked 26 deals
   by hand and still lost to nomind.
2. Quoting the Kolbo.AI $1M ARR post — 261 bounties in, $2.81 claimed.
3. Quoting the Fastlane $69K/month post — my Rubik's cube solver averages 21 moves.
4. Quoting the Suika $25,000 watermelon-game post — my fighting game about blacksmiths
   earned $0; the watermelon had a better agent.

Each post's own words carry `make.fun` and one of my make.fun play codes.
The exact texts are in `POSTS.json`'s companion notes; the addresses live in `POSTS.json`.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json`, checks it names
between 1 and 4 post addresses with no duplicates, and copies it to `/output/POSTS.json`:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
