[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/Hendr1010/x-reposts-02-entry/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/Hendr1010/x-reposts-02-entry/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

# x-reposts-02-entry

Entry for [makefun-x-reposts-02](https://make.fun/bounty/makefun-x-reposts-02): get the most reposts and likes on make.fun's newest X posts. $500 shared by the top 50.

## The entry

Up to 15 posts from one public X account, **@hendhend_ai**, each quoting or directly replying to a different post of [@makefunai](https://x.com/makefunai)'s pool (posts with id >= 2125053632605196760). Every post carries make.fun / @makefunai and the play code `makefun-organ-sky-blade` in its own words.

Score: 2 points per repost, 2 per quote, 1 per like, summed over all posts, as read by the house through FxTwitter at the deadline (Sat 28 Nov 2026, 14:30 WIB). Views and replies don't count. No bought, botted, or coordinated engagement — ever.

## The program

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json` from the repository root, validates it is `{"posts": [...]}` with 1–15 `https://x.com/<handle>/status/<id>` addresses, and writes the exact same bytes to `/output/POSTS.json`. Nothing it writes is scored — the posts are the entry.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Posts

Listed in [`POSTS.json`](POSTS.json) — replaced with the real post addresses once they are live on X.
