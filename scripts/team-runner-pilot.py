#!/usr/bin/env python3
"""Read-only dispatcher and mock worker pilot. Never invokes a model or mutates live queue."""
import argparse, fcntl, json, os, signal, subprocess, sys, tempfile
from pathlib import Path

def read_queue(path):
    with path.with_suffix(".lock").open("a") as f:
        fcntl.flock(f, fcntl.LOCK_SH)
        return json.loads(path.read_text())

def dispatch(state, transferred, starts, limit=3):
    if state.get("paused"): return {"action":"hold","reason":"paused"}
    if starts >= limit: return {"action":"stop","reason":"start_limit"}
    tasks=state["tasks"]
    if any(t["status"]=="working" for t in tasks):
        return {"action":"hold","reason":"active_chat_or_worker"}
    if not transferred: return {"action":"hold","reason":"handover_missing"}
    reviews=[t for t in tasks if t["status"]=="review" and t["agent"]!="A"]
    if reviews:
        t=reviews[0]
        return {"action":"review","agent":"A","task":t["id"],"seconds":600}
    accepted={t["id"] for t in tasks if t["status"]=="accepted"}
    ready=[t for t in tasks if t["status"]=="approved" and t.get("delegated_ok") and set(t.get("depends",[]))<=accepted]
    if not ready:return {"action":"hold","reason":"no_approved_work"}
    t=min(ready,key=lambda t:t.get("priority",100))
    return {"action":"work","agent":t["agent"],"task":t["id"],"seconds":60*min(15,max(1,int(t["minutes"])))}

def mock_process(seconds, fail=False, timeout=.5):
    # Test process control using fixed local Python commands, not model output.
    with tempfile.TemporaryFile() as output:
        p=subprocess.Popen([sys.executable,"-c",f"import time,sys;time.sleep({seconds!r});sys.exit({int(fail)})"],start_new_session=True,stdout=output,stderr=output)
        try:
            rc=p.wait(timeout=timeout)
            return "completed" if rc==0 else "blocked"
        except subprocess.TimeoutExpired:
            os.killpg(p.pid,signal.SIGTERM)
            try:p.wait(timeout=1)
            except subprocess.TimeoutExpired:
                os.killpg(p.pid,signal.SIGKILL);p.wait()
            return "timed_out"

def selftest():
    t={"id":"B-04","agent":"B","status":"approved","delegated_ok":True,"minutes":20}
    q={"tasks":[t],"paused":False}
    assert dispatch(q,False,0)["reason"]=="handover_missing"
    assert dispatch(q,True,0)=={"action":"work","agent":"B","task":"B-04","seconds":900}
    assert dispatch(q,True,3)["reason"]=="start_limit"
    assert dispatch({**q,"paused":True},True,0)["reason"]=="paused"
    assert dispatch({"tasks":[{**t,"status":"working"}]},True,0)["reason"]=="active_chat_or_worker"
    assert dispatch({"tasks":[{**t,"status":"review"}]},True,0)["agent"]=="A"
    assert dispatch({"tasks":[{**t,"depends":["A-99"]}]},True,0)["reason"]=="no_approved_work"
    assert dispatch({"tasks":[{**t,"status":"blocked"}]},True,0)["reason"]=="no_approved_work"
    assert dispatch({"tasks":[]},True,0)["reason"]=="no_approved_work"
    assert mock_process(0)=="completed"
    assert mock_process(0,True)=="blocked"
    assert mock_process(5,timeout=.1)=="timed_out"
    print("PASS 12 checks: handover, dispatch, budget, pause, active worker, review, dependencies, blocked/empty, process success/error/timeout")

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--team",type=Path)
    p.add_argument("--selftest",action="store_true")
    args=p.parse_args()
    if args.selftest:selftest()
    elif args.team:print(json.dumps({"mode":"read-only","decision":dispatch(read_queue(args.team),False,0),"model_calls":0,"live_mutations":0},ensure_ascii=False))
    else:p.error("provide --team or --selftest")
