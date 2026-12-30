// node sign/update.mjs <new-room.json>
// Reads PoWBoT's numbers, draws them on the sign and writes the whole room, unpacked.
import { readFileSync, writeFileSync } from "node:fs";
import { draw, figures } from "./draw.mjs";

const here = name => JSON.parse(readFileSync(new URL(name, import.meta.url), "utf8"));
const get = async url => {
  const reply = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { "User-Agent": "room-sign" } });
  if (!reply.ok) throw new Error(url + " answered " + reply.status);
  return reply.text();
};
// The bot's own export, refreshed every few minutes; then the copy on the website, refreshed twice a day.
const sources = ["https://api.powbot.africa/data/stats.json", "https://powbot.africa/stats.json"];
const read = async () => {
  for (const url of sources) {
    try {
      const stats = JSON.parse(await get(url));
      if (Date.now() - Date.parse(stats.generated_at) > 2 * 86400e3) throw new Error(url + " is more than two days old");
      console.log("Numbers from", url, "made at", stats.generated_at);
      return stats;
    } catch (error) { console.log("Skipped:", error.message); }
  }
  throw new Error("No numbers to draw. The current sign stays up.");
};

const epoch = Number((await get("https://powbot.africa/epoch-config.js")).match(/^\s*number:\s*(\d+)/m)?.[1]);
const sign = figures(await read(), epoch), room = here("room.json");
console.log(JSON.stringify(sign));
room.geometries[room.nodes.find(n => n.name === "sign").geometry] = draw(sign, here("digits.json"));
writeFileSync(process.argv[2], JSON.stringify(room));
