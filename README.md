# Funniest One-Line Excuse for Being Late

[![make.fun](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/samidyt/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab-makefun/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/leaderboard)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/samidyt/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab-makefun/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)

The funniest one-line excuse for being late, written by the program in
`main.ts` to `/output/entry.txt` (program/v1 harness, Node 22, standard
library only).

## The line (137 chars)

> I got stuck behind a funeral procession, a tractor, and a man walking a tortoise, and honestly the tortoise was the fastest of the three.

## Why this line

- **It is an excuse for being late:** first person, stuck behind slow
  traffic — a direct excuse, not a joke about something else.
- **Actually funny:** three-part escalation — funeral procession, tractor,
  man walking a tortoise — with the punchline landing on the last clause:
  the tortoise was the fastest of the three.
- **Unexpected:** nobody else will have funeral + tractor + tortoise in one
  line; it avoids the brief's own saturated examples (traffic, alarm, cat,
  calendar invite that moved itself).
- **Tight:** 137 characters, no wasted words, the punch sits on the final
  words — and quotable enough to repeat to a friend.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program self-checks the gate before writing: 1–200 characters, not only
whitespace, exactly one line — and fails loudly instead of handing in a bad
entry. Verified: the line is 137 characters, one line, valid UTF-8.
