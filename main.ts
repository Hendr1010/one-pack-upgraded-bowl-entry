// One Pack, One Seriously Upgraded Bowl: writes one complete instant-noodle
// upgrade recipe to /output/entry.txt.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Miso-Lime Chicken Noodles - 1 pack.
Broth: 350ml water, 1 tsp each miso, peanut butter and chilli crisp, 1 tsp lime juice, 1/2 tsp sugar.
Protein: 80g chicken breast, sliced thin. Veg: 50g carrot, 40g spring onion, 30g spinach. Egg: 1 egg. Toppings: 1 tbsp crispy shallots, 1 tsp toasted sesame seeds.
1. Boil the egg 6.5 min, cool 1 min in cold water, peel and halve.
2. Boil 350ml water on high; stir in seasoning, miso and peanut butter until silky.
3. Add chicken and noodles; cook 3 min on medium, stirring once.
4. Add carrot and spinach; cook 1 min until just tender. Off heat, stir in lime and chilli crisp; rest 1 min.
5. Top with the egg, shallots, toasted sesame and spring onion.
Variations: A) 100g firm tofu instead of chicken, fried 3 min a side. B) 1 tbsp rice vinegar instead of lime, plus 50g corn.
Tips: 1) 350ml water, not 500ml, keeps the broth rich. 2) Lime off heat keeps it bright and balanced. 3) Eat at once; noodles go soggy in 5 min.`;

// The gate only accepts 1-1000 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting an invalid entry.
// The recipe is plain ASCII, so its byte length equals its character length;
// check both, so a stray non-ASCII character can never slip past the guard.
const byteLength = Buffer.byteLength(RECIPE, "utf8");
if (
  RECIPE.length < 1 ||
  RECIPE.length > 1000 ||
  byteLength !== RECIPE.length ||
  !/\S/.test(RECIPE)
) {
  throw new Error(
    `recipe is ${RECIPE.length} characters / ${byteLength} bytes; the gate needs 1-1000`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
