# Santa GPS — Bring the most people (update 24 Dec 2026)

[![make.fun](https://make.fun/badge/bounty-entrants-daily-20261223-0800.svg)](https://make.fun/bounty/bounty-entrants-daily-20261223-0800)
[![entry](https://make.fun/badge/bounty-entrants-daily-20261223-0800/GeMseN-Test/santa-gps-bring-update-20261224.svg)](https://make.fun/bounty/bounty-entrants-daily-20261223-0800)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261223-0800/GeMseN-Test/santa-gps-bring-update-20261224/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261223-0800)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261223-0800/GeMseN-Test/santa-gps-bring-update-20261224/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261223-0800)

Entry for [Bring the most people to the bounties you make on make.fun](https://make.fun/bounty/bounty-entrants-daily-20261223-0800).

The one sponsor bounty named in `BOUNTY.json` is
[One Line From Santa's GPS After the Ninth Wrong Roof](https://make.fun/bounty/u-gemsen-one-line-from-santa-s-gps-after-the-ninth-75b1715b)
— a one-line contest: exactly 12 words from Santa's GPS after the ninth
wrong roof, $0.25 entry fee, Top 1-5 paid.

`main.ts` (Node 22, standard library only, no network) validates that
`BOUNTY.json` names exactly that bounty, then copies it into
`MAKEFUN_OUTPUT_DIR` with mode 0644 on the copied file. The output
directory itself is never chmodded or removed.

Updated 24 Dec 2026 so the board re-reads the sponsor's counted entrants
(12 entries, 9 fee payers at update time).
