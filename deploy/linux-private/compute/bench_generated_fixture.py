import hashlib,json,platform,resource,sys,tempfile,time
from pathlib import Path
from array import array
from queue_core import Queue

def fixture(n):
 x=1729;p=1000000;out=array('i')
 for _ in range(n):
  x=(1664525*x+1013904223)&0xffffffff
  d=(x>>20)%257-128;p+=d;out.append(p)
 ans=[]
 for lag in (8,13,21,34,55,89,144,233,377,610,987,1597):
  prev=out[lag]; gross=trades=pos=0
  for i in range(lag+1,n):
   price=out[i]; gross+=pos*(price-prev); trend=prev-out[i-1-lag]
   new=(1 if trend>48 else -1 if trend< -48 else 0)
   trades+=int(new!=pos);pos=new;prev=price
  ans.append([lag,gross,trades])
 return hashlib.sha256(json.dumps(ans,separators=(',',':')).encode()).hexdigest()

with tempfile.TemporaryDirectory() as d:
 q=Queue(str(Path(d)/'q.db'));n=500000
 job=q.submit('backtest',{'fixture':'generated-v1','bars':n},cpu=1,ram=512,max_attempts=2)
 lost=q.claim('synthetic-lost',['backtest'],1,512,lease=2,now=100);assert lost['id']==job
 j=q.claim('synthetic-worker',['backtest'],1,512,lease=120,now=103);assert j['id']==job
 start=time.perf_counter(); result=fixture(n);elapsed=time.perf_counter()-start
 assert not q.finish(job,lost['token'],{'sha256':'stale'},now=104)
 assert q.finish(job,j['token'],{'sha256':result},now=104)
 assert not q.finish(job,j['token'],{'sha256':'duplicate'},now=105)
 row=q.get(job);assert row['attempts']==2 and row['status']=='done'
 peak=resource.getrusage(resource.RUSAGE_SELF).ru_maxrss*(1 if sys.platform=='darwin' else 1024)
 print(json.dumps({'system':platform.system(),'arch':platform.machine(),'fixture':'generated-v1','bars':n,'variants':12,'result_sha256':result,'queue_file_sha256':hashlib.sha256(Path(__import__('queue_core').__file__).read_bytes()).hexdigest(),'elapsed_seconds':round(elapsed,3),'peak_process_mib':round(peak/1048576,2),'attempts':row['attempts'],'stale_and_duplicate_rejected':True}))
 q.close()

