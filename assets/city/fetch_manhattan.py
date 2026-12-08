import urllib.request,urllib.parse,json,time,math,concurrent.futures,os
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2];out=ROOT/'public/city/manhattan-massing.json';cache=ROOT/'assets/city/manhattan-cache';cache.mkdir(exist_ok=True)
base='https://data.cityofnewyork.us/resource/5zhs-2jue.geojson?'
where='bin between 1000000 and 1999999'
def req(url,args):
 u=url+urllib.parse.urlencode(args)
 for i in range(5):
  try:
   with urllib.request.urlopen(u,timeout=40) as r:return json.load(r)
  except Exception as e:
   if i==4:raise
   time.sleep(2**i)
count=int(req('https://data.cityofnewyork.us/resource/5zhs-2jue.json?',{'$select':'count(*)','$where':where})[0]['count']);print('SOURCE RECORDS',count,flush=True)
def page(offset):
 p=cache/f'{offset}.json'
 if p.exists():return json.loads(p.read_text())
 d=req(base,{'$select':'the_geom,bin,height_roof,doitt_id','$where':where,'$order':'doitt_id ASC','$limit':5000,'$offset':offset})['features'];p.write_text(json.dumps(d,separators=(',',':')));print('PAGE',offset,len(d),flush=True);return d
A=math.radians(29);lat0=40.7408889;lon0=-73.9878889
def pt(p):
 e=(p[0]-lon0)*111320*math.cos(math.radians(lat0));n=(p[1]-lat0)*111320;return [round(.85*(e*math.cos(A)-n*math.sin(A)),1),round(.85*(-e*math.sin(A)-n*math.cos(A)),1)]
def simplify(r,eps=.6):
 q=[pt(p) for p in r[:-1]]
 changed=True
 while changed and len(q)>3:
  changed=False
  for i,b in enumerate(q):
   a=q[i-1];c=q[(i+1)%len(q)];dx=c[0]-a[0];dy=c[1]-a[1];l=math.hypot(dx,dy)
   if l and abs(dx*(b[1]-a[1])-dy*(b[0]-a[0]))/l<eps and (b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1])>=0:q.pop(i);changed=True;break
 return q
def area(r):return abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(r,r[1:]+r[:1])))/2
def inside(p,r):
 x,y=p;v=False
 for a,b in zip(r,r[1:]+r[:1]):
  if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:v=not v
 return v
shore=[]
try:
 d=req('https://data.cityofnewyork.us/resource/gthc-hcne.geojson?',{'$limit':'10'})
 for f in d['features']:
  if not any(str(v).lower()=='manhattan' for v in f['properties'].values()):continue
  polys=f['geometry']['coordinates'] if f['geometry']['type']=='MultiPolygon' else [f['geometry']['coordinates']]
  shore=max((simplify(p[0],3) for p in polys),key=area)
 print('SHORE',len(shore),'points',flush=True)
except Exception as e:print('SHORE not available',str(e),flush=True)
rows=[];missing=0
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
 for fs in pool.map(page,range(0,count,5000)):
  for f in fs:
   g=f.get('geometry');p=f['properties']
   if not g:continue
   for poly in g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]:
    if not poly or len(poly[0])<4:continue
    lon=sum(v[0] for v in poly[0])/len(poly[0]);lat=sum(v[1] for v in poly[0])/len(poly[0]);center=pt((lon,lat))
    if not (-74.021<lon<-73.905 and 40.698<lat<40.882):continue
    if shore and not inside(center,shore):continue
    r=simplify(poly[0]);
    if len(r)<3 or area(r)<3:continue
    try:h=float(p.get('height_roof') or 0)*.3048*.85
    except:h=0
    if h<=0:missing+=1;h=5.1
    rows.append([int(p['bin']),round(h,2),r,[simplify(q) for q in poly[1:] if len(q)>=4],str(p.get('doitt_id',''))])
print('BUILDINGS',len(rows),'estimated missing heights',missing,flush=True)
obj={'source':'NYC OTI 5zhs-2jue','count':len(rows),'missingHeight':missing,'shore':shore,'rows':rows};tmp=out.with_suffix('.tmp');tmp.write_text(json.dumps(obj,separators=(',',':')));tmp.replace(out);print('SAVED',out,out.stat().st_size,flush=True)
