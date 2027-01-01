#!/usr/bin/env python3
"""Package the rendered XYZ tree and its country and regional subsets."""
from pathlib import Path
import html,hashlib,zipfile,shutil,json
from collections import Counter
import sys
sha=lambda f:hashlib.sha256(f.read_bytes()).hexdigest()
dest=Path("atlas")
dest.mkdir(exist_ok=True)
credits="""PIM Mesh · Atlas 1.0.0 · XYZ Web Mercator · z4–10
Orientation régionale uniquement. Ni navigation ni itinéraires.
Regional overview only. Not suitable for navigation or routing.
Merge the tiles directory into /tiles on your microSD. Back up existing tiles first.
Copiez le contenu du dossier tiles dans /tiles sur la microSD après sauvegarde.
Made with Natural Earth. 1:10m. Public domain. https://www.naturalearthdata.com/
https://www.naturalearthdata.com/about/terms-of-use/
Town labels adapted from GeoNames cities5000, https://www.geonames.org/
Creative Commons Attribution 4.0, https://creativecommons.org/licenses/by/4.0/
Data filtered, projected, ranked and rendered by PIM. Names and roads are incomplete.
Font rendering with DejaVu Sans. No font files included.
"""
(dest/'CREDITS.txt').write_text(credits)
coverage=json.loads(Path('coverage.json').read_text())
manifest=dict(version='1.0.0',format="XYZ 256x256 PNG RGB8",crs="EPSG:3857",minZoom=4,maxZoom=10,credits='CREDITS.txt',sources=json.loads(Path('sources.json').read_text()),countries=[],regions=[])
alltiles=sorted(Path('tiles').glob('*/*/*.png'))
manifest.update(tiles=len(alltiles),tileBytes=sum(p.stat().st_size for p in alltiles),maxTileBytes=max(p.stat().st_size for p in alltiles))
def add(az,n,b):
 az.writestr(zipfile.ZipInfo(n),b,zipfile.ZIP_DEFLATED,compresslevel=2)
for code,item in coverage.items():
 p=dest/(code+'.zip')
 with zipfile.ZipFile(p,'w') as arch:
  add(arch,'CREDITS.txt',credits.encode())
  for z,x,y in item['tiles']:
   src=Path(f"tiles/{z}/{x}/{y}.png")
   add(arch,src.as_posix(),src.read_bytes())
 stats=Counter(z for z,_,_ in item['tiles'])
 assert len(stats)==7 and p.stat().st_size<50_000_000
 entry=dict(id=code,country=code[:2],name=item['name'],file=p.name,tiles=len(item['tiles']),bytes=p.stat().st_size,sha256=sha(p),minZoom=min(stats),maxZoom=max(stats),levels=stats)
 manifest['regions' if '-' in code else 'countries'].append(entry)
print("Bytes by group",[(k,sum(i['bytes'] for i in manifest[k])) for k in ('countries','regions')])
(dest/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2,sort_keys=True)+'\n')
for f in ['render.py','package.py','verify.py','README.md','requirements.txt','indexer.py']:
 if Path(f).is_file():shutil.copyfile(f,dest/f)
print('Combined bytes',manifest['tileBytes']+sum(p.stat().st_size for p in dest.glob('*')))
