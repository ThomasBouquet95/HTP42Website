"""post.py SRC DST SIZE [--trim]: add a soft shadow, optionally crop to the
object, resize and save."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

src, dst, size = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert("RGBA")
W, H = im.size
ys, xs = np.where(np.array(im)[..., 3] > 128)
left, right, top, bottom = xs.min(), xs.max(), ys.min(), ys.max()

# The shadow sits under whatever touches the ground, not the whole silhouette.
low = xs[ys > bottom - (bottom - top) * 0.14]
mid, w = (low.min() + low.max()) / 2, max(low.max() - low.min(), W * 0.3)
h = w * 0.2
shadow = Image.new("L", (W, H), 0)
ImageDraw.Draw(shadow).ellipse(
    (mid - w * 0.4, bottom - h * 0.72, mid + w * 0.4, bottom + h * 0.34), fill=95
)
shadow = shadow.filter(ImageFilter.GaussianBlur(W * 0.022))
base = Image.new("RGBA", (W, H), (14, 42, 104, 0))
base.putalpha(shadow)
out = Image.alpha_composite(base, im)

if "--trim" in sys.argv:
    bottom = min(H, bottom + W * 0.05)
    half = max(right - left, bottom - top) / 2 * 1.06
    cx, cy = (left + right) / 2, (top + bottom) / 2
    out = out.crop(tuple(round(v) for v in (cx - half, cy - half, cx + half, cy + half)))

# Never enlarge past what was rendered.
size = min(size, out.width)
out.resize((size, size), Image.LANCZOS).save(dst, quality=92, method=6)
