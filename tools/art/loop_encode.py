"""python loop_encode.py FRAMES_DIR OUT.webp STILL.webp [FPS] [QUALITY]

Joins the frames from loop.py. Pixels that barely change are pinned to their
median first: that takes out the shimmer the denoiser leaves on still surfaces,
and lets the encoder store only what actually moves.
"""
import glob
import sys

import numpy as np
from PIL import Image

src, out, still = sys.argv[1:4]
fps = int(sys.argv[4]) if len(sys.argv) > 4 else 20
WIDTH = 820  # just over twice the widest phone
quality = int(sys.argv[5]) if len(sys.argv) > 5 else 50

frames = [Image.open(f).convert("RGBA") for f in sorted(glob.glob(src + "/[0-9][0-9][0-9].png"))]
# Resize first: pinned pixels have to stay identical from frame to frame.
frames = np.stack([np.array(f.resize((WIDTH, round(f.height * WIDTH / f.width)), Image.LANCZOS)) for f in frames])
median = np.median(frames, axis=0).astype(np.uint8)
still_px = (np.abs(frames.astype(np.int16) - median).max(-1) < 16)[..., None]
frames = np.where(still_px, median, frames)
frames[frames[..., 3] < 6] = 0

rows = np.where(frames[..., 3].max(0).max(1) > 8)[0]
pad = 8
frames = frames[:, max(0, rows[0] - pad) : rows[-1] + pad]
images = [Image.fromarray(f) for f in frames]
# Mostly differences, with a full picture every 30 frames: any fewer and faint
# streaks build up where figures have passed; the default doubles the file.
images[0].save(out, save_all=True, append_images=images[1:], duration=round(1000 / fps), loop=0, quality=quality, alpha_quality=100, method=4, kmin=29, kmax=30)
images[0].save(still, quality=80, method=6)
print(len(images), images[0].size)
