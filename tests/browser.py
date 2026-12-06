from playwright.sync_api import sync_playwright,expect
import json, tempfile
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 c=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,accept_downloads=True)
 page=c.new_page(); errors=[]; foreign=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.on('request',lambda r: foreign.append(r.url) if not r.url.startswith('http://127.0.0.1:8765/') else None)
 page.goto('http://127.0.0.1:8765/');expect(page.get_by_role('heading',name='¡Hola, Profil 1!')).to_be_visible()
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
 page.screenshot(path='/mnt/data/Pequeno-accueil.png',full_page=True)
 print('PASS 1 — accueil mobile et 5 lieux')
 page.get_by_role('button',name='La habitación',exact=False).click();page.get_by_role('button',name='Reconnaître la traduction',exact=False).click()
 for _ in range(5):
  word=page.locator('.word').inner_text();expected=page.evaluate('(s)=>ALL_WORDS.find(w=>w.es===s).fr',word);page.get_by_role('button',name=expected,exact=True).click();expect(page.get_by_text('¡Perfecto!')).to_be_visible();page.get_by_role('button',name='Continuar →').click()
 expect(page.get_by_text('5/5 réussis du premier coup.')).to_be_visible();print('PASS 2 — QCM complet et XP')
 page.get_by_role('button',name='Retour au village').click();page.locator('[data-action=switch]').click();assert page.evaluate('JSON.parse(localStorage.getItem("pequeno.v1")).profiles[1].xp')==0
 page.reload();expect(page.get_by_role('heading',name='¡Hola, Profil 2!')).to_be_visible();page.locator('[data-action=switch]').click();assert page.evaluate('JSON.parse(localStorage.getItem("pequeno.v1")).profiles[0].xp')==50;print('PASS 3 — isolation et rechargement')
 page.locator('[data-zone="2"]').click();page.locator('[data-start=write]').click();w=page.locator('.word').inner_text();es=page.evaluate('(s)=>ALL_WORDS.find(w=>w.fr===s).es',w);page.get_by_role('textbox').fill(es);page.get_by_role('button',name='Vérifier').click();expect(page.get_by_text('¡Perfecto!')).to_be_visible();print('PASS 4 — saisie espagnole')
 page.locator('[data-page=world]').click();page.locator('nav [data-page=talk]').click();page.locator('[data-dialog="0"]').click();page.locator('[data-dialoganswer]').filter(has_text='Quiero un café').click();expect(page.get_by_text('¡Muy bien!')).to_be_visible();page.locator('[data-action=nextdialog]').click();expect(page.get_by_text('¿Con leche o solo?')).to_be_visible();print('PASS 5 — dialogue guidé')
 page.locator('[data-page=profiles]').click();page.locator('form.rename').first.get_by_role('textbox').fill('Test <b>');page.locator('form.rename').first.get_by_role('button').click();expect(page.get_by_role('heading',name='Test <b>')).to_be_visible();assert page.locator('h2 b').count()==0
 with page.expect_download() as download: page.locator('[data-action=export]').click()
 assert json.load(open(download.value.path()))['profiles'][0]['xp']==60
 print('PASS 6 — renommage échappé et export JSON')
 page.evaluate('navigator.serviceWorker.ready');page.wait_for_function('navigator.serviceWorker.controller !== null');c.set_offline(True);page.reload();expect(page.get_by_role('heading',name='¡Hola, Test <b>!')).to_be_visible();page.locator('[data-zone="5"]').click();expect(page.get_by_role('heading',name='El viaje')).to_be_visible();print('PASS 7 — PWA hors ligne après mise en cache')
 assert not errors,errors;assert not foreign,foreign;print('PASS 8 — aucune erreur JavaScript ni requête externe observée (hors voix)')
 b.close()
