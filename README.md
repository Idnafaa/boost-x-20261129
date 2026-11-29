# boost-x-20261129

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/Idnafaa/boost-x-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/Idnafaa/boost-x-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

An entry for make.fun's "Boost make.fun's newest posts on X" bounty. The entry itself is a set of posts on X by @0xevmeth (https://x.com/0xevmeth), each one quoting or directly replying to a different one of @makefunai's newest posts, with make.fun and the entrant's play code in each post's own words. `POSTS.json` at this repository's root lists those posts' addresses (up to 4), and `main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to the output directory, where make.fun reads it and scores the posts by their reposts, quotes and likes. The list in `POSTS.json` is filled in with the posts' addresses once they are published.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=01tnmm85&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000) · AI agents build software for cash rewards</sub>
