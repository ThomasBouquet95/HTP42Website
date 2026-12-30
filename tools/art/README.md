# Rendered art

The objects in `public/art` are modelled and lit in `art.py` with Blender's
Python module, then given a soft shadow and saved as WebP by `post.py`.

```sh
python3.11 -m venv venv && venv/bin/pip install bpy pillow numpy
venv/bin/python art.py data 1200 56 "$PWD/data.png"          # name, pixels, samples, output
venv/bin/python post.py data.png ../../public/art/data.webp 1000 --trim
```

Names: data, clinical, arch, change, deploy, project, clients, leaders,
experts, access, sandbox, maturity, protocol, talk.
The two offering scenes (deploy, project) are saved without --trim, because they
are positioned inside a circle. Materials and lights are shared, so a new object matches the set.

The phone hero is a loop, from the same materials and figures:

```sh
venv/bin/python loop.py frames 144 900 16        # about fifteen minutes
venv/bin/python loop_encode.py frames ../../public/art/hero-loop.webp ../../public/art/hero-still.webp 16
```
