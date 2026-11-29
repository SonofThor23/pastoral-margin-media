#!/usr/bin/env python3
"""Lay rendered Remotion overlays (and their whoosh/chime) over a video.

    python3 scripts/composite.py body.mp4 out/<sheet>/overlays.json out.mp4 \
        --sounds "/path/to/Vlog Brand Assets/Sound"

This is the graphics pass of the existing ffmpeg pipeline: run it on the cut
body (after b-roll and camera cuts, before the logo sting and end card are
joined). Each overlay already animates in and out, so no fades are added
here. Sound levels match the December vlogs: chime -8 dB, whoosh -11 dB.
Set FFMPEG to use another binary (e.g. the one inside Shotcut.app).
"""
import argparse, json, os, subprocess

SOUNDS = {"whoosh": ("Whoosh - Text In.wav", -11), "chime": ("Chime - Scripture.wav", -8)}

ap = argparse.ArgumentParser()
ap.add_argument("video")
ap.add_argument("overlays")
ap.add_argument("out")
ap.add_argument("--sounds", help="folder holding Whoosh - Text In.wav and Chime - Scripture.wav")
ap.add_argument("--crf", default="16")
a = ap.parse_args()

ff = os.environ.get("FFMPEG", "ffmpeg")
man = json.load(open(a.overlays))
base = os.path.dirname(os.path.abspath(a.overlays))
ovs = sorted(man["overlays"], key=lambda o: o["start"])

ins = ["-i", a.video]
fc = []
last = "0:v"
k = 1
for n, o in enumerate(ovs):
    f = o["file"] if os.path.isabs(o["file"]) else os.path.join(base, o["file"])
    if not os.path.exists(f):
        f = os.path.join(base, os.path.basename(o["file"]))
    ins += ["-i", f]
    fc.append(f"[{k}:v]format=yuva444p,setpts=PTS-STARTPTS+{o['start']:.3f}/TB[g{n}]")
    fc.append(f"[{last}][g{n}]overlay=eof_action=pass:format=auto[v{n}]")
    last = f"v{n}"
    k += 1
fc.append(f"[{last}]format=yuv420p[v]")

alabs = ["[0:a]"]
if a.sounds:
    for n, o in enumerate(ovs):
        if not o.get("sound"):
            continue
        name, db = SOUNDS[o["sound"]]
        ins += ["-i", os.path.join(a.sounds, name)]
        d = int(o["start"] * 1000)
        fc.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={db}dB,adelay={d}|{d}[s{n}]")
        alabs.append(f"[s{n}]")
        k += 1
if len(alabs) > 1:
    fc.append(f"[0:a]aformat=sample_rates=48000:channel_layouts=stereo[a0]")
    alabs[0] = "[a0]"
    fc.append(f"{''.join(alabs)}amix=inputs={len(alabs)}:duration=first:normalize=0[a]")
    amap = ["-map", "[a]", "-c:a", "aac", "-b:a", "256k"]
else:
    amap = ["-map", "0:a?", "-c:a", "copy"]

cmd = [ff, "-v", "error", "-y", *ins, "-filter_complex", ";".join(fc), "-map", "[v]", *amap,
       "-r", "30", "-c:v", "libx264", "-preset", "medium", "-crf", a.crf, "-movflags", "+faststart", a.out]
subprocess.run(cmd, check=True)
print("wrote", a.out)
