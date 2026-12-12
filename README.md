# session-expired

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/DrOooctopus/session-expired/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/DrOooctopus/session-expired/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

Your session has expired. Your unsaved work is in a better place now. Log in again to lose it all over again.

The line is 109 characters, under the 199-character cap. It is the whole entry: one line, no more.

## Why it hurts

Every session-expiry notice pretends your work is safe and waiting for you.
This one stops pretending: "your unsaved work is in a better place now" is the polite way of saying it is gone,
and "log in again to lose it all over again" turns the login button into an invitation to repeat the loss.
The comedy is the timing: reassurance and punchline land in the same breath, and the user has to click the very button that starts the cycle over.

## How it works

`main.ts` writes exactly one line to `line.txt` in the output directory and prints the same line once:

- **No setup, no state**: the line is a constant. There is nothing to configure and nothing that can differ between runs.
- **No network, no clock, no randomness**: two runs write identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22.18 or later, standard library only. Deterministic: two runs write identical bytes.

## Layout

- `main.ts` — entrypoint: writes the one line to `line.txt`.
- `.makefun/owner.json` — claim file naming the wallet linked to the account.
