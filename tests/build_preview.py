from pathlib import Path
import re,sys
base=Path(__file__).resolve().parents[1]
def build():
    html=(base/'index.html').read_text()
    html=html.replace('<link rel="manifest" href="manifest.webmanifest">','').replace('<link rel="apple-touch-icon" href="icons/icon-192.png">','').replace('<link rel="stylesheet" href="style.css">','<style>'+(base/'style.css').read_text()+'</style>')
    html=re.sub(r'<script src="([^\"]+)"></script>',lambda m:'<script>'+ (base/m[1]).read_text()+'</script>',html)
    return html.replace('<main id="app"></main>','<main id="app"></main><script>window.PEQUENO_PREVIEW=true;</script>')
if __name__=='__main__':
    Path(sys.argv[1]).write_text(build(),encoding='utf-8')
