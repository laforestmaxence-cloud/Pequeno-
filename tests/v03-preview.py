from pathlib import Path
from playwright.sync_api import sync_playwright,expect
base=Path(__file__).resolve().parents[1]
html=(base/'index.html').read_text().replace('<link rel="manifest" href="manifest.webmanifest">','').replace('<link rel="apple-touch-icon" href="icons/icon-192.png">','').replace('<link rel="stylesheet" href="style.css">','<style>'+(base/'style.css').read_text()+'</style>')
for f in ['game-v20.js','scene-math-v21.js','scene-v20.js','immersive-v20.js','words.js','extra-words.js','words-v04.js','conversations-v04.js','words-v05.js','words-v06.js','conversations-v06.js','words-v07.js','conversations-v07.js','words-v08.js','conversations-v08.js','engine.js','v03.js','v04.js','life-v05.js','juntos-v06.js','adventure-v07.js','storage-v08.js','app.js']: html=html.replace(f'<script src="{f}"></script>', '<script>'+ (base/f).read_text()+'</script>')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844});errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r.url));page.set_content(html.replace('<main id="app"></main>','<main id="app"></main><script>window.PEQUENO_PREVIEW=true;</script>'))
 page.locator('[data-extra=placement]').click()
 for i in range(8):
  correct=page.evaluate('i=>PLACEMENT[i][1]',i);page.get_by_role('button',name=correct,exact=True).click();page.locator('[data-extraaction=placenext]').click()
 expect(page.get_by_text('8/8 · Défi avancé')).to_be_visible();assert page.evaluate('profile().xp')==0;print('PASS 1 — placement complet, sans XP')
 page.locator('[data-extra=adaptive]').click();assert page.evaluate('lesson.mode')=='write';page.locator('[data-action=switch]').click();assert page.evaluate('profile().placement') is None;page.locator('[data-extra=adaptive]').click();assert page.evaluate('lesson.mode')=='recognize';page.locator('[data-page=world]').click();print('PASS 2 — deux difficultés distinctes')
 page.locator('[data-extra=memory]').click();cards=page.evaluate('activity.cards');i=0;j=next(j for j,c in enumerate(cards) if c['id']!=cards[i]['id']);page.locator(f'[data-memory="{i}"]').click();page.locator(f'[data-memory="{j}"]').click();assert page.evaluate('activity.matched.length')==0;page.locator('[data-extraaction=memoryclose]').click()
 for id in set(c['id'] for c in cards):
  for i,c in enumerate(cards):
   if c['id']==id:page.locator(f'[data-memory="{i}"]').click()
 expect(page.get_by_text('¡Enhorabuena! Toutes les paires trouvées.')).to_be_visible();assert page.evaluate('profile().xp')==0;print('PASS 3 — mémory, erreur puis toutes les paires')
 page.locator('[data-page=world]').first.click();page.locator('[data-extra=sentence]').click()
 for _ in range(3):
  tokens=page.evaluate('activity.tokens.map(t=>t.id).sort((a,b)=>a-b)');page.locator(f'[data-token="{tokens[0]}"]').click();page.locator(f'[data-tokenremove="{tokens[0]}"]').click()
  for i in tokens:page.locator(f'[data-token="{i}"]').click()
  page.locator('[data-extraaction=sentencecheck]').click();expect(page.get_by_text('¡Perfecto!')).to_be_visible();page.locator('[data-extraaction=sentencenext]').click()
 expect(page.get_by_text('3/3 phrases réussies au premier essai.')).to_be_visible();print('PASS 4 — reconstruction et retrait de mots')
 page.locator('[data-page=world]').first.click();page.locator('[data-page=grammar]').click();assert page.locator('[data-grammarvoice]').count()==6;print('PASS 5 — six fiches de grammaire')
 page.locator('[data-page=world]').click();page.locator('.juntos-intro [data-page=couple]').click();page.locator('[data-challenge=cafe]').click();expect(page.get_by_text('1/2 confirmations')).to_be_visible();page.locator('[data-action=switch]').click();page.locator('.juntos-intro [data-page=couple]').click();page.locator('[data-challenge=cafe]').click();expect(page.get_by_text('2/2 confirmations')).to_be_visible();print('PASS 6 — confirmation des deux profils')
 page.locator('[data-page=profiles]').click();f=page.locator('form.avatarform').first;f.locator('[name=color]').select_option('sea');f.locator('[name=accessory]').select_option('hat');f.get_by_role('button').click();assert page.evaluate('state.profiles[0].avatar.color')=='sea';assert page.evaluate('state.profiles[1].avatar') is None;print('PASS 7 — avatar indépendant')
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors;assert not requests,requests;print('PASS 8 — aucun débordement, erreur JS ni requête réseau');b.close()
