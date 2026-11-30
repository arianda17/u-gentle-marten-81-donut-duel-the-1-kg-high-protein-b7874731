import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `1 kg high-protein donuts, about 43 pieces at 40 g each

Ingredients: 1000 g high-protein (bread) flour, 11 g instant yeast, 100 g sugar, 4 eggs (~200 g), 400 ml warm milk, 100 g butter (softened), 12 g salt.

Mix flour, yeast, sugar, salt. Add eggs, milk, butter; rest 10 min (autolyse). Knead 8-10 min until windowpane (stretches thin without tearing). First proof 45-60 min until doubled. Divide into 40 g balls, shape; second proof 30-40 min until puffy. Fry at 170 C, 60-90 s per side, until deep golden brown.

Topping 1 - vanilla glaze: powdered sugar + milk + vanilla. Topping 2 - chocolate glaze: melted dark chocolate + butter + pinch salt.

Tips: 1) Keep oil steady at 170 C - too cool = greasy, too hot = burnt outside, raw inside. 2) Don't over-proof: poke dough; it should spring back slowly; collapse = too far. 3) Drain on a wire rack, never paper - paper traps steam and makes bottoms soggy; rack keeps them crisp outside, soft inside.`;

function main() {
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf-8");
  console.log(`Wrote ${RECIPE.length} characters to /output/entry.txt`);
}

main();
