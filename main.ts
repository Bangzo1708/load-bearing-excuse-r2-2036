// One-line excuse: why my temporary workaround is now load-bearing.
//
// The mechanism is timing-as-contract. The retry delay was scaffolding
// for an unstable upstream API, but downstream payment services quietly
// calibrated themselves against the pause it introduces. The delay is
// no longer waiting for anything to stabilize; it is the metronome
// three other systems schedule around. Deleting it does not clean up
// the codebase, it changes the timing contract billing depends on.

import { writeFileSync } from "node:fs";

const excuse: string =
  "I added a sleep() 'until the API stabilized' — it never did, " +
  "and three payment services now use that pause as their clock, " +
  "so deleting it desyncs billing.";

const out: string = process.env.ENTRY_OUT || "/output/entry.txt";

writeFileSync(out, excuse + "\n", "utf8");
