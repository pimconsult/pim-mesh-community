#!/usr/bin/env python3
"""Check all pixels and every archive. Use verify.py site/pimmap site/maps for installed tree."""
import zipfile,hashlib,json,sys,struct,re
from pathlib import Path
from PIL import Image
root=Path(sys.argv[1]) if len(sys.argv)>1 else Path('tiles')
out=Path(sys.argv[2]) if len(sys.argv)>2 else Path('atlas')
m=json.loads((out/'manifest.json').read_text())
cov=json.loads(Path('coverage.json').read_text())
expected=set()
fn=lambda z,x,y:f'{z}/{x}/{y}.png'
for k,item in cov.items():
 if len(k)==2:expected.update(fn(*p) for p in item['tiles'])
assert set(p.relative_to(root).as_posix() for p in root.rglob('*.png'))==expected
assert len(expected)==m['tiles']<5000
total=0
for n in sorted(expected):
 p=root/n;b=p.read_bytes();total+=len(b)
 assert len(b)<=49152 and b[:8]==b'\x89PNG\r\n\x1a\n' and struct.unpack('>IIBBBBB',b[16:29])==(256,256,8,2,0,0,0),n
 with Image.open(p) as im:im.verify()
 with Image.open(p) as im:im.load()
assert total==m['tileBytes']
names=[r['file'] for r in m['countries']+m['regions']]
assert set(re.findall(r'download href="([^"]+)"',(out/'index.html').read_text()))==set(names)
assert len(names)==len(cov) and len(m['countries'])==7
for rec in m['countries']+m['regions']:
 p=out/rec['file'];total+=p.stat().st_size
 assert hashlib.sha256(p.read_bytes()).hexdigest()==rec['sha256']
 assert p.stat().st_size==rec['bytes']<50_000_000
 wanted={'tiles/'+fn(*t) for t in cov[rec['id']]['tiles']}
 assert len(wanted)==rec['tiles'] and set(map(int,rec['levels']))==set(range(4,11))
 with zipfile.ZipFile(p) as z:
  assert z.testzip() is None and len(z.namelist())==len(wanted)+1
  assert z.read("CREDITS.txt")== (out/"CREDITS.txt").read_bytes()
  for name in wanted:assert z.read(name)==(root/name[6:]).read_bytes()
assert total<120_000_000
print('OK',len(expected),'RGB tiles,',len(names),'ZIP files,',total,'tile + archive bytes.')
