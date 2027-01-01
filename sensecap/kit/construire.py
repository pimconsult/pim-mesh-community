"""Assemble the public RC6 application on the user's own computer. Never flash."""
from pathlib import Path
import argparse,hashlib,os,shutil,struct,subprocess,sys,uuid,urllib.request,zipfile
ROOT=Path(__file__).resolve().parent
URL='https://codeload.github.com/meshcore-dev/MeshCore/zip/refs/tags/repeater-v1.19.0'
SHA='6b8e1d807bf0650f612eb6f5e04f5d4c3dadcd4b9d320737f8b3014229d1ff35'
TARGET='PIM_SenseCap_Solar_repeater'
def verify(raw):
    if not raw or len(raw)%512:raise ValueError('Taille UF2 incorrecte')
    payload=bytearray()
    for i in range(len(raw)//512):
        block=raw[i*512:(i+1)*512]
        h=struct.unpack_from('<8I',block)
        if h!=(0x0a324655,0x9e5d5157,0x2000,0x27000+i*256,256,i,len(raw)//512,0xada52840) or block[508:]!=bytes.fromhex('306fb10a'):
            raise ValueError('En-tête UF2 inattendu')
        payload.extend(block[32:288])
    if len(payload)>0xed000-0x27000 or b'v1.19.0-pim1rc6\0' not in payload or b'get radio.diag' not in payload:
        raise ValueError('Image hors zone ou version inattendue')
    return payload

def main():
    parser=argparse.ArgumentParser(description='Créer le fichier UF2 du répéteur PIM Mesh RC6. Aucune connexion au matériel.')
    parser.add_argument('--archive',type=Path,help='Archive MeshCore repeater-v1.19.0 déjà téléchargée')
    parser.add_argument('--pio',action='store_true',help='Utiliser PlatformIO déjà installé dans cet interpréteur Python')
    parser.add_argument('--verify',type=Path,help='Contrôler uniquement un UF2 local')
    args=parser.parse_args()
    if args.verify:
        verify(args.verify.read_bytes());print('Structure et version vérifiées.');return
    if not shutil.which('git'):raise SystemExit('Installez Git puis relancez ce programme.')
    work=ROOT/'construction'
    work.mkdir(exist_ok=True)
    file=work/'meshcore.zip'
    if args.archive:file=args.archive
    elif not file.exists():
        print('Téléchargement de MeshCore Repeater 1.19.0…',flush=True)
        with urllib.request.urlopen(URL,timeout=120) as res:src=res.read()
        if hashlib.sha256(src).hexdigest()!=SHA:raise SystemExit('Archive officielle différente. Arrêt.')
        file.write_bytes(src)
    if hashlib.sha256(file.read_bytes()).hexdigest()!=SHA:raise SystemExit('Archive officielle non reconnue.')
    project=work/('rc6-'+uuid.uuid4().hex[:8])
    project.mkdir()
    with zipfile.ZipFile(file) as z:
        prefix='MeshCore-repeater-v1.19.0/'
        for name in z.namelist():
            if not name.startswith(prefix) or name.endswith('/'):continue
            local=name[len(prefix):]
            if not local.startswith(('src/','lib/','variants/sensecap_solar/','examples/simple_repeater/','boards/','bin/uf2conv/','arch/nrf52/')) and local not in ('platformio.ini','create-uf2.py','license.txt','library.json'):continue
            dest=project/local
            if not dest.resolve().is_relative_to(project):raise ValueError('Chemin inattendu')
            dest.parent.mkdir(parents=True,exist_ok=True)
            content=z.read(name)
            if local=='create-uf2.py':
                for arg in (b'firmware_hex',b'uf2_file'):
                    content=content.replace(b', '+arg+b',',b', chr(34) + '+arg+b' + chr(34),')
            dest.write_bytes(content)
    shutil.copytree(ROOT/'sources',project,dirs_exist_ok=True)
    py=sys.executable
    if not args.pio:
        venv=work/'venv'
        if not venv.exists():subprocess.run([py,'-m','venv',venv],check=True)
        py=str(venv/('Scripts/python.exe' if os.name=='nt' else 'bin/python'))
        subprocess.run([py,'-m','pip','install','platformio==6.2.0'],check=True)
    env=os.environ.copy()
    env.setdefault('PLATFORMIO_CORE_DIR',str(work/'pio'))
    env.setdefault('PLATFORMIO_BUILD_DIR',str(project/'.pio/build'))
    env['PLATFORMIO_SETTING_ENABLE_TELEMETRY']='no'
    subprocess.run([py,'-m','platformio','run','-e',TARGET,'-j','6','-t','create_uf2'],cwd=project,env=env,check=True)
    raw=(Path(env['PLATFORMIO_BUILD_DIR'])/TARGET/'firmware.uf2').read_bytes()
    verify(raw)
    checksum=hashlib.sha256(raw).hexdigest()
    dest=ROOT/('PIM-Mesh-RC6-'+checksum[:10]+'.uf2')
    if dest.exists() and dest.read_bytes()!=raw:raise ValueError('Fichier existant différent')
    dest.write_bytes(raw)
    print('Fichier créé',dest)
    print('SHA-256',checksum)
    print('Aucune installation effectuée.')
if __name__=='__main__':main()
