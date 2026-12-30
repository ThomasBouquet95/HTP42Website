"""The phone hero: people gliding round the HTP42 mark, as a seamless loop.

    python loop.py OUT_DIR FRAMES WIDTH SAMPLES [FIRST LAST]

One loop moves every figure to where the next one started, so the last frame
runs into the first. Six is a measured choice: the two halves of the mark are
not the same length, and of the counts that look right it is the one where two
figures never come closer than their own width at the crossing.
"""
import math
import os
import re
import sys

import bpy  # first: it is what makes bmesh and mathutils importable
import bmesh
import numpy as np
from mathutils import Vector

OUT, FRAMES, WIDTH, SPP = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
FIRST, LAST = (int(sys.argv[5]), int(sys.argv[6])) if len(sys.argv) > 6 else (0, FRAMES - 1)
PEOPLE = 6
HERE = os.path.dirname(os.path.abspath(__file__))

# Materials, figures and helpers come from art.py, so this matches the set.
source = open(os.path.join(HERE, "art.py")).read()
setup = source[: source.index("target=Vector((0,0,1)); ortho")]
sys.argv = ["art.py", "loop", "1", "1", "x"]
exec(setup)

# ---- the mark, from the logo's own path -----------------------------------
logo = open(os.path.join(HERE, "../../src/components/ui/Logo.tsx")).read()
path = re.search(r'MARK_PATH =\s*"([^"]+)"', logo).group(1)
loops, cur, pos = [], [], None
for cmd, args in re.findall(r"([MCL])([^MCL]*)", path):
    n = [float(v) for v in re.findall(r"-?[\d.]+", args)]
    if cmd == "M":
        cur = [tuple(n)]
        loops.append(cur)
        n = []
        pos = cur[0]
    step = 6 if cmd == "C" else 2
    for i in range(0, len(n), step):
        q = n[i : i + step]
        if step == 2:
            for t in np.linspace(0, 1, 7)[1:]:
                cur.append((pos[0] + (q[0] - pos[0]) * t, pos[1] + (q[1] - pos[1]) * t))
        else:
            for t in np.linspace(0, 1, 9)[1:]:
                u = 1 - t
                cur.append(tuple(u**3 * pos[k] + 3 * u * u * t * q[k] + 3 * u * t * t * q[2 + k] + t**3 * q[4 + k] for k in (0, 1)))
        pos = cur[-1]
K = 0.1
def world(x, y):
    return ((x - 50) * K, -(y - 27.7) * K)

curve = bpy.data.curves.new("mark", "CURVE")
curve.dimensions, curve.fill_mode = "2D", "BOTH"
curve.extrude, curve.bevel_depth, curve.bevel_resolution = 0.13, 0.11, 8
curve.offset = -0.09
for loop in loops:
    pts = [world(*q) for q in loop]
    pts = [q for i, q in enumerate(pts) if math.dist(q, pts[i - 1]) > 1e-4]
    sp = curve.splines.new("POLY")
    sp.points.add(len(pts) - 1)
    sp.use_cyclic_u = True
    for a, b in zip(sp.points, pts):
        a.co = (*b, 0, 1)
mark = bpy.data.objects.new("mark", curve)
sc.collection.objects.link(mark)
curve.materials.append(BLUE)
TOP = 0.24

# ---- the line down the middle of the ribbon -------------------------------
outer, left, right = (np.array(l) for l in loops)
def hit(loop, c, a, far):
    d = np.array([math.cos(a), math.sin(a)])
    rel = loop - c
    nxt = np.roll(rel, -1, 0)
    e = nxt - rel
    den = d[0] * e[:, 1] - d[1] * e[:, 0]
    with np.errstate(divide="ignore", invalid="ignore"):
        t = (rel[:, 0] * e[:, 1] - rel[:, 1] * e[:, 0]) / den
        u = (rel[:, 0] * d[1] - rel[:, 1] * d[0]) / den
    t = t[(u >= 0) & (u < 1) & (t > 0)]
    return t.min()
def ring(hole, gap, direction):
    c = hole.mean(0)
    out = []
    for a in np.linspace(gap[0], gap[1], 90):
        r = (hit(hole, c, a, False) + hit(outer, c, a, False)) / 2
        out.append(c + r * np.array([math.cos(a), math.sin(a)]))
    return out[::direction]
rad = math.radians
# Screen coordinates, y down. The gaps are where each loop opens to the cross.
a = ring(left, (rad(62), rad(318)), 1)
# Off the bottom of the left loop, over the cross, and onto the top of the right.
b = ring(right, (rad(-128), rad(140)), -1)
line = np.array(a + b)
line = np.vstack([line, line[:1]])
for _ in range(60):  # ease the joins across the crossing
    m = line[:-1]
    m = 0.5 * m + 0.25 * (np.roll(m, 1, 0) + np.roll(m, -1, 0))
    line = np.vstack([m, m[:1]])
seg = np.hypot(*np.diff(line, axis=0).T)
dist = np.concatenate([[0], np.cumsum(seg)])
def along(f):
    s = (f % 1) * dist[-1]
    return world(np.interp(s, dist, line[:, 0]), np.interp(s, dist, line[:, 1]))

# ---- the people -----------------------------------------------------------
people = []
for i in range(PEOPLE):
    before = set(sc.objects)
    person((0, 0, 0), WHITE, 0.62)
    e = bpy.data.objects.new("p", None)
    sc.collection.objects.link(e)
    for o in set(sc.objects) - before - {e}:
        o.parent = e
    people.append(e)

# ---- camera and light -----------------------------------------------------
target = Vector((0, 0.05, 0.2))
d = Vector((0.0, -1.0, 0.92)).normalized()
cam = bpy.data.cameras.new("c")
co = bpy.data.objects.new("c", cam)
sc.collection.objects.link(co)
sc.camera = co
cam.lens = 85
co.location = target + d * 27.5
co.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
def area(p, size, power, col=(1, 1, 1)):
    l = bpy.data.lights.new("l", "AREA")
    l.size, l.energy, l.color = size, power, col
    o = bpy.data.objects.new("l", l)
    o.location = p
    o.rotation_euler = (target - Vector(p)).to_track_quat("-Z", "Y").to_euler()
    sc.collection.objects.link(o)
area((-6, -3, 9), 5, 1300)
area((8, 1, 4), 3, 700, (0.45, 0.7, 1))
area((0, 9, 6), 6, 700, (0.55, 0.75, 1))
w = bpy.data.worlds.new("w")
sc.world = w
w.use_nodes = True
bg = w.node_tree.nodes["Background"]
bg.inputs[0].default_value, bg.inputs[1].default_value = (0.35, 0.55, 1, 1), 0.35

r = sc.render
r.engine = "CYCLES"
c = sc.cycles
c.device, c.samples, c.use_denoising, c.max_bounces, c.seed = "CPU", SPP, True, 6, 1
c.use_adaptive_sampling, c.adaptive_threshold, c.adaptive_min_samples = True, 0.05, 12
r.film_transparent, r.use_persistent_data = True, True
r.resolution_x, r.resolution_y = WIDTH, round(WIDTH * 0.48)
r.threads_mode, r.threads = "FIXED", 2
sc.view_settings.view_transform = "Standard"
r.image_settings.file_format, r.image_settings.color_mode = "PNG", "RGBA"
for f in range(FIRST, LAST + 1):
    for i, e in enumerate(people):
        x, y = along((i + f / FRAMES) / PEOPLE)
        e.location = (x, y, TOP)
    r.filepath = os.path.join(OUT, f"{f:03d}.png")
    bpy.ops.render.render(write_still=True)
