from pathlib import Path
import re,sys
base=Path(__file__).resolve().parents[1]
def build(legacy=True):
    html=(base/'index.html').read_text()
    html=html.replace('<link rel="manifest" href="manifest.webmanifest">','').replace('<link rel="apple-touch-icon" href="icons/icon-192.png">','').replace('<link rel="stylesheet" href="style.css">','<style>'+(base/'style.css').read_text()+'</style>')
    html=html.replace('<link rel="stylesheet" href="avatar.css">','<style>'+(base/'avatar.css').read_text()+'</style>')
    if legacy:
        html=html.replace('<script src="game-v20.js"></script>', '<script src="game-v20.js"></script>'+''.join(f'<script src="{f}"></script>' for f in ['scene-math-v21.js','scene-v20.js','immersive-v20.js']))
    html=re.sub(r'<script src="([^\"]+)"></script>',lambda m:'<script>'+ (base/m[1]).read_text()+'</script>',html)
    return html.replace('<main id="app"></main>','<main id="app"></main><script>window.PEQUENO_PREVIEW='+str(legacy).lower()+';window.PEQUENO_LEGACY3D='+str(legacy).lower()+';</script>')
if __name__=='__main__':
    Path(sys.argv[1]).write_text(build(),encoding='utf-8')
