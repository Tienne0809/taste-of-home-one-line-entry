import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Grandma's tomato sauce: I swirl a knob of cold butter in off the heat till it turns glossy, silky, sweet, steam curling up — then everyone 'just tastes' with torn bread till half the pot's gone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
