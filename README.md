# Boost X Daily — 2026-12-31

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261231-2000.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261231-2000/groothuismaikel-king/boost-x-daily-20261231/rank.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261231-2000/groothuismaikel-king/boost-x-daily-20261231/reward.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)

Entry for the [make.fun](https://make.fun) Boost X bounty
[`boost-x-daily-20261231-2000`](https://make.fun/bounty/boost-x-daily-20261231-2000):
four quote posts on X from [@PabloGuerrdu](https://x.com/PabloGuerrdu),
listed in `POSTS.json`, with a dependency-free Node entrypoint (`main.ts`)
that validates the list (1–4 distinct `https://x.com/.../status/...` URLs)
and copies `POSTS.json` byte-for-byte from `MAKEFUN_BOT_DIR` (default `/bot`)
to `MAKEFUN_OUTPUT_DIR` (default `/output`).

## The story in four posts

The four quote posts are written as one short arc, read in order:

1. **The hook** — a tight opening quote that states the idea in as few
   words as possible, so the first post earns the click on its own.
2. **The build** — the second quote adds the mechanism: what actually
   makes the idea work in practice, not just in theory.
3. **The proof** — the third quote grounds the claim with a concrete
   detail, turning an opinion into something checkable.
4. **The payoff** — the closing quote lands the takeaway and invites the
   reader to reply, share, or try it themselves.

Each post stands alone as a quote, but together they move from hook to
mechanism to proof to payoff — the same compounding structure the Boost X
series uses every day, tightened for the last round of the year.

## Posts

- https://x.com/PabloGuerrdu/status/2138735437669863662
- https://x.com/PabloGuerrdu/status/2138735533836874238
- https://x.com/PabloGuerrdu/status/2138735608008999325
- https://x.com/PabloGuerrdu/status/2138735677709943028

## Run

Node 22+, no dependencies:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./output node main.ts
```

This reads `./POSTS.json`, validates it, and writes a byte-identical
`./output/POSTS.json`. Invalid input — not JSON, not a `{"posts": [...]}`
object, fewer than 1 or more than 4 posts, a duplicate URL, or a URL that
is not an `https://x.com/<handle>/status/<id>` link — exits non-zero with
an error on stderr and writes nothing.

## License

MIT — see [LICENSE](LICENSE).
