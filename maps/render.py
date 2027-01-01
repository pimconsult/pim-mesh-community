#!/usr/bin/env python3
"""PIM mesh offline orientation atlas 1.0. Linux, Python 3.12, DejaVu Sans.
Run in a new work directory. See README.md. No user or device data."""
import os,math,io,zipfile,hashlib,sys,json,urllib.request,re,unicodedata
from pathlib import Path
from collections import defaultdict, Counter
import multiprocessing as mp
import numpy as np
import shapefile, shapely as S
from PIL import Image,ImageDraw,ImageFont
VER="1.0.0"
data=Path("data")
data.mkdir(exist_ok=True)
root=Path("tiles")
world=(-46,18,46,74)
codes=dict(BE="BEL",NL="NLD",LU="LUX",FR="FRA",DE="DEU",CH="CHE",GB="GBR")
names=dict(BE="Belgique",NL="Pays-Bas",LU="Luxembourg",FR="France métropolitaine",DE="Allemagne",CH="Suisse",GB="Royaume-Uni")
wanted=S.box(-11,40,16,62)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
sources={}
def source(name):
 p=data/(name+".zip")
 kind='physical' if name in ('lakes','rivers_lake_centerlines') else 'cultural'
 url=f"https://naturalearth.s3.amazonaws.com/10m_{kind}/ne_10m_{name}.zip" if name!='cities5000' else "https://download.geonames.org/export/dump/cities5000.zip"
 if not p.exists():urllib.request.urlretrieve(url,p)
 sources[name]={"url":url,"sha256":sha(p)}
 return p
def coordinates(x,y):
 return (np.asarray(x)+180)/360*1024,(1-np.arcsinh(np.tan(np.radians(y)))/np.pi)*512
def project(g):
 return S.transform(g,coordinates,interleaved=False)
def shapes(layer):
 with shapefile.Reader(str(source(layer))) as r:
  for item in r.iterShapeRecords(bbox=world):
   if item.shape.shapeType==0:continue
   g=S.geometry.shape(item.shape.__geo_interface__)
   if not g.is_valid:g=g.buffer(0)
   g=S.clip_by_rect(g,*world)
   if not g.is_empty:yield item.record,g
def slug(s):
 return re.sub('[^a-z0-9]+','-',unicodedata.normalize("NFKD",s).encode("ascii","ignore").decode().lower()).strip("-")
def coverage(g):
 S.prepare(g)
 for z in range(4,11):
  k=2**(10-z)
  a,b,c,d=(math.floor(v/k) for v in g.bounds)
  for x in range(a,c+1):
   for y in range(b,d+1):
    if g.intersects(S.box(x*k,y*k,(x+1)*k,(y+1)*k)):yield(z,x,y)
def catalog():
 land=[]; countries={}; regions=defaultdict(list); labels={};admin=[]
 for r,g in shapes("admin_0_countries"):
  land.append(project(g))
  for code,iso in codes.items():
   if r.ADM0_A3==iso:countries[code]=set(coverage(project(g.intersection(wanted))))
 assert set(countries)==set(codes)
 for r,g in shapes("admin_1_states_provinces"):
  if not g.intersects(wanted):continue
  admin.append(project(g.boundary))
  for code,iso in codes.items():
   if r.adm0_a3!=iso or code=="LU":continue
   name=r.region if code in ("BE","FR") else r.geonunit if code=="GB" else r.name
   if code=="BE":name={"Flemish":"Vlaanderen","Walloon":"Wallonie","Capital Region":"Bruxelles-Brussel"}[name]
   key=code+"-"+slug(name)
   labels[key]=name
   regions[key].append(project(g.intersection(wanted)))
 items={}
 for key,geoms in regions.items():
  affected=set()
  for g in geoms:
   if not g.is_empty:affected.update(coverage(g))
  affected &= countries[key[:2]]
  if affected:items[key]=affected
 union=set.union(*countries.values())
 print('Coverage',len(union),Counter(t[0] for t in union),len(items),flush=True)
 assert 500<len(union)<5000
 Path('coverage.json').write_text(json.dumps({key:dict(name=(labels|names)[key],tiles=sorted(ts)) for key,ts in (countries|items).items()},ensure_ascii=False,sort_keys=True))
 return land,admin,union
def split(g):
 if hasattr(g,'geoms'):
  for part in g.geoms:yield from split(part)
 elif not g.is_empty:yield g
def layers(land,admin):
 layers=defaultdict(list)
 for g in land:
  layers['land',4].extend(split(g));layers['border',4].extend(split(g.boundary))
 for g in admin:layers['admin',8].extend(split(g))
 for r,g in shapes('lakes'):layers['lake',4 if r.scalerank<=4 else 6].extend(split(project(g)))
 for r,g in shapes('rivers_lake_centerlines'):
  if 'Canal' in r.featurecla:continue
  layers['river',min(9,max(5,r.scalerank))].extend(split(project(g)))
 for r,g in shapes('roads'):
  style={'Major Highway':'main','Secondary Highway':'second','Road':'minor'}.get(r.type)
  if not style:continue
  z=max({'main':6,'second':7,'minor':8}[style],min(9,r.scalerank))
  layers[style,z].extend(split(project(g)))
 return [(k,z,S.STRtree(v)) for (k,z),v in sorted(layers.items())]
def font(size,bold):
 suffix='-Bold' if bold else ''
 return ImageFont.truetype(f"/usr/share/fonts/truetype/dejavu/DejaVuSans{suffix}.ttf",size,layout_engine=ImageFont.Layout.BASIC)
fonts={(n,b):font(n,b) for n in range(11,17) for b in (True,False)}
def labels():
 cities=[]
 with zipfile.ZipFile(source('cities5000')) as az:
  for row in io.TextIOWrapper(az.open("cities5000.txt"),encoding="utf-8"):
   v=row.rstrip().split('\t')
   lon,lat=float(v[5]),float(v[4])
   if not (-30<lon<32 and 25<lat<72) or v[7]=='PPLX':continue
   capital=v[7]=='PPLC'
   if not v[1] or len(v[1])>32:continue
   pop=int(v[14] or 0)
   score=pop+(8000000 if capital else 200000 if v[7]=='PPLA' else 15000 if v[7]=='PPLA2' else 0)
   cities.append((-score,v[1],capital,pop,*coordinates(lon,lat)))
 cities.sort();out=defaultdict(list)
 for z in range(4,11):
  k=256/(2**(10-z))
  grid=defaultdict(list)
  def cells(a,b,c,d):
   for i in range(a//64,c//64+1):
    for j in range(b//64,d//64+1):yield i,j
  for priority,name,cap,pop,lon,lat in cities:
   if -priority < (600000,160000,85000,30000,12000,5000,0)[z-4]:break
   x,y=round(lon*k),round(lat*k)
   big=pop>=150000 or cap
   style=(15 if cap else 14 if big else 12,True if big or pop>=35000 else False)
   a,b,c,d=fonts[style].getbbox(name,anchor="lm");w=c-a
   r=4 if cap else 3 if big else 2
   for lx,ly in [(x+r+3,y),(x-w-r-3,y),(x-w//2,y-13),(x-w//2,y+13)]:
    A,B,C,D=min(x-r,lx+a)-3,min(y-r,ly+b)-3,max(x+r,lx+c)+3,max(y+r,ly+d)+3
    keys=list(cells(A,B,C,D))
    if any(u<C and w1>A and v<D and h>B for key in keys for u,v,w1,h in grid[key]):continue
    for key in keys:grid[key].append((A,B,C,D))
    for ix in range(A//256,C//256+1):
     for iy in range(B//256,D//256+1):
      out[z,ix,iy].append((name,style,r,x-ix*256,y-iy*256,lx-ix*256,ly-iy*256))
    break
 return out

water="#93cce1"
landcolor="#eff1df"
def render(t):
 z,x,y=t
 m=2**(10-z);k=256/m
 a,b=m*x,m*y
 rect=(a-5/k,b-5/k,a+m+5/k,b+m+5/k)
 box=S.box(*rect)
 img=Image.new("RGB",(256,256),water)
 d=ImageDraw.Draw(img)
 def line(seq):
  return [(round((i-a)*k),round((j-b)*k)) for i,j in seq]
 things=defaultdict(list)
 for kind,lo,tree in indexes:
  if lo>z:continue
  for i in sorted(tree.query(box)):
   g=tree.geometries[i]
   if not g.intersects(box):continue
   g=S.clip_by_rect(g,*rect).simplify(.42/k,preserve_topology=False)
   for e in split(g):
    if e.geom_type=='Polygon':
     things[kind].append((line(e.exterior.coords),[line(r.coords) for r in e.interiors]))
    elif e.geom_type=='LineString':things[kind].append(line(e.coords))
 for kind,fill,cut in [('land',landcolor,water),('lake',water,landcolor)]:
  for pts,holes in things[kind]:
   d.polygon(pts,fill)
   for hole in holes:d.polygon(hole,cut)
 for kind,color,width in [('admin','#c1c6b7',1),('river','#4099bf',2 if z>=9 else 1),('minor','#c0b49d',1),('second','#cf9848',2 if z>=9 else 1),('main','#c56939',3 if z>=8 else 1),('main','#ffd281',1 if z>=8 else 0),('border','#6f6282',2 if z>=7 else 1)]:
  if width:
   for pts in things[kind]:d.line(pts,fill=color,width=width)
 for name,style,r,dx,dy,lx,ly in tags.get(t,[]):
  d.ellipse((dx-r,dy-r,dx+r,dy+r),fill='#91223a' if r==4 else '#153651',outline='white')
  d.text((lx,ly),name,font=fonts[style],anchor="lm",fill="#112e43",stroke_width=1,stroke_fill='#ffffff')
 p=root/str(z)/str(x)/(str(y)+".png")
 p.parent.mkdir(parents=True,exist_ok=True)
 img.save(p,compress_level=6)
 n=p.stat().st_size
 assert n<=49152,(t,n)
 return n
if __name__=="__main__":
 land,admin,tiles=catalog()
 tags=labels()
 indexes=layers(land,admin)
 Path("sources.json").write_text(json.dumps(sources,indent=2,sort_keys=True))
 print("Layers ready",flush=True)
 with mp.get_context("fork").Pool(3) as pool:
  sizes=pool.map(render,sorted(tiles),chunksize=12)
 print("Rendered",len(sizes),sum(sizes),max(sizes))
