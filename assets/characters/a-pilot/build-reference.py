import bpy, math, os, json
from mathutils import Vector, Quaternion
from pathlib import Path
from math import sin,cos,pi
OUT=Path(os.environ['CITY_A_PILOT'])
ASSET=Path(os.environ['CITY_A_GLB'])
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def mat(name,c,rough=.8):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough;return m
wool=mat('Charcoal wool',(.07,.085,.097));pants=mat('Graphite trousers',(.05,.06,.073));shirt=mat('Ivory cotton',(.82,.80,.72));skin=mat('Warm skin',(.54,.30,.21));hair=mat('Dark brown hair',(.045,.027,.02));shoe=mat('Black leather',(.035,.032,.031),.5);sole=mat('Rubber',(.055,.055,.05));eye=mat('Eye white',(.81,.79,.72));iris=mat('Brown iris',(.10,.059,.034));lip=mat('Muted lips',(.36,.14,.12));buttons=mat('Horn buttons',(.12,.11,.09));belt=mat('Leather belt',(.12,.07,.045))
arm=bpy.data.armatures.new('City humanoid skeleton');rig=bpy.data.objects.new('CityRig',arm);bpy.context.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig;rig.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
def bone(name,h,t,parent=None):
 b=arm.edit_bones.new(name);b.head=h;b.tail=t
 if parent:b.parent=arm.edit_bones[parent]
 return b
bone('Hips',(0,0,.92),(0,0,1.04));bone('Spine',(0,0,1.04),(0,0,1.22),'Hips');bone('Chest',(0,0,1.22),(0,0,1.45),'Spine');bone('Neck',(0,0,1.45),(0,0,1.56),'Chest');bone('Head',(0,0,1.56),(0,0,1.78),'Neck')
for s,sgn in [('L',1),('R',-1)]:
 def p(x,y,z):return (x*sgn,y,z)
 bone('Clavicle.'+s,p(.035,0,1.43),p(.19,0,1.43),'Chest')
 bone('UpperArm.'+s,p(.19,0,1.43),p(.285,0,1.17),'Clavicle.'+s)
 bone('Forearm.'+s,p(.285,0,1.17),p(.32,-.01,.92),'UpperArm.'+s)
 bone('Hand.'+s,p(.32,-.01,.92),p(.335,-.015,.80),'Forearm.'+s)
 bone('Thigh.'+s,p(.098,0,.94),p(.10,-.01,.51),'Hips')
 bone('Shin.'+s,p(.10,-.01,.51),p(.10,.015,.11),'Thigh.'+s)
 bone('Foot.'+s,p(.10,.015,.11),p(.10,-.13,.055),'Shin.'+s)
 bone('Toe.'+s,p(.10,-.13,.055),p(.10,-.20,.045),'Foot.'+s)
bpy.ops.object.mode_set(mode='OBJECT')
# Cross-section surfaces, smooth anatomical silhouettes, intentionally simple style.
def make_mesh(name,verts,faces,material,weights):
 me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update();ob=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(ob);ob.data.materials.append(material)
 for f in me.polygons:f.use_smooth=True
 groups={}
 for i,ws in enumerate(weights):
  for b,w in ws.items():
   if w<=0:continue
   if b not in groups:groups[b]=ob.vertex_groups.new(name=b)
   groups[b].add([i],w,'REPLACE')
 ob.parent=rig;mod=ob.modifiers.new('Skin','ARMATURE');mod.object=rig;return ob
def blend(a,b,t):
 t=max(0,min(1,t));return {a:1-t,b:t} if a!=b else {a:1}
def loft(name,rings,material,ws,N=32,fold=0):
 # rings: z, centerX, centerY, radiusX, radiusY
 verts=[];weights=[]
 for k,(z,x,y,rx,ry) in enumerate(rings):
  for j in range(N):
   a=2*pi*j/N;r=1+fold*sin(5*a+z*28)*sin(pi*k/max(1,len(rings)-1))
   verts.append((x+rx*cos(a)*r,y+ry*sin(a)*r,z));weights.append(ws(z))
 faces=[]
 for k in range(len(rings)-1):
  for j in range(N):faces.append((k*N+j,k*N+(j+1)%N,(k+1)*N+(j+1)%N,(k+1)*N+j))
 faces.append(tuple(reversed(range(N))));faces.append(tuple((len(rings)-1)*N+j for j in range(N)))
 return make_mesh(name,verts,faces,material,weights)
def uv(name,loc,scale,material,b,N=24,R=16):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=N,ring_count=R,location=loc);o=bpy.context.object;o.name=name;o.scale=scale;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(material)
 for f in o.data.polygons:f.use_smooth=True
 g=o.vertex_groups.new(name=b);g.add(list(range(len(o.data.vertices))),1,'REPLACE');o.parent=rig;m=o.modifiers.new('Skin','ARMATURE');m.object=rig;return o
def torso_weight(z):
 if z<1.10:return blend('Hips','Spine',(z-.98)/.18)
 return blend('Spine','Chest',(z-1.10)/.22)
loft('Tailored jacket',[(.92,0,0,.156,.095),(.97,0,0,.175,.112),(1.05,0,.002,.171,.112),(1.12,0,.003,.15,.103),(1.19,0,.006,.165,.112),(1.28,0,.012,.191,.126),(1.36,0,.014,.207,.116),(1.41,0,.015,.204,.097),(1.45,0,.009,.155,.077),(1.47,0,0,.069,.061)],wool,torso_weight,48,.015)
loft('Trousers waist and seat',[(.83,0,.012,.15,.089),(.88,0,.014,.169,.113),(.95,0,.012,.168,.109),(1.0,0,.009,.153,.096)],pants,lambda z:{'Hips':1},40)
for s,sgn in [('L',1),('R',-1)]:
 def L(z,x,y,rx,ry):return (z,x*sgn,y,rx,ry)
 def lw(z):
  if z>.83:return blend('Thigh.'+s,'Hips',(z-.83)/.11*.45)
  return blend('Shin.'+s,'Thigh.'+s,(z-.43)/.16)
 loft('Trouser leg '+s,[L(.09,.10,.014,.056,.065),L(.14,.10,.014,.065,.067),L(.22,.10,.016,.067,.067),L(.34,.102,.008,.069,.072),L(.44,.102,-.007,.065,.068),L(.51,.102,-.015,.074,.073),L(.58,.10,-.01,.078,.081),L(.70,.10,.004,.086,.092),L(.82,.098,.005,.091,.102),L(.91,.093,.003,.088,.098)],pants,lw,32,.035)
 def aw(z):
  if z>1.34:return blend('UpperArm.'+s,'Clavicle.'+s,(z-1.34)/.12*.55)
  return blend('Forearm.'+s,'UpperArm.'+s,(z-1.10)/.14)
 loft('Jacket sleeve '+s,[L(.93,.321,-.01,.044,.048),L(.98,.317,-.006,.049,.052),L(1.05,.306,0,.055,.055),L(1.13,.291,0,.058,.056),L(1.18,.282,0,.06,.062),L(1.24,.26,.004,.067,.069),L(1.32,.23,.004,.072,.077),L(1.39,.203,.005,.072,.079),L(1.44,.184,.006,.055,.063)],wool,aw,32,.035)
 loft('Shirt cuff '+s,[L(.918,.322,-.01,.041,.046),L(.942,.321,-.01,.046,.048)],shirt,lambda z:{'Forearm.'+s:1},24)
 loft('Hand '+s,[L(.79,.337,-.023,.024,.021),L(.81,.335,-.024,.035,.025),L(.85,.33,-.021,.038,.026),L(.89,.325,-.012,.03,.025),L(.92,.321,-.01,.025,.025)],skin,lambda z:{'Hand.'+s:1},24)
 uv('Thumb '+s,(sgn*.304,-.039,.86),(.014,.019,.038),skin,'Hand.'+s)
 # Shoe elliptical ring from sole to instep; sole sits on ground.
 loft('Shoe '+s,[L(.017,.10,-.073,.063,.133),L(.035,.10,-.077,.065,.138),L(.060,.10,-.068,.064,.125),L(.087,.10,-.025,.057,.086),L(.12,.10,.005,.05,.058)],shoe,lambda z:{'Foot.'+s:1},32)
 loft('Outsole '+s,[L(.002,.10,-.074,.064,.134),L(.021,.10,-.074,.065,.135)],sole,lambda z:{'Foot.'+s:1},32)
 # three seam buttons
 for i in range(3):uv('Cuff button',(sgn*.361,-.008,.98+i*.019),(.006,.009,.009),buttons,'Forearm.'+s,12,8)
loft('Neck',[(1.42,0,0,.064,.055),(1.50,0,0,.052,.049),(1.57,0,-.005,.053,.051)],skin,lambda z:blend('Neck','Head',(z-1.52)/.08),32)
# Jaw, cheek, temples, skull; front is -Y.
loft('Head',[(1.535,0,-.018,.034,.039),(1.55,0,-.024,.056,.059),(1.575,0,-.013,.071,.071),(1.60,0,-.006,.081,.079),(1.63,0,.001,.085,.082),(1.66,0,.003,.083,.086),(1.69,0,.008,.082,.084),(1.73,0,.011,.078,.079),(1.76,0,.011,.065,.066),(1.785,0,.011,.041,.045),(1.796,0,.011,.009,.012)],skin,lambda z:{'Head':1},48)
for s in [-1,1]:
 uv('Ear',(s*.082,.002,1.623),(.018,.021,.032),skin,'Head')
 uv('Eye',(s*.034,-.077,1.649),(.018,.007,.0085),eye,'Head')
 uv('Iris',(s*.034,-.083,1.649),(.006,.0028,.006),iris,'Head',16,10)
 uv('Eyebrow',(s*.034,-.078,1.667),(.024,.006,.0045),hair,'Head',20,10)
uv('Nose bridge',(0,-.080,1.631),(.013,.014,.027),skin,'Head');uv('Nose tip',(0,-.096,1.617),(.016,.017,.012),skin,'Head')
uv('Lower lip',(0,-.080,1.584),(.026,.0055,.006),lip,'Head')
# Sculpted hair cap with a higher hairline at temples and irregular combed surface.
verts=[];faces=[];N=64;R=18
for i in range(R+1):
 for j in range(N):
  a=j*2*pi/N;front=max(0,-sin(a));end=1.98-.66*front;theta=.015+(end-.015)*i/R
  wave=1+.022*sin(18*a+theta*4)*sin(theta)**2
  verts.append((.087*sin(theta)*cos(a)*wave,.012+.091*sin(theta)*sin(a)*wave,1.688+.119*cos(theta)+.002*sin(6*a)*sin(theta)))
for i in range(R):
 for j in range(N):faces.append((i*N+j,i*N+(j+1)%N,(i+1)*N+(j+1)%N,(i+1)*N+j))
make_mesh('Combed hair',verts,faces,hair,[{'Head':1} for v in verts])
# inset shirt and lapel patches on jacket, fabric follows torso weights.
def patch(name,verts,material):
 o=make_mesh(name,verts,[tuple(range(len(verts)))],material,[torso_weight(v[2]) for v in verts]);s=o.modifiers.new('Fabric thickness','SOLIDIFY');s.thickness=.003;return o
patch('Open shirt front',[(-.066,-.071,1.46),(.066,-.071,1.46),(.052,-.122,1.31),(.012,-.115,1.12),(-.012,-.115,1.12),(-.052,-.122,1.31)],shirt)
for s in [-1,1]:
 patch('Notched lapel',[(s*.066,-.075,1.46),(s*.14,-.098,1.39),(s*.105,-.121,1.33),(s*.14,-.116,1.30),(s*.015,-.118,1.115),(s*.047,-.125,1.32)],wool)
 patch('Pocket welt',[(s*.075,-.113,1.03),(s*.132,-.104,1.03),(s*.132,-.105,1.011),(s*.075,-.115,1.011)],wool)
for z in [1.01,1.10,1.18]:uv('Jacket button',(.015,-.119,z),(.009,.005,.009),buttons,'Spine' if z>1.1 else 'Hips',16,10)
# Bake six in-place actions. World axis rotations are transformed into each rest bone basis.
rig.animation_data_create()
def rotation(name,rx=0,ry=0,rz=0):
 b=rig.pose.bones[name];basis=b.bone.matrix_local.to_quaternion();q=Quaternion((1,0,0),rx)@Quaternion((0,1,0),ry)@Quaternion((0,0,1),rz);b.rotation_mode='QUATERNION';b.rotation_quaternion=basis.inverted()@q@basis
def animate(name,duration):
 frames=int(duration*30)
 action=bpy.data.actions.new(name);rig.animation_data.action=action
 for i in range(0,frames+1,2):
  u=i/frames;phase=2*pi*u
  for b in rig.pose.bones:b.rotation_mode='QUATERNION';b.rotation_quaternion=(1,0,0,0);b.location=(0,0,0)
  amp=.42 if name=='Walk' else .72 if name=='Run' else 0
  if name=='Idle':
   rotation('Chest',.015*sin(phase),.012*sin(phase));rotation('Head',0,.012*sin(phase),.03*sin(phase))
  elif name in ['Walk','Run']:
   for s,off in [('L',0),('R',pi)]:
    f=phase+off;rotation('Thigh.'+s,amp*sin(f));rotation('Shin.'+s,-max(0,sin(f+.75))*(.62 if name=='Walk' else 1.03));rotation('Foot.'+s,.2*sin(f+.6));rotation('UpperArm.'+s,-.7*amp*sin(f));rotation('Forearm.'+s,-.14-(.18 if name=='Run' else .07)*max(0,sin(f)))
   rotation('Chest',-.07 if name=='Run' else -.025,0,.045*sin(phase));rotation('Hips',0,0,-.045*sin(phase))
  elif name.startswith('Strafe'):
   direction=1 if name.endswith('Left') else -1
   for s,off in [('L',0),('R',pi)]:
    f=phase+off;rotation('Thigh.'+s,.045*sin(f),direction*.28*sin(f));rotation('Shin.'+s,-.25*max(0,sin(f)));rotation('UpperArm.'+s,0,.07*direction*sin(f))
   rotation('Chest',0,-direction*.035,0)
  else:
   k=sin(pi*u);rotation('Chest',-.12*k)
   for s in ['L','R']:rotation('Thigh.'+s,.45*k);rotation('Shin.'+s,-.72*k);rotation('UpperArm.'+s,-.44*k);rotation('Forearm.'+s,-.25*k)
  for b in rig.pose.bones:b.keyframe_insert(data_path='rotation_quaternion',frame=1+i,group=b.name)
 # add final key if odd frame number
 if frames%2:
  for b in rig.pose.bones:b.keyframe_insert(data_path='rotation_quaternion',frame=1+frames,group=b.name)
 rig.animation_data.action=None
 tr=rig.animation_data.nla_tracks.new();tr.name=name;strip=tr.strips.new(name,1,action);tr.mute=True
 return tr
tracks=[animate(n,d) for n,d in [('Idle',2),('Walk',1),('Run',.8),('StrafeLeft',1),('StrafeRight',1),('Jump',.8)]]
for b in rig.pose.bones:b.rotation_quaternion=(1,0,0,0)
for tr in tracks:tr.mute=False
# Export before setting up review camera.
bpy.context.scene.render.fps=30
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'city-reference.blend'))
bpy.ops.export_scene.gltf(filepath=str(ASSET),export_format='GLB',export_animations=True,export_animation_mode='NLA_TRACKS',export_apply=False)
# review using workbench material colors, fixed studio light and ground.
for tr in tracks:tr.mute=True
bpy.context.scene.frame_set(1)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.007));ground=bpy.context.object;ground.name='Review ground';ground.data.materials.append(mat('Review background',(.20,.22,.24)))
bpy.ops.object.camera_add();cam=bpy.context.object;bpy.context.scene.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=2.12
sc=bpy.context.scene;sc.render.engine='BLENDER_WORKBENCH';sc.render.resolution_x=720;sc.render.resolution_y=920;sc.render.resolution_percentage=100
sh=sc.display.shading;sh.light='STUDIO';sh.studiolight_rotate_z=.45;sh.color_type='MATERIAL';sh.show_shadows=True;sh.show_cavity=True;sh.cavity_type='BOTH';sh.background_type='WORLD'
for name,pos in [('front',(2.4,-5,2.4)),('side',(5,-.4,2.1)),('back',(2.4,5,2.4))]:
 cam.location=pos;cam.rotation_euler=(Vector((0,0,.91))-cam.location).to_track_quat('-Z','Y').to_euler();sc.render.filepath=str(OUT/(name+'.png'));bpy.ops.render.render(write_still=True)
print('A_PILOT_DONE')

