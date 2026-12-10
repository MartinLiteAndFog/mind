"""Trusted single-coordinator SQLite queue; no public endpoint."""
import json, sqlite3, time, uuid
from contextlib import contextmanager

class Queue:
    def __init__(self, path):
        self.db = sqlite3.connect(path, isolation_level=None, timeout=10)
        self.db.row_factory = sqlite3.Row
        self.db.execute('PRAGMA journal_mode=WAL')
        self.db.executescript('''CREATE TABLE IF NOT EXISTS jobs(
          id TEXT PRIMARY KEY, kind TEXT NOT NULL, payload TEXT NOT NULL,
          cpu INTEGER NOT NULL, ram INTEGER NOT NULL, gpu INTEGER NOT NULL,
          priority INTEGER NOT NULL, created REAL NOT NULL, status TEXT NOT NULL,
          attempts INTEGER NOT NULL DEFAULT 0, max_attempts INTEGER NOT NULL,
          worker TEXT, token TEXT, expires REAL, result TEXT);
          CREATE INDEX IF NOT EXISTS ready ON jobs(status,priority,created);''')
    @contextmanager
    def tx(self):
        self.db.execute('BEGIN IMMEDIATE')
        try:
            yield
            self.db.execute('COMMIT')
        except BaseException:
            self.db.execute('ROLLBACK'); raise
    def submit(self, kind, payload, cpu=1, ram=512, gpu=0, priority=0, max_attempts=3):
        if kind not in {'backtest','geometry','texture','inference'}: raise ValueError('unknown job type')
        if any(type(n) is not int or n<1 for n in (cpu,ram,max_attempts)) or type(gpu) is not int or gpu<0: raise ValueError('invalid resources')
        jid=uuid.uuid4().hex
        self.db.execute('INSERT INTO jobs(id,kind,payload,cpu,ram,gpu,priority,created,status,max_attempts) VALUES(?,?,?,?,?,?,?,?,?,?)',(jid,kind,json.dumps(payload),cpu,ram,gpu,priority,time.time(),'queued',max_attempts))
        return jid
    def claim(self, worker, kinds, cpu, ram, gpu=0, lease=60, now=None):
        if not worker or lease<=0: raise ValueError('invalid worker or lease')
        now=time.time() if now is None else now
        with self.tx():
            self.db.execute("UPDATE jobs SET status=CASE WHEN attempts>=max_attempts THEN 'failed' ELSE 'queued' END,worker=NULL,token=NULL,expires=NULL WHERE status='running' AND expires<=?",(now,))
            used=self.db.execute("SELECT COALESCE(SUM(cpu),0),COALESCE(SUM(ram),0),COALESCE(SUM(gpu),0) FROM jobs WHERE status='running' AND worker=?",(worker,)).fetchone()
            free=[v-u for v,u in zip((cpu,ram,gpu),used)]
            if not kinds: return None
            placeholders=','.join('?' for _ in kinds)
            row=self.db.execute(f"SELECT * FROM jobs WHERE status='queued' AND cpu<=? AND ram<=? AND gpu<=? AND kind IN ({placeholders}) ORDER BY priority DESC,created,id LIMIT 1",(*free,*kinds)).fetchone()
            if row is None:return None
            token=uuid.uuid4().hex
            self.db.execute("UPDATE jobs SET status='running',worker=?,token=?,expires=?,attempts=attempts+1 WHERE id=?",(worker,token,now+lease,row['id']))
            return dict(self.db.execute('SELECT * FROM jobs WHERE id=?',(row['id'],)).fetchone())
    def heartbeat(self,jid,token,lease=60,now=None):
        now=time.time() if now is None else now
        if lease<=0: raise ValueError('invalid lease')
        return self.db.execute("UPDATE jobs SET expires=? WHERE id=? AND token=? AND status='running' AND expires>?",(now+lease,jid,token,now)).rowcount==1
    def finish(self,jid,token,result,now=None):
        now=time.time() if now is None else now
        return self.db.execute("UPDATE jobs SET status='done',result=?,token=NULL,expires=NULL WHERE id=? AND token=? AND status='running' AND expires>?",(json.dumps(result),jid,token,now)).rowcount==1
    def get(self,jid):
        return dict(self.db.execute('SELECT * FROM jobs WHERE id=?',(jid,)).fetchone())
    def close(self): self.db.close()
