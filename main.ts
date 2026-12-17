// Midnight Pantry Rescue — 600-950 chars, several lines, exact ratios.
// Revised: acid pro tip, because richness without brightness goes flat.
import { mkdirSync, writeFileSync } from "node:fs";

const card = [
  "MIDNIGHT CHICKPEA CRISP — pantry rescue for one tired cook",
  "You need: 1 tin chickpeas (240g drained), 15ml olive oil, 5g smoked",
  "paprika, 3g garlic powder, 2g salt, 30g grated hard cheese, and any",
  "stale bread (about 60g) torn into thumb-size pieces.",
  "1. Drain and pat the chickpeas dry for 2 minutes — dry skins crisp,",
  "wet skins steam. Toss with oil, paprika, garlic and salt (ratio",
  "roughly 16:1 chickpea to oil by weight).",
  "2. Fry in your widest pan on medium-high, undisturbed 4 minutes,",
  "then shake and fry 3 more until edges darken and a few split open.",
  "3. Add bread for the last 2 minutes so it soaks up the spiced oil,",
  "then shower cheese over everything off the heat.",
  "Pro tip: a squeeze of lemon or 5ml vinegar at the end wakes the",
  "whole pan up; without acid it tastes like a campfire's diary.",
].join("\n");

if (card.length < 600 || card.length > 950) throw new Error(String(card.length));
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", card);
console.log(card.length);
