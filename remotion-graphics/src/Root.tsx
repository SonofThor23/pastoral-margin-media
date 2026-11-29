import React from "react";
import { CalculateMetadataFunction, Composition, continueRender, delayRender } from "remotion";
import { FPS, Format, SIZE } from "./brand";
import { fontsReady } from "./fonts";
import { Callout, CalloutProps } from "./graphics/Callout";
import { EndCard, EndCardProps } from "./graphics/EndCard";
import { LowerThird, LowerThirdProps } from "./graphics/LowerThird";
import { PointTitle, PointTitleProps } from "./graphics/PointTitle";
import { Scripture, ScriptureProps } from "./graphics/Scripture";

// Block every render until the brand fonts are in.
const handle = delayRender("brand fonts");
fontsReady.then(() => continueRender(handle));

// Every graphic's length comes from its `seconds` prop, so a cue sheet can
// set it per cue.
function bySeconds<T extends { seconds: number }>(): CalculateMetadataFunction<T> {
  return ({ props }) => ({ durationInFrames: Math.round(props.seconds * FPS) });
}

const formats: Format[] = ["landscape", "vertical"];
const suffix = (f: Format) => (f === "landscape" ? "16x9" : "9x16");

export const RemotionRoot: React.FC = () => (
  <>
    {formats.map((f) => (
      <React.Fragment key={f}>
        <Composition
          id={`LowerThird-${suffix(f)}`}
          component={LowerThird}
          fps={FPS}
          {...SIZE[f]}
          durationInFrames={180}
          calculateMetadata={bySeconds<LowerThirdProps>()}
          defaultProps={{ name: "Kris Sorensen", title: "Pastor  |  Pastoral Margin", seconds: 6 } satisfies LowerThirdProps}
        />
        <Composition
          id={`Scripture-${suffix(f)}`}
          component={Scripture}
          fps={FPS}
          {...SIZE[f]}
          durationInFrames={210}
          calculateMetadata={bySeconds<ScriptureProps>()}
          defaultProps={{ reference: "Mark 1:35", text: "", translation: "ESV", seconds: 7 } satisfies ScriptureProps}
        />
        <Composition
          id={`Point-${suffix(f)}`}
          component={PointTitle}
          fps={FPS}
          {...SIZE[f]}
          durationInFrames={135}
          calculateMetadata={bySeconds<PointTitleProps>()}
          defaultProps={{ text: "Every Sunday has a passage", seconds: 4.5 } as PointTitleProps}
        />
        <Composition
          id={`Callout-${suffix(f)}`}
          component={Callout}
          fps={FPS}
          {...SIZE[f]}
          durationInFrames={150}
          calculateMetadata={bySeconds<CalloutProps>()}
          defaultProps={{
            label: "This week",
            text: "One page, five Sundays, one hour.",
            highlight: "one hour",
            side: "left",
            seconds: 5,
          } satisfies CalloutProps}
        />
        <Composition
          id={`EndCard-${suffix(f)}`}
          component={EndCard}
          fps={FPS}
          {...SIZE[f]}
          durationInFrames={f === "landscape" ? 600 : 90}
          calculateMetadata={bySeconds<EndCardProps>()}
          defaultProps={{
            heading: "Free book",
            title: "Get Ahead, Stay Ahead",
            tagline: "Stop living sermon to sermon.",
            url: "pastoralmargin.com",
            watchNext: f === "landscape",
            seconds: f === "landscape" ? 20 : 3,
          } satisfies EndCardProps}
        />
      </React.Fragment>
    ))}
  </>
);
