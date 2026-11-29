// Render every cue in a cue sheet to its own transparent overlay, then write
// an overlays.json that scripts/composite.py (or a vlog build script) reads.
//
//   node scripts/render-cues.mjs cues/sample-vlog.json [out-dir] [--webm]
//
// Output: ProRes 4444 .mov with alpha (default) or VP9 .webm with alpha.
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const args = process.argv.slice(2);
const webm = args.includes("--webm");
const [sheetPath, outArg] = args.filter((a) => !a.startsWith("--"));
if (!sheetPath) {
  console.error("usage: node scripts/render-cues.mjs <cue-sheet.json> [out-dir] [--webm]");
  process.exit(1);
}
const sheet = JSON.parse(fs.readFileSync(sheetPath, "utf8"));
const format = sheet.format === "vertical" ? "9x16" : "16x9";
const outDir = path.resolve(outArg ?? path.join(root, "out", path.basename(sheetPath, ".json") + "-" + format));
fs.mkdirSync(outDir, { recursive: true });

// Default sound per graphic, matching the current vlogs: whoosh on Point
// cards, chime on Scripture and the end card.
const DEFAULT_SOUND = { Point: "whoosh", Callout: "whoosh", Scripture: "chime", EndCard: "chime", LowerThird: null };

const browserExecutable = process.env.REMOTION_BROWSER || undefined;
console.log("Bundling…");
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts") });

const manifest = [];
for (const [i, cue] of sheet.cues.entries()) {
  const id = `${cue.type}-${format}`;
  const inputProps = { ...(cue.props ?? {}), seconds: cue.seconds };
  const comp = await selectComposition({ serveUrl, id, inputProps, browserExecutable });
  const slug = (cue.props?.reference ?? cue.props?.text ?? cue.props?.name ?? cue.type)
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  const file = path.join(outDir, `${String(i + 1).padStart(2, "0")}-${cue.type}-${slug}.${webm ? "webm" : "mov"}`);
  await renderMedia({
    serveUrl,
    composition: comp,
    inputProps,
    outputLocation: file,
    browserExecutable,
    imageFormat: "png",
    ...(webm
      ? { codec: "vp9", pixelFormat: "yuva420p" }
      : { codec: "prores", proResProfile: "4444", pixelFormat: "yuva444p10le" }),
    muted: true,
    overwrite: true,
  });
  const sound = cue.sound === undefined ? DEFAULT_SOUND[cue.type] : cue.sound;
  manifest.push({ file, start: cue.at, end: +(cue.at + cue.seconds).toFixed(3), type: cue.type, sound });
  console.log(`✓ ${path.basename(file)}  @ ${cue.at}s for ${cue.seconds}s`);
}
fs.writeFileSync(path.join(outDir, "overlays.json"), JSON.stringify({ format, overlays: manifest }, null, 1));
console.log(`Wrote ${manifest.length} overlays and overlays.json to ${outDir}`);
