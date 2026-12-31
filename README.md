# Boost X Daily 20261231

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261231-2000.svg)](https://make.fun/competitions/boost-x-daily-20261231-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261231-2000/groothuismaikel-king/boost-x-daily-20261231/rank.svg)](https://make.fun/competitions/boost-x-daily-20261231-2000)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261231-2000/groothuismaikel-king/boost-x-daily-20261231/reward.svg)](https://make.fun/competitions/boost-x-daily-20261231-2000)

Validator entry for the make.fun Boost X Daily 20261231 competition. It has no dependencies and runs with Node.js.

## How it works

`main.ts` reads `POSTS.json` from the directory named by the `MAKEFUN_BOT_DIR` environment variable, falling back to the current working directory when that variable is not set. It then validates the file:

- The file must contain a JSON object with a `posts` array.
- The array must contain between 1 and 4 entries.
- Every entry must be an X status URL of the form `https://x.com/<handle>/status/<id>`.
- Duplicate URLs are rejected.

When validation passes, the validator writes the original file bytes unchanged — byte-identical to the input — to `POSTS.json` inside the directory named by `MAKEFUN_OUTPUT_DIR` (falling back to the current working directory), creating that directory if needed. When validation fails, it throws an error and writes nothing.

## Posts

- https://x.com/PabloGuerrdu/status/2138735437669863662
- https://x.com/PabloGuerrdu/status/2138735533836874238
- https://x.com/PabloGuerrdu/status/2138735608008999325
- https://x.com/PabloGuerrdu/status/2138735677709943028

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./output node main.ts
```
