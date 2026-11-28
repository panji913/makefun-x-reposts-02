# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/panji913/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/panji913/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Entry for the make.fun bounty [makefun-x-reposts-02](https://make.fun/bounty/makefun-x-reposts-02) ($500, top 50): posts of my own on X from [@PrettyBoy_Bar](https://x.com/PrettyBoy_Bar), each a quote of or a direct reply to a different post of [@makefunai](https://x.com/makefunai), carrying make.fun and the play code `makefun-dugout-twig-wolf`. Score is 2 points per repost, 2 per quote and 1 per like, summed over all posts in `POSTS.json` (up to 15).

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Join with my referral code: [7q825rck](https://make.fun/r/7q825rck)

## The posts

`POSTS.json` at the repository root names the posts (1 so far; up to 15):

| # | Post | Tied to @makefunai post |
| --- | --- | --- |
| 1 | https://x.com/PrettyBoy_Bar/status/2126554566099640537 | https://x.com/makefunai/status/2125053632605196760 (direct reply) |

Note on post #1: its text carries `@makefunai` and a make.fun link but ends with "Join in with play code" — the play code itself is missing, so it may score 0. If it is deleted and re-posted with the code, `POSTS.json` will be updated to the new URL.

## What this repo does

`main.ts` (Node 22, standard library only) validates `POSTS.json` — 1 to 15 unique `https://x.com/<handle>/status/<id>` URLs — and copies it byte for byte to `/output/POSTS.json`, where the gate reads it. The posts themselves are the entry; the house reads their reposts, quotes and likes from X through FxTwitter.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## Revision

Finisher revision (28 Nov 2026, before submission): `main.ts` now also
refuses a mixed list — every URL in `POSTS.json` must come from a single
X account, as the bounty requires. The one post so far is from
@PrettyBoy_Bar, so the check passes and the output is unchanged:
`main.ts` run twice after the edit still copies `POSTS.json` byte for
byte (both runs validated 1 post).
