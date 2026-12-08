from pathlib import Path
import numpy as np, wave, subprocess
# Original late-night instrumental jazz loop; no samples or existing song.
rng=np.random.default_rng(42)
sr=24000; bpm=108; beat=60/bpm; bars=32; duration=bars*4*beat
N=round(duration*sr); out=np.zeros((N,2),np.float32)
def add(a,start,pan=0):
 i=round(start*sr); idx=(np.arange(len(a))+i)%N
 np.add.at(out[:,0],idx,a*np.sqrt((1-pan)/2));np.add.at(out[:,1],idx,a*np.sqrt((1+pan)/2))
def hz(n):return 440*2**((n-69)/12)
def note(n,d,vol,kind):
 t=np.arange(round(d*sr))/sr;f=hz(n)
 if kind=='piano':
  env=(1-np.exp(-t*140))*np.exp(-t*(2.1+(n-48)*.014))
  a=np.zeros_like(t)
  for k,amp in [(1,1),(2,.31),(3,.16),(4,.075),(5,.036),(6,.022)]:
   a+=amp*np.sin(2*np.pi*f*k*np.sqrt(1+.00013*k*k)*t)*np.exp(-t*(k-1)*1.7)
   if k<4:a+=amp*.28*np.sin(2*np.pi*f*k*1.0016*t)*np.exp(-t*(k-1)*1.4)
  a+=.07*rng.normal(size=len(t))*np.exp(-t*95)
 elif kind=='bass':
  env=(1-np.exp(-t*85))*np.exp(-t*4.1)
  a=np.sin(2*np.pi*f*t)+.38*np.sin(4*np.pi*f*t)*np.exp(-t*4)+.14*np.sin(6*np.pi*f*t)*np.exp(-t*8)
 else:
  env=(1-np.exp(-t*80))*np.exp(-t*3)
  a=np.sin(2*np.pi*f*t+.002*np.sin(2*np.pi*5*t))+.17*np.sin(4*np.pi*f*t)+.045*np.sin(6*np.pi*f*t)
 env*=np.minimum(1,np.maximum(0,(d-t)/.08))
 return (a*env*vol).astype(np.float32)
# Voicings and walking bass; deliberately composed chord sequence.
prog=[(48,[55,59,62,64]),(45,[55,60,64,67]),(50,[57,60,64,65]),(43,[53,57,59,64]),
(48,[55,59,62,64]),(46,[53,56,60,64]),(45,[55,60,64,69]),(45,[55,61,64,67]),
(50,[57,60,65,69]),(43,[53,57,59,64]),(52,[55,59,62,67]),(45,[55,60,64,67]),
(50,[57,60,64,65]),(43,[53,57,59,62]),(48,[55,59,62,64]),(48,[55,58,62,65]),
(41,[53,57,60,64]),(46,[56,60,62,65]),(48,[55,59,62,67]),(45,[55,60,64,67]),
(50,[57,60,64,65]),(43,[53,57,59,64]),(52,[55,59,62,67]),(45,[55,60,64,67]),
(41,[53,57,60,64]),(46,[56,60,62,65]),(48,[55,59,64,67]),(45,[55,60,64,69]),
(50,[57,60,64,65]),(43,[53,57,59,62]),(48,[55,59,62,64]),(43,[53,57,59,64])]
for i,(root,ch) in enumerate(prog):
 start=i*4*beat
 nxt=prog[(i+1)%bars][0]
 for j,b in enumerate([root,root+7 if root<48 else root-5,root+3 if i%2 else root+4,nxt-1]):
  while b>53:b-=12
  while b<36:b+=12
  add(note(b,beat*.97,.135*(.9+.2*rng.random()),'bass'),start+j*beat,-.16)
 for j,offset in enumerate([.02,1.67,3.04] if i%2==0 else [.67,2.02]):
  for k,n in enumerate(ch):
   add(note(n,1.55,.040*(.86+.25*rng.random()),'piano'),start+offset*beat+k*.009,.13)
 # Original melodic phrases, with rests and swing; chord tones plus tasteful approaches.
 if i%4!=3 or i in [7,15,23]:
  patterns=[[.05,.68,1.03,2.67],[.67,1.04,2.03,3.67],[.05,1.68,2.03],[1.03,2.67]]
  offsets=patterns[i%4]; tones=[n+12 for n in ch]+[ch[-1]+12, ch[1]+12]
  melody=[tones[(i*3+j*2+(i//4))%len(tones)] for j in range(len(offsets))]
  for j,(offset,n) in enumerate(zip(offsets,melody)):
   d=min(1.0,((offsets[j+1]-offset) if j+1<len(offsets) else 4-offset)*beat*.94)
   add(note(n,max(.18,d),.073*(.8+.35*rng.random()),'piano'),start+offset*beat,.28)
 # Quiet ride/brush kit.
 for j in range(4):
  for off in ([0,.67] if j in [1,3] else [0]):
   t=np.arange(round(.25*sr))/sr;noise=rng.normal(size=len(t));noise=np.r_[0,np.diff(noise)]
   a=noise*np.exp(-t*22)*(1-np.exp(-t*180))*.012
   add(a,start+(j+off)*beat,.40)
  if j in [1,3]:
   t=np.arange(round(.22*sr))/sr;noise=rng.normal(size=len(t));sm=np.convolve(noise,np.ones(9)/9,mode='same')
   add((noise*.22+sm)*np.exp(-t*17)*(1-np.exp(-t*75))*.032,start+j*beat,-.33)
# Subtle short room reflections; loop-aware.
dry=out.copy()
for delay,gain in [(.037,.10),(.071,.07),(.113,.045),(.173,.025)]:
 out+=gain*np.roll(dry[:,::-1],round(delay*sr),axis=0)
out=np.tanh(out*1.5)*.8
path=Path('public/city/audio');path.mkdir(parents=True,exist_ok=True)
wav=path/'madison-jazz.wav'
with wave.open(str(wav),'wb') as w:w.setparams((2,2,sr,0,'NONE','not compressed'));w.writeframes((out*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(wav),'-c:a','aac','-b:a','112k',str(path/'madison-jazz.m4a')],check=True)
wav.unlink();print('ORIGINAL JAZZ',round(duration,1),'sec', (path/'madison-jazz.m4a').stat().st_size)

