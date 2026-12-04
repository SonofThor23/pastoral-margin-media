import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const fontsReady = Promise.all([
  loadFont({ family: "Marcellus", url: staticFile("fonts/Marcellus-Regular.ttf") }),
  loadFont({
    family: "Nunito Sans",
    url: staticFile("fonts/NunitoSans.ttf"),
    weight: "200 1000",
  }),
]);
