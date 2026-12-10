"""Two independent processes with synthetic capabilities; no network or private data."""
import multiprocessing as mp
import json,tempfile,unittest
from pathlib import Path
from queue_core import Queue
def worker(db,name,kinds,cpu,ram,ready,go):
 q=Queue(db)
 ready.put(name);go.wait(10)
 while (job:=q.claim(name,kinds,cpu,ram,lease=60)):
  # Fixed synthetic workload, not user-controlled code.
  total=sum(i*i for i in range(10000))
  assert q.finish(job['id'],job['token'],{'worker':name,'checksum':total})
 q.close()
class TestWorkers(unittest.TestCase):
 def test_processes(self):
  with tempfile.TemporaryDirectory() as d:
   db=str(Path(d)/'q.db');q=Queue(db)
   vps=[q.submit('backtest',{},cpu=4,ram=4096) for _ in range(5)]
   mac=[q.submit('geometry',{},cpu=2,ram=2048) for _ in range(5)]
   gpu=q.submit('inference',{},gpu=1)
   ctx=mp.get_context('spawn');ready=ctx.Queue();go=ctx.Event()
   ps=[ctx.Process(target=worker,args=(db,name,kinds,cpu,ram,ready,go)) for name,kinds,cpu,ram in [('vps',['backtest'],6,12288),('mac',['geometry'],2,4096)]]
   try:
    for p in ps:p.start()
    self.assertEqual({ready.get(timeout=10),ready.get(timeout=10)},{'vps','mac'});go.set()
    for p in ps:p.join(15);self.assertEqual(p.exitcode,0)
    for ids,name in [(vps,'vps'),(mac,'mac')]:
     for jid in ids:
      j=q.get(jid);self.assertEqual(j['status'],'done');self.assertEqual(j['attempts'],1);self.assertEqual(json.loads(j['result'])['worker'],name)
    self.assertEqual(q.get(gpu)['status'],'queued')
   finally:
    for p in ps:
     if p.is_alive():p.terminate();p.join()
    q.close()
if __name__=='__main__':unittest.main()
