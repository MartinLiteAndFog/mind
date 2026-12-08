#!/bin/bash
# frame: Stufen einzeln messen. look-frame-bench.sh <ausgabe-präfix> <posen> <dpr> name='query' ...
# Beispiel: scripts/look-frame-bench.sh /tmp/city-look/frame-b2 overviewDay 1 all='frame.adaptive=0' noao='frame.ao=0&frame.adaptive=0' off=OFF
cd "$(dirname "$0")/.."
P="$1";POSES="$2";DPR="$3";shift 3
for c in "$@"; do n="${c%%=*}"; q="${c#*=}"
 if [ "$q" = OFF ]; then args=(--off); else args=(--query "$q"); fi
 node scripts/look-frame-shot.cjs frame "$P-$n" --poses "$POSES" --dpr "$DPR" "${args[@]}" 2>/dev/null | python3 -c "
import json,sys;r=json.load(sys.stdin)
for k,v in r['poses'].items():
  f=v.get('frame') or {};print('$n',k,'gpu',v['gpuMs']['p50'],v['gpuMs']['p95'],'calls',v['calls'],'post',f.get('postCalls'),'size',(f.get('post') or {}).get('size'),'scale',(f.get('scaler') or {}).get('scale'),'err',len(r['errors']))"
done
