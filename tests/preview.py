from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import json
base=Path(__file__).resolve().parents[1]
# In-memory rendering on the browser's initial blank page; no navigation or network.
from build_preview import build
html=build()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844});errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r.url));page.set_content(html.replace('<main id="app"></main>','<main id="app"></main><script>window.PEQUENO_PREVIEW=true;</script>'))
 expect(page.get_by_role('heading',name='¡Hola, Profil 1!')).to_be_visible();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert page.locator('[data-zone]').count()==5;print('PASS 1 — accueil mobile et cinq zones')
 page.locator('[data-zone="1"]').click();page.locator('[data-start=recognize]').click()
 for _ in range(5):
  word=page.locator('.word').inner_text();expected=page.evaluate('(s)=>ALL_WORDS.find(w=>w.es===s).fr',word);page.get_by_role('button',name=expected,exact=True).click();expect(page.get_by_text('¡Perfecto!')).to_be_visible();page.locator('[data-action=next]').click()
 expect(page.get_by_text('5/5 réussis du premier coup.')).to_be_visible();print('PASS 2 — QCM complet')
 page.get_by_role('button',name='Retour au village').click();page.locator('[data-action=switch]').click();assert page.evaluate('profile().xp')==0;page.locator('[data-action=switch]').click();assert page.evaluate('profile().xp')==50;print('PASS 3 — isolation en mémoire')
 page.locator('[data-zone="2"]').click();page.locator('[data-start=write]').click();w=page.locator('.word').inner_text();es=page.evaluate('(s)=>ALL_WORDS.find(w=>w.fr===s).es',w);page.get_by_role('textbox').fill(es);page.get_by_role('button',name='Vérifier').click();expect(page.get_by_text('¡Perfecto!')).to_be_visible();print('PASS 4 — saisie espagnole')
 page.locator('[data-page=world]').click();page.locator('nav [data-page=talk]').click();page.locator('[data-dialog="0"]').click();page.locator('[data-dialoganswer]').filter(has_text='Quiero un café').click();expect(page.get_by_text('¡Muy bien!')).to_be_visible();page.locator('[data-action=nextdialog]').click();expect(page.get_by_text('¿Con leche o solo?')).to_be_visible();print('PASS 5 — dialogue guidé')
 page.locator('[data-page=profiles]').click();page.locator('form.rename').first.get_by_role('textbox').fill('Test <b>');page.locator('form.rename').first.get_by_role('button').click();expect(page.get_by_role('heading',name='Test <b>')).to_be_visible();assert page.locator('h2 b').count()==0;print('PASS 6 — renommage échappé')
 assert not errors,errors;assert not requests,requests;print('PASS 7 — aucune erreur JavaScript ni requête réseau (voix non sollicitée)');b.close()
