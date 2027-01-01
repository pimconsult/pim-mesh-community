from pathlib import Path
import hashlib,json,struct,re,zipfile
p=Path(__file__).resolve().parent
items=json.loads((p/'manifest.json').read_text())['countries']
assert set(a['id'] for a in items)==set('BE NL LU FR DE CH GB'.split())
for item in items:
 c=item['id']
 assert hashlib.sha256((p/(c+'.zip')).read_bytes()).hexdigest()==item['sha256']
 with zipfile.ZipFile(p/(c+'.zip')) as archive:
  coords=[]
  for key in archive.namelist():
   if not key.startswith('tiles/'):continue
   z,x,y=map(int,re.fullmatch(r'tiles/(\d+)/(\d+)/(\d+)\.png',key).groups())
   assert 4<=z<=15 and x<1<<z and y<1<<z
   d=archive.read(key)
   assert len(d)<=49152 and d==(p.parent/'pimmap'/key[6:]).read_bytes()
   coords.append((z,x,y))
  assert len(coords)==item['tiles']==len(set(coords)) and 0<len(coords)<=4096
  data=b'PM91'+c.encode('ascii')+struct.pack('<H',len(coords))+b''.join(struct.pack('<BHH',*v) for v in sorted(coords))
  f=p/(c+'.idx')
  f.write_bytes(data)
  assert f.read_bytes()==data
  print(c,len(coords),len(data))
