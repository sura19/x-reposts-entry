# 10 quotes of @makefunai — makefun-x-reposts-02

[![make.fun bounty](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![Rank](https://make.fun/badge/makefun-x-reposts-02/sura19/x-reposts-entry/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![Reward](https://make.fun/badge/makefun-x-reposts-02/sura19/x-reposts-entry/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

An entry for the make.fun bounty "Repost make.fun posts on X": ten posts on X
from the public account [@Surabos19](https://x.com/Surabos19), each one a quote
of (or a direct reply to) a different post of make.fun's pool on
[@makefunai](https://x.com/makefunai), each written in its own words and
carrying make.fun and the play code `makefun-snorkel-bronze-lunar`.

The score is 2 points for each repost and each quote and 1 point for each like
all ten posts draw by the deadline; the top 50 entries share $500.

## The posts

`POSTS.json` names the ten posts, one per pool post:

| # | Answers | Post |
|---|---------|------|
| 1 | Bounty entrants | https://x.com/Surabos19/status/2126188270187163795 |
| 2 | GTA 6 clips | https://x.com/Surabos19/status/2126196613614113051 |
| 3 | Vugola, $11.2K MRR | https://x.com/Surabos19/status/2126204623757447625 |
| 4 | Best game | https://x.com/Surabos19/status/2126209450898010335 |
| 5 | Idle game, $19,513 on Steam | https://x.com/Surabos19/status/2126214855439106326 |
| 6 | Make GTA 6 | https://x.com/Surabos19/status/2126220351055216763 |
| 7 | Best game won | https://x.com/Surabos19/status/2126229855926964475 |
| 8 | Slotbound, $1.33M | https://x.com/Surabos19/status/2126239837061845342 |
| 9 | Open world, $1,666 | https://x.com/Surabos19/status/2126240139127251054 |
| 10 | AOD, Age of Dragon | https://x.com/Surabos19/status/2126246934595903545 |

All ten were posted from the one public account @Surabos19 on 27 November 2026,
between 12:36 and 16:29 WIB, and each was checked against the post it answers:
its text carries make.fun and the play code, and it quotes (or replies directly
to) the pool post named above. No engagement was bought, and no post was
reposted, quoted or liked from an account the entrant controls.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) reads `POSTS.json` from this
repository, checks it is a well-formed list of up to 15 post addresses, and
writes it unchanged to `/output/POSTS.json`, where the gate reads it. It runs
twice with byte-identical output.

## Files

- `POSTS.json` — the ten post addresses handed in
- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
