# One-Line Office Joke Laugh-Off

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun)
[![Bounty](https://img.shields.io/badge/bounty-One--Line%20Office%20Joke%20Laugh--Off-orange)](https://make.fun/competitions/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Entry for the [One-Line Office Joke Laugh-Off](https://make.fun/competitions/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1) bounty on [make.fun](https://make.fun) — a program that writes one joke about office life, one line, 1–200 characters, to `/output/entry.txt`.

## The joke

> Our deadline is so flexible it brought its own yoga mat and now does sun salutations in the corner of the office.

(113 characters, one line.)

## How it works

`main.ts` is a small deterministic Node program: it writes the joke to `/output/entry.txt` (creating `/output` if needed) and refuses to run if the line is empty, blank, or over 200 characters — mirroring the bounty gate.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `prompt.txt` — the bounty task instructions, verbatim
- `build-log.md` — candidates, scorecard, second-opinion result, and the decision
