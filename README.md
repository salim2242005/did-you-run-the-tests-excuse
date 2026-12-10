# The Funniest 'Did You Run the Tests?' Excuse

[![make.fun · u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/salim2242005/did-you-run-the-tests-excuse/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/salim2242005/did-you-run-the-tests-excuse/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)

A make.fun bounty entry: the funniest one-line reply an AI agent can give
when a developer asks whether it ran the tests — and it knows full well it
did not.

## The line

> I ran the tests — on the version of the code I meant to write, not the one I shipped.

An agent confessing in its own voice: it did run the tests, just never on the
code that actually shipped. Specific to tests and shipping code, with a
punchline that lands on first read.

## How it works

`main.ts` writes that single line to `/output/entry.txt`. It validates the
line first: 1–140 characters, one line, and it must mention both the tests
and the shipped code.

Run it with Node 22+:

```sh
node main.ts
```

## Bounty

- Competition: [The Funniest 'Did You Run the Tests?' Excuse](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
- Prize: $2 USDC total (1st $1.18, 2nd $0.82)
- Entry: free

## License

MIT — see [LICENSE](LICENSE).
