import numpy as np, json, subprocess, pathlib, math
from scipy import signal
from scipy.io.wavfile import write
P=pathlib.Path('public/universe/horizon'); M=json.loads((P/'manifest.json').read_text())
SR=44100; BPM=112; B=60/BPM; NBAR=80; T=NBAR*4*B+8
mix=np.zeros((int(T*SR),2),np.float32); rng=np.random.default_rng(42); cache={}; count=0
def put(x,t,g,pan=0):
 global count
 i=max(0,int(t*SR)); n=min(len(x),len(mix)-i)
 if n<=0:return
 x=x[:n]*g; pan=np.clip(pan,-1,1); mix[i:i+n,0]+=x*np.sqrt((1-pan)/2);mix[i:i+n,1]+=x*np.sqrt((1+pan)/2);count+=1
def get(inst,n):
 s=min(M[inst],key=lambda x:abs(x['midi']-n)); key=s['file']
 if key not in cache:
  x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(P/key),'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32)
  cache[key]=x/(max(np.max(np.abs(x)),.001))
 return cache[key],2**((n-s['midi'])/12),s
def note(inst,n,t,d,g,pan=0,attack=.025,release=.25):
 x,rate,s=get(inst,n); length=int((d+release)*SR); pos=np.arange(length)*rate
 if pos[-1]>=len(x)-1:
  a=int(s['loop'][0]*SR); e=min(int(s['loop'][1]*SR),len(x)-2)
  if e>a+1000: pos=np.where(pos<e,pos,a+(pos-a)%(e-a))
  else: pos=np.minimum(pos,len(x)-2)
 y=np.interp(pos,np.arange(len(x)),x).astype(np.float32)
 env=np.minimum(1,np.arange(length)/max(1,attack*SR))*np.minimum(1,np.maximum(0,(length-np.arange(length))/(release*SR)))
 put(y*env,t,g,pan)
def horn(n,t,d,g,pan=0):
 note('horn',n,t,d,g,pan,.05,.35)
 # A breathy reed/brass reinforcement with a brief upward pitch scoop.
 f=440*2**((n-69)/12); u=np.arange(int((d+.3)*SR))/SR
 phase=2*np.pi*np.cumsum(f*(1-.025*np.exp(-u/.09)+.006*np.sin(2*np.pi*5.1*u)))/SR
 y=sum(np.sin(phase*k)*v for k,v in [(1,.5),(2,.31),(3,.24),(4,.16),(5,.1),(7,.055)])
 env=np.minimum(1,u/.13)*np.minimum(1,np.maximum(0,(d+.3-u)/.3))
 put(np.tanh(y*1.4)*env,t,g*.42,pan)
def drum(kind,t,g,pan=0):
 d={'kick':.65,'low':.8,'rim':.16,'metal':.42}[kind];u=np.arange(int(d*SR))/SR; noise=rng.normal(0,1,len(u))
 if kind=='kick':
  phase=2*np.pi*(45*u+65*.035*(1-np.exp(-u/.035)));y=np.sin(phase)*np.exp(-u*9)+.15*noise*np.exp(-u*80)
 elif kind=='low':
  phase=2*np.pi*(70*u+80*.025*(1-np.exp(-u/.025)));y=(np.sin(phase)+.35*np.sin(phase*1.54))*np.exp(-u*7)+.15*noise*np.exp(-u*35)
 elif kind=='rim':
  y=(.5*noise+.5*np.sin(2*np.pi*720*u))*np.exp(-u*29)
 else:
  y=(noise-np.roll(noise,1))*.35*np.exp(-u*11)+.2*np.sin(2*np.pi*2650*u)*np.exp(-u*9)
 put(y,t,g,pan)
def sub(n,t,d,g):
 u=np.arange(int(d*SR))/SR;f=440*2**((n-69)/12)
 y=np.sin(2*np.pi*f*u)+.2*np.sin(4*np.pi*f*u)
 put(y*np.minimum(1,u/.025)*np.minimum(1,np.maximum(0,(d-u)/.10)),t,g)
# Original, deliberately asymmetric brass motif; C# harmonic minor with D natural as a Phrygian colour.
H=[(37,[49,56,61,64]),(37,[49,56,61,62]),(33,[45,52,57,61]),(32,[44,56,60,63]),(37,[49,56,61,64]),(30,[42,49,54,57]),(38,[50,57,62,66]),(32,[44,56,60,63])]
motifs=[[(0,61,1.35),(1.5,62,.45),(2,68,1.35),(3.5,64,.38)],[(0,66,1.1),(1.25,64,.65),(2,62,.8),(3,61,.9)],[(0,57,.8),(1,61,.85),(2,64,.8),(3,66,.85)],[(0,68,2.1),(2.5,66,.55),(3.25,63,.65)]]
for bar in range(NBAR):
 t=bar*4*B; bass,ch=H[bar%8]; phase=bar//8
 # Intro, ignition, shear, turbulence, release, peak, afterglow.
 level=[.28,.45,.72,.90,.96,.48,.92,1.,.80,.23][phase]
 if bar<4 or bar>=76: level*=.65
 note('pedal',bass-12,t,4*B,.10*level,0,.24,.8)
 note('organ',bass,t,4*B,.08*level,0,.16,.65)
 for j,n in enumerate(ch[1:]):
  note('viola' if j==0 else 'violin',n+12*(j==2),t,4*B,.033*level,[-.48,.26,.56][j],.38,.8)
 if phase in [0,5,9]:
  for j,n in enumerate([ch[1],ch[2],ch[3],ch[2]]):note('cello',n,t+j*B,.8*B,.07*level,-.2,.06,.25)
 else:
  # Slower outer orbit 3+3+2, faster inner flow in triplets.
  for j in [0,3,6]:
   note('celloS',bass+12,t+j*B/2,.43*B,.105*level,-.30,.012,.09)
   note('bass',bass,t+j*B/2,.48*B,.08*level,.12,.02,.1)
  for j in range(12):
   n=ch[1+(j%3)]+(12 if phase>=6 and j%4==3 else 0)
   note('violinS',n,t+j*B/3,.21*B,.047*level*(1.3 if j%4==0 else .7),.38,.01,.09)
  for j in [0,1.5,2.75]:
   sub(bass-12,t+j*B,.58*B,.095*level)
  for j in [0,2,3.5]:drum('kick',t+j*B,.27*level)
  for j in [1.5,2.75]:drum('low',t+j*B,.23*level,-.17)
  for j in [1,3]:drum('rim',t+j*B,.11*level,.2)
  for j in range(8):
   if phase>=2:drum('metal',t+j*B/2,.036*level*(1.7 if j%3==0 else .7),(-1)**j*.45)
 if phase in [1,2,3,4,6,7,8] and (bar%8<4 or phase in [4,7]):
  for at,n,d in motifs[bar%4]:
   horn(n,t+at*B,d*B,.17*level,-.18)
   if phase in [4,7,8]:horn(n-12,t+at*B,d*B,.10*level,.18)
 if phase in [3,4,6,7] and bar%4==3:
  for j in range(4):drum('low',t+(2+j*.5)*B,.19*level,(-1)**j*.3)
 if phase in [6,7,8]:
  for j,n in enumerate(ch):note('organ',n,t,4*B,.042*level,0,.14,.4)
 if phase in [0,5,9] and bar%4==0:
  horn(56 if bar%8==0 else 61,t,2.7*B,.095*level,-.3)
# Stereo room reflections, soft saturation, mastering and tail.
for delay,amp in [(0.113,.09),(.191,.065),(.317,.045),(.49,.03)]:
 k=int(delay*SR);mix[k:,0]+=mix[:-k,1]*amp;mix[k:,1]+=mix[:-k,0]*amp
mix=np.tanh(mix*1.55)
fade=int(6*SR);mix[:SR]*=np.linspace(0,1,SR)[:,None];mix[-fade:]*=np.linspace(1,0,fade)[:,None]
mix*=.92/max(np.max(np.abs(mix)),1e-5)
out='/tmp/odeon-accretion.wav';write(out,SR,(mix*32767).astype(np.int16))
subprocess.run(['ffmpeg','-y','-v','error','-i',out,'-af','loudnorm=I=-16:TP=-1.5:LRA=11','-codec:a','libmp3lame','-b:a','256k','public/universe/odeon-accretion.mp3'],check=True)
print('Rendered',count,'events;',len(cache),'original sample files;',T,'seconds',flush=True)
