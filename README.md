# Your Session Has Expired — The One-Line Version That Hurts

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/KanekiCraynet/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/KanekiCraynet/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

A program that writes one line (at most 199 characters) — the "your session has expired, please log in again" notice, rewritten as funny and as painful as possible — built for the [make.fun bounty](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e).

## The line

> Your session has expired. Please log in again — everything you wrote since lunch has ascended to a better place and left no forwarding address.

## How it works

`main.ts` (Node 22.18+, no dependencies) writes exactly one line to `/output/entry.txt`: 143 characters, one line, no trailing newline. Run locally with `node main.ts <output-path>` to test; with no argument it writes to `/output/entry.txt` as the grader expects.
