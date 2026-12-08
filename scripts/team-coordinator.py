#!/usr/bin/env python3
"""Reusable, local team work queue. No LLM invocation, shell execution or automatic code publishing."""
import argparse, contextlib, datetime as dt, fcntl, json, os, tempfile, time
from pathlib import Path

def now(): return dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
def atomic(path, value):
    with tempfile.NamedTemporaryFile(mode="w", dir=path.parent, delete=False, encoding="utf-8") as f:
        json.dump(value,f,ensure_ascii=False,indent=2);f.write("\n");tmp=f.name
    os.chmod(tmp,0o600);os.replace(tmp,path)
@contextlib.contextmanager
def locked(path):
    with path.with_suffix(".lock").open("a") as f:
        fcntl.flock(f,fcntl.LOCK_EX); yield
def record(s,t,event,detail=""):
    s.setdefault("events",[]).append({"at":now(),"task":t["id"],"agent":t["agent"],"event":event,"detail":detail})
def tick(s):
    if s.get("paused"):return
    tasks=s["tasks"];lookup={t["id"]:t for t in tasks}
    for agent in s["agents"]:
        if any(t["agent"]==agent and t["status"] in ("approved","working","review") for t in tasks):continue
        ready=[t for t in tasks if t["agent"]==agent and t["status"]=="queued" and t.get("delegated_ok") and all(lookup[k]["status"]=="accepted" for k in t.get("depends",[]))]
        if ready:
            t=sorted(ready,key=lambda t:t.get("priority",100))[0];t.update(status="approved",approved_at=now());record(s,t,"delegated_OK")
def snapshot(s):
    lines=["# Team – aktueller Arbeitsstand",f'Letzte Prüfung: {now()}',f'Gesamtziel: {s["goal"]}',"","Pausiert: "+str(s.get("paused",False)),""]
    for t in s["tasks"]:
        lines += [f'## {t["id"]} · Agent {t["agent"]} · {t["status"]}',t["task"],"Abnahme: "+t["acceptance"],f'Zeitbudget: {t["minutes"]} Min.; bei Ablauf abschließen oder Blocker melden, nicht eigenmächtig ausweiten.']
        if t.get("result"):lines += ["Ergebnis: "+t["result"],"Nachweis: "+t.get("evidence",""),"Nächster Vorschlag: "+t.get("next","")]
        if t["status"]=="working":
            age=(dt.datetime.now(dt.timezone.utc)-dt.datetime.fromisoformat(t["started_at"])).total_seconds()/60
            if age>t["minutes"]:lines.append("ZEITBUDGET ÜBERSCHRITTEN – Bericht/Blocker erforderlich, keine automatische Neuzuteilung.")
        lines.append("")
    return "\n".join(lines)+"\n"
def main():
    p=argparse.ArgumentParser()
    p.add_argument("--team",required=True,type=Path)
    sub=p.add_subparsers(dest="action",required=True)
    for name in ("tick","status","pause","resume"):sub.add_parser(name)
    for name in ("inbox","claim"):
        q=sub.add_parser(name);q.add_argument("agent")
        if name=="claim":q.add_argument("id")
    q=sub.add_parser("report");q.add_argument("agent");q.add_argument("id");q.add_argument("--result",required=True);q.add_argument("--evidence",required=True);q.add_argument("--next",required=True);q.add_argument("--blocked",action="store_true")
    q=sub.add_parser("review");q.add_argument("id");q.add_argument("decision",choices=["accepted","rework","blocked"]);q.add_argument("--note",required=True)
    q=sub.add_parser("add");q.add_argument("--id",required=True);q.add_argument("--agent",required=True);q.add_argument("--task",required=True);q.add_argument("--acceptance",required=True);q.add_argument("--minutes",type=int,default=10);q.add_argument("--depends",nargs="*",default=[]);q.add_argument("--priority",type=int,default=100)
    a=p.parse_args();path=a.team.resolve()
    with locked(path):
        s=json.loads(path.read_text());tasks=s["tasks"];by_id={t["id"]:t for t in tasks}
        if a.action=="status":print(snapshot(s));return
        if a.action=="inbox":
            print(json.dumps([t for t in tasks if t["agent"]==a.agent and t["status"] in ("approved","working","review")],ensure_ascii=False,indent=2));return
        if a.action=="pause":s["paused"]=True
        elif a.action=="resume":s["paused"]=False
        elif a.action=="claim":
            t=by_id[a.id];assert t["agent"]==a.agent and t["status"]=="approved" and not s.get("paused"),"Auftrag nicht freigegeben"
            t.update(status="working",started_at=now());record(s,t,"claimed")
        elif a.action=="report":
            t=by_id[a.id];assert t["agent"]==a.agent and t["status"]=="working","Kein aktiver Auftrag"
            t.update(status="blocked" if a.blocked else "review",result=a.result,evidence=a.evidence,next=a.next,finished_at=now());record(s,t,"reported")
        elif a.action=="review":
            t=by_id[a.id];assert t["status"] in ("review","blocked"),"Kein Bericht zur Abnahme"
            t.update(status="queued" if a.decision=="rework" else a.decision,review=a.note,reviewed_at=now());record(s,t,a.decision,a.note)
        elif a.action=="add":
            assert a.id not in by_id and a.agent in s["agents"] and 1<=a.minutes<=30 and all(k in by_id for k in a.depends)
            t={"id":a.id,"agent":a.agent,"task":a.task,"acceptance":a.acceptance,"minutes":a.minutes,"priority":a.priority,"depends":a.depends,"delegated_ok":True,"status":"queued"}
            tasks.append(t);record(s,t,"queued_by_coordinator")
        tick(s);s["last_tick"]=now();atomic(path,s)
        out=path.with_name("TEAM-BOARD.md");tmp=out.with_suffix(".tmp");tmp.write_text(snapshot(s));os.replace(tmp,out)
        for agent in s["agents"]:
            inbox=path.with_name("INBOX-"+agent+".md");tmp=inbox.with_suffix(".tmp")
            open_tasks=[t for t in tasks if t["agent"]==agent and t["status"] in ("approved","working","review","blocked")]
            tmp.write_text("# Agent "+agent+" – delegierte Aufträge\n\n"+("\n\n".join(f'## {t["id"]} — {t["status"]}\n{t["task"]}\nAbnahme: {t["acceptance"]}\nBudget: {t["minutes"]} Minuten.' for t in open_tasks) if open_tasks else "Kein freigegebener Auftrag."))
            os.replace(tmp,inbox)
        print(snapshot(s))
if __name__=="__main__":main()

