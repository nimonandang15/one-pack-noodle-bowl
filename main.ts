// one-pack-noodle-bowl — make.fun entry
// Writes one complete upgraded instant-noodle recipe (one pack of Indomie
// Goreng, levelled up Indonesian-style) to /output/entry.txt.
// Node 22, stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// The angle: a peanut-butter + kecap manis + chilli-crisp sauce whisked with
// hot noodle water, a jammy 6 1/2-minute egg, golden chicken thigh and bok
// choy — every amount exact, every step timed, so a beginner can cook it in
// 12 minutes. Two variations and three tips round it out.
const ENTRY =
  "INDOMIE GORENG, LEVELLED UP\n" +
  "\n" +
  "SAUCE: 1 tbsp peanut butter, 1 tbsp kecap manis, 1 tsp chilli crisp, 1 tsp sesame oil, 1/2 tsp rice vinegar, 1 clove garlic grated; whisk in 2 tbsp noodle water.\n" +
  "PROTEIN: 120g chicken thigh, sliced. VEG: 60g bok choy, 40g bean sprouts, 2 spring onions. EGG: 1, jammy. TOPPINGS: fried shallots, sesame seeds, 1 lime wedge.\n" +
  "\n" +
  "COOK (12 min):\n" +
  "1. Boil 500ml water. Egg 6 1/2 min, ice water, halve.\n" +
  "2. Same water: noodles 2 1/2 min. Drain, save 2 tbsp water.\n" +
  "3. 1 tsp oil, medium-high: fry chicken 3 min; bok choy 1 min.\n" +
  "4. Off heat, toss noodles in sauce; fold in chicken, veg, sprouts.\n" +
  "5. Top with egg, shallots, sesame, spring onions, lime.\n" +
  "\n" +
  "VARIATIONS: (1) Miso-chilli: swap peanut butter for 1 tbsp white miso + 1/2 tsp gochujang. (2) Breakfast bowl: crisped bacon for the chicken; fry the egg.\n" +
  "\n" +
  "TIPS: (1) Sauce off the heat - peanut butter splits if it boils. (2) Noodles 30 sec under packet time; they finish in the sauce. (3) Lime at the end - acid lifts the richness.";

// Entry: 998 characters / 998 bytes (ASCII-only, no trailing newline).
// Kit gate: 1-1000 characters, UTF-8, not only whitespace. The byte check
// below is a belt-and-braces guard: with ASCII-only text bytes == chars,
// so both limits agree and the entry can never trip a byte-based check.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 1000 ||
  Buffer.byteLength(ENTRY, "utf8") > 1000 ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
