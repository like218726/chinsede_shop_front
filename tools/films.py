"""Render the original Aurevia concept films with Blender 5.1."""
import bpy as b, math as m, sys, os
from mathutils import Vector
from math import pi, sin, cos, radians as rad
args=sys.argv[sys.argv.index('--')+1:]
film=args[0]
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='BLENDER_WORKBENCH'
s.render.resolution_x=1152
s.render.resolution_y=720
s.render.resolution_percentage=100
s.render.fps=24
s.frame_end=192
s.display.render_aa='8'
sh=s.display.shading
sh.light='STUDIO'
sh.studio_light='paint.sl'
sh.color_type='MATERIAL'
sh.show_shadows=True
sh.shadow_intensity=.32
sh.show_cavity=True
sh.cavity_type='BOTH'
sh.curvature_ridge_factor=.6
sh.curvature_valley_factor=1.3
sh.cavity_valley_factor=1.3
s.display.matcap_ssao_distance=.25
s.view_settings.view_transform='Standard'
def material(name,col,metal=0,rough=.38):
 a=b.data.materials.new(name)
 a.diffuse_color=tuple((x/255)**2.2 for x in bytes.fromhex(col))+(1,)
 a.metallic=metal
 a.roughness=rough
 return a
ivory=material('porcelain','f8f6ed')
trim=material('champagne','d7ac78',.65,.25)
steel=material('titanium','a4b3b7',.8,.2)
dark=material('graphite','173036',.26)
glass=material('display','081c27',.35,.15)
teal=material('turquoise','41e9df')
grey=material('silicone','c1c9c7')
led=material('diode','ff4641')
blush=material('rose','ffada0')
pine=material('sage','557c64')
wood=material('ash','b99470')
sand=material('linen','dfcdb3')
ground=material('studio',{'aqua':'b7ded8','halo':'e4bdb1','room':'eee3cc'}[film])
def finish(mat,bevel=0):
 o=b.context.object
 o.data.materials.append(mat)
 if bevel:
  mod=o.modifiers.new('Radiused edges','BEVEL')
  mod.width=bevel
  mod.segments=6
  mod.harden_normals=True
  o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def cube(p,d,mat=ivory,r=.04,rot=(0,0,0)):
 b.ops.mesh.primitive_cube_add(size=1,location=p)
 o=b.context.object
 for v in o.data.vertices:v.co=Vector([v.co[i]*d[i] for i in range(3)])
 o.rotation_euler=rot
 return finish(mat,min(r,min(d)*.49))
def cyl(p,r,h,mat=ivory,rot=(0,0,0)):
 b.ops.mesh.primitive_cylinder_add(vertices=48,radius=r,depth=h,location=p,rotation=rot)
 return finish(mat,min(.025,h/4,r/4))
def wire(pts,r,mat=grey):
 c=b.data.curves.new('wire','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=4
 sp=c.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1)
 for p,co in zip(sp.bezier_points,pts):
  p.co=co;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
 o=b.data.objects.new('tube',c);s.collection.objects.link(o);o.data.materials.append(mat)
 return o
def label(p,text,size,mat=ivory,rot=(pi/2,0,0)):
 b.ops.object.text_add(location=p,rotation=rot)
 o=b.context.object;o.data.body=text;o.data.size=size;o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.extrude=.001
 return finish(mat)
def wheels(x,y):
 for a in [-x,x]:
  for d in [-y,y]:
   cyl((a,d,.112),.11,.085,dark,(0,pi/2,0))
   cyl((a,d,.112),.062,.10,steel,(0,pi/2,0))
   cyl((a,d,.218),.04,.15,steel)
def aqua():
 wheels(.57,.42)
 cube((0,0,.32),(1.56,1.25,.14),trim,.07)
 cube((0,.06,1.05),(1.49,1.12,1.44),ivory,.16)
 cube((0,-.56,.57),(1.42,.34,.19),ivory,.08)
 cube((0,-.54,1.13),(1.23,.07,.96),trim)
 cube((0,-.59,1.13),(1.16,.06,.89),dark)
 for i,mat in enumerate([teal,grey,blush,trim]):
  x=(i-1.5)*.276
  cyl((x,-.7,1.03),.112,.68,ivory)
  cyl((x,-.7,1.01),.114,.42,mat)
  cyl((x,-.7,1.395),.116,.11,steel)
  cyl((x,-.7,1.485),.064,.11,ivory)
  label((x,-.816,1.04),chr(65+i),.095,dark)
 for side in [-1,1]:
  cube((side*.84,.02,1.53),(.27,1.05,.1),trim)
  for j in range(3):
   x=side*.89;y=(j-1)*.36
   cyl((x,y,1.84),.087,.82)
   cyl((x,y,2.12),.09,.07,trim)
   cyl((x,y,2.28),.058,.18,steel)
   cyl((x,y,2.4),.068+j*.027,.08,steel)
   wire([(x,y,1.41),(x*1.21,y,.45+j*.12),(x*1.29,y+.38,.31+j*.12),(x*.8,.53,1.1)],.023)
  for i in range(9):cube((side*.746,.24,.72+i*.05),(.008,.35,.016),dark)
 cube((0,.06,1.73),(1.62,1.31,.18),trim,.08)
 cube((0,.08,1.98),(1.31,.92,.54),ivory,.12)
 angle=rad(27)
 def coord(x,y,z):return (x,-.135+y*cos(angle)-z*sin(angle),2.17+y*sin(angle)+z*cos(angle))
 rot=(angle,0,0)
 for z,w,h,d,mat in [(0,1.59,1.37,.18,ivory),(.096,1.49,1.27,.045,trim),(.126,1.42,1.2,.036,glass)]:
  cube(coord(0,0,z),(w,h,d),mat,.08,rot)
 label(coord(0,.43,.148),'A U R E V I A',.078,ivory,rot)
 for r,mat in [(.293,teal),(.257,steel)]:
  b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=.009,location=coord(0,.032,.151),rotation=rot)
  finish(mat)
 label(coord(0,.04,.155),'AQUA',.106,teal,rot)
 for i in range(4):cube(coord((i-1.5)*.28,-.405,.15),(.23,.085,.007),teal if i==0 else steel,.003,rot)
def halo():
 for x in [-1.2,1.2]:
  cube((x,0,.1),(.37,1.75,.2),trim,.09)
  cube((x,0,.045),(.33,1.72,.09),dark)
 for r,mat in [(1.21,ivory),(1.094,blush)]:
  n=80
  verts=[(r*cos(pi*i/n),y,.15+r*sin(pi*i/n)) for i in range(n+1) for y in [-.84,.84]]
  mesh=b.data.meshes.new('arch');mesh.from_pydata(verts,[],[(j,j+1,j+3,j+2) for j in range(0,n*2,2)])
  o=b.data.objects.new('Canopy',mesh);s.collection.objects.link(o);mesh.materials.append(mat)
  mod=o.modifiers.new('Shell','SOLIDIFY');mod.thickness=.17 if mat==ivory else .025;mod.offset=0
  bev=o.modifiers.new('Edges','BEVEL');bev.width=.027;bev.segments=4
 for i in range(23):
  a=(i+.5)*pi/23
  for j in range(13):
   cyl((1.076*cos(a),(j-6)*.121,.15+1.076*sin(a)),.036,.027,led,(0,pi/2-a,0))
 cube((0,-.05,1.44),(.64,.67,.098),trim)
 cube((0,-.05,1.49),(.59,.62,.04),glass)
 label((0,.038,1.513),'HALO',.129,teal,(0,0,0))
 for x in [-.15,0,.15]:cyl((x,-.19,1.514),.035,.009,ivory)
 for x in [-1.3,1.3]:
  for i in range(5):cube((x*.976,(i-2)*.14,.35),(.025,.034,.21),grey,.01,(0,-.15 if x>0 else .15,0))
def room():
 cube((0,0,.1),(2.3,1.19,.2),ivory,.1)
 cube((0,0,.245),(2.02,1,.12),trim)
 cube((0,0,.71),(1.1,.74,.86),ivory,.12)
 cube((0,0,1.14),(2.5,1.08,.18),trim)
 cube((0,0,1.37),(1.67,1.44,.36),ivory,.17)
 cube((1.45,0,1.24),(1.28,1.42,.34),ivory,.15,(0,.2,0))
 cube((-1.47,0,1.795),(1.56,1.44,.35),ivory,.16,(0,.61,0))
 cube((-1.84,0,2.25),(.52,1.15,.24),sand,.11,(0,.61,0))
 for y in [-.76,.76]:
  cube((-.28,y,1.62),(.13,.08,.64),steel)
  cube((-.28,y,1.95),(1.04,.24,.16),sand,.078)
 for i in range(3):
  cube((1.48,0,1.52+i*.1),(.58,1,.098),pine if i==1 else sand,.047,(0,.2,0))
 prev=set(s.objects);aqua()
 b.ops.object.empty_add(location=(-2.85,.55,0))
 parent=b.context.object;parent.rotation_euler.z=.47
 for o in set(s.objects)-prev-{parent}:o.parent=parent
 prev=set(s.objects)
 wheels(.59,.39)
 for z in [.35,.96,1.61]:cube((0,0,z),(1.37,.93,.085),ivory)
 for x in [-.61,.61]:
  for y in [-.394,.394]:cyl((x,y,1),.034,1.62,trim)
 cube((0,0,1.43),(1.13,.82,.29),ivory)
 cube((0,-.426,1.43),(.39,.05,.05),trim)
 for i in range(4):
  cyl(((i-1.5)*.23,0,1.87),.086,.41,ivory)
  cyl(((i-1.5)*.23,0,2.1),.043,.078,trim)
 b.ops.object.empty_add(location=(2.67,1.05,0));parent=b.context.object;parent.rotation_euler.z=-.34
 for o in set(s.objects)-prev-{parent}:o.parent=parent
cube((0,0,-.09),(150,150,.16),ground)
globals()[film]()
b.ops.object.camera_add()
cam=b.context.object;s.camera=cam;cam.data.type='ORTHO'
for i in range(1,194):
 t=(i-1)/192*2*pi
 a=.84*sin(t)
 f=(1-cos(t))/2
 z,scale,pitch={'aqua':(1.26+f*.67,5.65-f*2.65,.35+f*.59),'halo':(.72,5.12-f*1.59,.38+.3*sin(t+.14)),'room':(1.22,10.7-f*2.3,.36+.87*f)}[film]
 target=Vector((0,-.24*f,z))
 cam.location=target+12*Vector((sin(a)*cos(pitch),-cos(a)*cos(pitch),sin(pitch)))
 cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
 cam.data.ortho_scale=scale
 cam.keyframe_insert('location',frame=i);cam.keyframe_insert('rotation_euler',frame=i);cam.data.keyframe_insert('ortho_scale',frame=i)
base=os.path.abspath('tools/concepts/'+film)
s.frame_set(23)
s.render.filepath=base+'.jpg';s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=94
b.ops.render.render(write_still=True)
if 'test' not in args:
 s.render.filepath=base+'.mp4'
 s.render.image_settings.media_type='VIDEO'
 s.render.ffmpeg.format='MPEG4';s.render.ffmpeg.codec='H264';s.render.ffmpeg.constant_rate_factor='HIGH'
 b.ops.render.render(animation=True)
