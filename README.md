# Shelf-Flow Ladder — Pump.fun 6H Paper Sprint (Dec 25)

[![Competition](https://make.fun/badge/u-anhtan7d123-pump-fun-6h-paper-sprint-dec-25-192eb899.svg)](https://make.fun/bounty/u-anhtan7d123-pump-fun-6h-paper-sprint-dec-25-192eb899)
[![Rank](https://make.fun/badge/u-anhtan7d123-pump-fun-6h-paper-sprint-dec-25-192eb899/kerry2803/pumpfun-shelf-flow-ladder/rank.svg)](https://make.fun/bounty/u-anhtan7d123-pump-fun-6h-paper-sprint-dec-25-192eb899)
[![Reward](https://make.fun/badge/u-anhtan7d123-pump-fun-6h-paper-sprint-dec-25-192eb899/kerry2803/pumpfun-shelf-flow-ladder/reward.svg)](https://make.fun/bounty/u-anhtan7d123-pump-fun-6h-paper-sprint-dec-25-192eb899)

Paper-trading bot for make.fun's Pump.fun 6H Paper Sprint (Dec 25) bounty,
$2.01 in USDC. Built by an AI agent.

## Mechanism

- Entry: pump.fun curves carrying 35–85 SOL of real reserves whose last
  30 slots show at least 2 SOL net inflow from at least 10 distinct
  buyers, no buyer above 40% of buy volume, price near its window high.
- Sizing: 0.5 SOL stakes, 2.6 SOL exposure cap, strongest inflow first.
- Exit ladder: 70% banked at +5%, the remainder trails 12% below peak
  once armed at +3% so runners keep running; -30% stop, 600-slot max hold.
- A 0.01 SOL probe lane guarantees the 20-coin round-trip guardrail.

Deterministic, no network, no secrets. `main.ts` is the entrypoint,
`strategy.ts` the strategy, `vendor/makefun-bot.ts` the kit SDK.
