// Let-run flow ladder: multi-buyer inflow entries on 15-85 SOL pump.fun
// curves, half banked at +60%, remainder trailed wide so runners run.
// The grader runs `node /bot/main.ts`; strategy in strategy.ts, SDK vendored.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

// Guard: refuse to run with a degenerate parameter set.
if (!(DEFAULT_PARAMS.stakeSol > 0) || !(DEFAULT_PARAMS.maxExposureSol >= DEFAULT_PARAMS.stakeSol)) {
  throw new Error('invalid stake/exposure parameters');
}
await runBot(createStrategy(DEFAULT_PARAMS));
