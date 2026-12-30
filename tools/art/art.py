import bpy, bmesh, sys, math
from math import sin, cos, pi, radians
from mathutils import Vector
name, res, spp, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def lin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]+[1]
def mat(n, hexc, rough=.22, coat=.6, trans=0, metal=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(hexc); b.inputs['Roughness'].default_value=rough
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.08
    b.inputs['Transmission Weight'].default_value=trans; b.inputs['Metallic'].default_value=metal
    b.inputs['IOR'].default_value=1.4
    return m
BLUE=mat('blue','#1450c8'); AZ=mat('az','#1e91f9'); WHITE=mat('white','#d3e0f6',.3,.4)
NAVY=mat('navy','#12264f',.25); PALE=mat('pale','#a9cdfb',.25); GLASS=mat('glass','#bfe0ff',.12,.5,.92)

def fin(o, m, bev=0, seg=6, sub=0):
    o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=radians(40)
    if sub:
        s=o.modifiers.new('s','SUBSURF'); s.levels=sub; s.render_levels=sub
    for p in o.data.polygons: p.use_smooth=True
    return o
def box(sx,sy,sz,loc,m,bev=.1,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object
    o.scale=(sx,sy,sz); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return fin(o,m,bev)
def cyl(r,h,loc,m,bev=.1,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=128,location=loc,rotation=rot)
    return fin(bpy.context.object,m,bev)
def ball(r,loc,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=64,ring_count=32,location=loc)
    return fin(bpy.context.object,m)
def tube(pts,r,m,cyclic=False):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=10; c.use_fill_caps=True
    s=c.splines.new('POLY'); s.points.add(len(pts)-1); s.use_cyclic_u=cyclic
    for p,q in zip(s.points,pts): p.co=(*q,1)
    s.use_smooth=True
    o=bpy.data.objects.new('t',c); sc.collection.objects.link(o); c.materials.append(m)
    if not cyclic:
        for q in (pts[0],pts[-1]): ball(r,q,m)
    return o
def prism(pts,h,loc,m,bev=.06,rot=(0,0,0)):
    me=bpy.data.meshes.new('p'); bm=bmesh.new()
    f=bm.faces.new([bm.verts.new((x,y,-h/2)) for x,y in pts])
    e=bmesh.ops.extrude_face_region(bm,geom=[f])
    bmesh.ops.translate(bm,vec=(0,0,h),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    o=bpy.data.objects.new('p',me); o.location=loc; o.rotation_euler=rot; sc.collection.objects.link(o)
    return fin(o,m,bev)
def spark(R,h,loc,m,rot):
    me=bpy.data.meshes.new('s'); bm=bmesh.new(); R*=1.22
    rim=[bm.verts.new(((R if i%2==0 else R*.36)*cos(i*pi/4),(R if i%2==0 else R*.36)*sin(i*pi/4),0)) for i in range(8)]
    f=bm.verts.new((0,0,h*1.5)); k=bm.verts.new((0,0,-h*1.5))
    for i in range(8):
        j=(i+1)%8; bm.faces.new((rim[i],rim[j],f)); bm.faces.new((rim[j],rim[i],k))
    bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('s',me); o.location=loc; o.rotation_euler=rot; sc.collection.objects.link(o)
    return fin(o,m,0,0,4)
def person(loc,m,s=1.):
    prof=[(0,0),(.46,0),(.54,.05),(.56,.16),(.54,.42),(.46,.68),(.32,.86),(.16,.94),(0,.96)]
    me=bpy.data.meshes.new('b'); bm=bmesh.new(); N=48; rings=[]
    for r,z in prof[1:-1]: rings.append([bm.verts.new((r*cos(2*pi*i/N),r*sin(2*pi*i/N),z)) for i in range(N)])
    a=bm.verts.new((0,0,0)); b=bm.verts.new((0,0,.96))
    for i in range(N):
        j=(i+1)%N; bm.faces.new((a,rings[0][j],rings[0][i])); bm.faces.new((b,rings[-1][i],rings[-1][j]))
        for A,B in zip(rings,rings[1:]): bm.faces.new((A[i],A[j],B[j],B[i]))
    bm.to_mesh(me); bm.free()
    o=bpy.data.objects.new('b',me); o.location=loc; o.scale=(s,s,s); sc.collection.objects.link(o); fin(o,m,0,0,2)
    ball(.36*s,(loc[0],loc[1],loc[2]+1.3*s),m)
def arc(r,a0,a1,z,n=60): return [(r*cos(a0+(a1-a0)*i/n), r*sin(a0+(a1-a0)*i/n), z) for i in range(n+1)]

target=Vector((0,0,1)); ortho=4.2; cam_dir=Vector((1,-1.15,.82)); ground=0
if name=='data':
    for i,m in enumerate((NAVY,BLUE,AZ)): cyl(1.12,.5,(0,0,.27+i*.62),m,.13)
    for i in range(3): ball(.07,(.62,-.95,.27+i*.62),WHITE)
    spark(.78,.26,(.95,-.8,2.5),WHITE,(radians(68),0,radians(41))); spark(.34,.14,(1.35,-1.1,1.45),PALE,(radians(68),0,radians(41)))
    target=Vector((.15,-.1,1.18)); ortho=4.0
elif name=='clinical':
    R=(radians(-14),0,radians(26))
    import mathutils
    M=mathutils.Euler(R).to_matrix(); O=Vector((0,0,1.35))
    def P(x,y,z): return tuple(O+M@Vector((x,y,z)))
    box(2.0,.2,2.5,P(0,0,0),BLUE,.16,R); box(1.68,.1,2.1,P(0,-.14,-.08),WHITE,.09,R)
    box(.86,.26,.34,P(0,-.16,1.2),AZ,.1,R)
    for i,w in enumerate((.86,.62,.78)):
        z=.5-i*.5
        box(.24,.08,.24,P(-.54,-.22,z),AZ if i<2 else PALE,.05,R); box(w,.08,.15,P(-.24+w/2,-.22,z),PALE,.06,R)
    RR=(radians(90)+R[0],0,R[2])
    cyl(.52,.2,P(.78,-.34,-.92),AZ,.07,RR)
    tube([P(.55,-.5,-.94),P(.72,-.5,-1.12),P(1.03,-.5,-.72)],.065,WHITE)
    target=Vector((.1,-.1,1.28)); ortho=4.0; cam_dir=Vector((.75,-1.3,.42))
elif name=='arch':
    s=.92; g=1.0
    grid={(0,0,0):NAVY,(1,0,0):BLUE,(0,1,0):BLUE,(1,1,0):NAVY,(0,0,1):AZ,(0,1,1):WHITE,(1,1,1):BLUE}
    for (x,y,z),m in grid.items(): box(s,s,s,((x-.5)*g,(y-.5)*g,z*g+.47),m,.13)
    box(s,s,s,(.5,-.5,2.42),GLASS,.13); 
    box(s*.42,s*.42,s*.42,(.5,-.5,2.42),AZ,.07)
    target=Vector((0,0,1.38)); ortho=4.3; cam_dir=Vector((1,-1.0,.78))
elif name=='change':
    ball(.66,(0,0,1.25),WHITE)
    R=1.28
    for k,m in enumerate((BLUE,AZ)):
        a0=k*pi+.35; a1=a0+pi-.95
        T=radians(38)
        def tilt(p): x,y,z=p; return (x, y*cos(T)-z*sin(T), y*sin(T)+z*cos(T)+1.25)
        tube([tilt(p) for p in arc(R,a0,a1,0)],.2,m)
        e=Vector(tilt((R*cos(a1),R*sin(a1),0))); d=(Vector(tilt((-sin(a1),cos(a1),0)))-Vector((0,0,1.25))).normalized()
        bpy.ops.mesh.primitive_cone_add(radius1=.46,radius2=.04,depth=.72,vertices=96,location=e+d*.3); o=bpy.context.object
        o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); fin(o,m,.07)
    target=Vector((0,0,1.22)); ortho=3.9; cam_dir=Vector((.35,-1.2,.55)); ground=-.0
elif name=='deploy':
    cyl(2.15,.22,(0,0,-.11),WHITE,.09)
    for a in (150,205,25,335,90): person((1.35*cos(radians(a)),1.35*sin(radians(a)),0),PALE if a!=335 else PALE,.78)
    cyl(.74,.06,(0,-.25,.03),AZ,.03); person((0,-.25,.06),BLUE,1.02)
    target=Vector((0,0,.55)); ortho=5.1; cam_dir=Vector((.25,-1.3,.75)); ground=-.22
elif name=='project':
    cyl(2.15,.22,(0,0,-.11),WHITE,.09)
    for (x,y,z),m in {(-.36,.3,0):NAVY,(.36,.3,0):BLUE,(-.36,.3,1):AZ,(.36,.3,1):WHITE}.items(): box(.68,.68,.68,(x,y,.35+z*.71),m,.1)
    spark(.42,.16,(0,.2,2.05),AZ,(radians(75),0,radians(10)))
    for x,y,m in ((-1.4,-.25,BLUE),(1.4,-.25,BLUE),(-.62,-1.15,AZ),(.62,-1.15,BLUE)): person((x,y,0),m,.78)
    target=Vector((0,0,.62)); ortho=5.1; cam_dir=Vector((.25,-1.3,.75)); ground=-.22
elif name=='clients':
    box(1.25,1.1,2.5,(-.35,.2,1.25),BLUE,.12); box(1.0,1.0,1.55,(.75,-.05,.775),WHITE,.12)
    for r in range(4):
        for c in range(3): box(.2,.06,.26,(-.71+c*.36,-.37,.62+r*.5),PALE,.03)
    for r in range(2):
        for c in range(2): box(.22,.06,.26,(.55+c*.4,-.57,.6+r*.5),AZ,.03)
    target=Vector((.1,0,1.2)); ortho=3.9; cam_dir=Vector((.7,-1.2,.55))
elif name=='leaders':
    person((0,0,0),BLUE,1.25)
    for a,m in ((200,PALE),(340,AZ),(65,WHITE),(270,PALE)):
        x,y=1.45*cos(radians(a)),1.45*sin(radians(a)); 
        person((x,y,0),m,.52)
    tube(arc(1.45,0,2*pi,.05,120)[:-1],.045,AZ,True)
    target=Vector((0,0,.85)); ortho=4.3; cam_dir=Vector((.3,-1.2,.72))
elif name=='experts':
    person((-.2,0,0),AZ,1.35)
    spark(.72,.24,(.95,-.45,2.05),BLUE,(radians(75),0,radians(16))); spark(.32,.13,(1.3,-.5,1.1),PALE,(radians(75),0,radians(16)))
    target=Vector((.18,0,1.12)); ortho=3.7; cam_dir=Vector((.3,-1.3,.45))


d=cam_dir.normalized()
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
cam.type='PERSP'; cam.lens=85; dist=ortho*85/36*1.02
co.location=target+d*dist; co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler()
side=Vector((0,0,1)).cross(d).normalized(); up=d.cross(side)
def area(pos,size,power,col=(1,1,1)):
    l=bpy.data.lights.new('l','AREA'); l.size=size; l.energy=power; l.color=col
    o=bpy.data.objects.new('l',l); o.location=target+pos; o.rotation_euler=(-pos).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
area(-side*4+up*5+d*3,4,520); area(side*5+up*1.5+d*2,3,220,(.8,.9,1)); area(up*4-d*5,4,420,(.75,.87,1))
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.82,.9,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.75
r=sc.render; r.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=spp; sc.cycles.use_denoising=True; sc.cycles.max_bounces=8
r.film_transparent=True; r.resolution_x=r.resolution_y=res; r.threads_mode='FIXED'; r.threads=2
sc.view_settings.view_transform='Standard'
r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'; r.filepath=out
bpy.ops.render.render(write_still=True)
