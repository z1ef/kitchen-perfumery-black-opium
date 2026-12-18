// Kitchen Perfumery entry: writes a Black-Opium-inspired home perfume
// recipe to entry.txt in the output directory (program/v1 file channel).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Kitchen Perfumery - inspired by Black Opium's public notes: black coffee, vanilla, jasmine, orange blossom, pear, pink pepper, patchouli, cedar.",
  "30.00 g batch (~35 ml, ~18% fragrance). Weigh (0.01 g scale): perfumer's alcohol 24.60 g; vanilla absolute 10% 1.80 g; coffee absolute 10% 1.20 g; jasmine absolute 10% 0.90 g; orange blossom absolute 10% 0.60 g; patchouli oil 0.30 g; cedarwood oil 0.30 g; pear accord 0.20 g; pink pepper oil 0.10 g.",
  "Steps: 1) Add oils/absolutes to a clean glass vial, heaviest first. 2) Add the alcohol last, cap at once, swirl 30 seconds until clear. 3) Label with the date.",
  "Macerate sealed in a dark cupboard 14 days, shaking 5 seconds every 2 days; then cure 7 more days untouched. If harsh, rest 7 more days; if weak, add 0.10 g vanilla next batch.",
  "Safety: patch-test 1 drop on the inner elbow and wait 24 hours; stop if red or itchy. Avoid broken skin. Keep away from eyes, flames and children; never ingest. Start with 1 spray; homemade strength varies.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
