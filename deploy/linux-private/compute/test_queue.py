import tempfile,unittest
from pathlib import Path
from queue_core import Queue
class TestQueue(unittest.TestCase):
 def test_resources_restart_retry(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)/'q.db'; q=Queue(p)
   a=q.submit('backtest',{},cpu=4,ram=4096,priority=1)
   b=q.submit('inference',{},gpu=1,priority=5)
   c=q.submit('geometry',{},cpu=3,ram=4096)
   j=q.claim('vps',['backtest','geometry','inference'],6,8192,0,now=1); self.assertEqual(j['id'],a)
   self.assertIsNone(q.claim('vps',['geometry'],6,8192,0,now=2))
   self.assertEqual(q.claim('gpu',['inference'],8,16000,1,now=2)['id'],b)
   q.close();q=Queue(p);self.assertEqual(q.get(a)['status'],'running')
   retry=q.claim('vps',['backtest'],6,8192,0,now=62);self.assertEqual(retry['id'],a)
   self.assertFalse(q.finish(a,j['token'],{},now=63));self.assertTrue(q.heartbeat(a,retry['token'],now=63))
   self.assertTrue(q.finish(a,retry['token'],{'ok':True},now=64));self.assertEqual(q.claim('vps',['geometry'],6,8192,0,now=65)['id'],c);q.close()
 def test_retry_limit(self):
  with tempfile.TemporaryDirectory() as d:
   q=Queue(Path(d)/'q.db');a=q.submit('backtest',{},max_attempts=1)
   q.claim('mac',['backtest'],2,1024,now=1,lease=1)
   self.assertIsNone(q.claim('mac',['backtest'],2,1024,now=2));self.assertEqual(q.get(a)['status'],'failed');q.close()
if __name__=='__main__':unittest.main()
