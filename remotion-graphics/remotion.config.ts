import { Config } from "@remotion/cli/config";

// Transparent overlays come from scripts/render-cues.mjs (ProRes 4444 with
// alpha). For a one-off from the CLI, add:
//   --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png
Config.setOverwriteOutput(true);
