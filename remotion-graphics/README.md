# Pastoral Margin animated graphics (Remotion)

Animated, transparent overlays for the weekly vlog and for Shorts/Reels. They
replace the still PNGs from the Vlog Kit in the same spots and the same
brand look (off-white card, blue corner brackets, Marcellus + Nunito Sans,
orange #eb6834, blue #2a78d6, dark gray #3b3f45). Everything is 30 fps.

| Graphic | Spot (16:9) | Sound | Notes |
|---|---|---|---|
| `LowerThird` | bottom-left | none | name + title, 6 s near 0:06 |
| `Scripture` | top-right | chime | reference, optional verse text read-along, "ESV" |
| `Point` | bottom-center | whoosh | text from the blog headings, optional number badge |
| `Callout` | left (or right) | whoosh | label + phrase, orange underline on `highlight` |
| `EndCard` | full frame | chime | free book; 20 s with "Watch next" boxes (16:9), 3 s (9:16) |

Each one has a `-16x9` (1920x1080) and a `-9x16` (1080x1920) composition. In
9:16 the cards sit in the band above the platform captions (bottom 470 px),
below the face and clear of the mid title box once it fades at 7 s.

## Setup

```
cd remotion-graphics
npm install
npm run studio        # preview and tweak in the browser
```

## Cue sheet → overlays → ffmpeg

1. Write a cue sheet (see `cues/sample-landscape.json`). Times are seconds on
   the cut body, matched to the transcript the same way the PNG cards are now.
2. Render every cue to a ProRes 4444 `.mov` with alpha, plus `overlays.json`:

   ```
   node scripts/render-cues.mjs cues/my-vlog.json out/my-vlog
   ```
   (`--webm` gives VP9 with alpha instead. Set `REMOTION_BROWSER` to use a
   local Chromium.)
3. Lay them over the cut body with their whoosh/chime (chime -8 dB, whoosh
   -11 dB, same as the December vlogs):

   ```
   python3 scripts/composite.py body.mp4 out/my-vlog/overlays.json body_gfx.mp4 \
       --sounds "/Users/KrisSorensen/Quill Vault/03 - Marketing/Vlog Brand Assets/Sound"
   ```
   `FFMPEG=/Applications/Shotcut.app/Contents/MacOS/ffmpeg` uses Shotcut's
   ffmpeg, as the vlog build scripts do.

Then continue as before: logo sting, end card, music bed, loudness.

The end card can also be rendered on its own as an opaque mp4:

```
npx remotion render src/index.ts EndCard-16x9 out/EndCard-16x9.mp4 --codec=h264
```

## Fonts

`public/fonts` holds Marcellus (the face on the current kit cards) and Nunito
Sans (in place of Avenir Next), both under the SIL Open Font License.
