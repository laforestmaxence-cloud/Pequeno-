from pathlib import Path
from playwright.sync_api import sync_playwright,expect
base=Path(__file__).resolve().parents[1]
from build_preview import build
html=build()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844});errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r.url));page.set_content(html.replace('<main id="app"></main>','<main id="app"></main><script>window.PEQUENO_PREVIEW=true;</script>'))
 page.locator('nav [data-page=talk]').click();assert page.locator('[data-v04talk]').count()==60;assert page.locator('[data-dialog]').count()==3;print('PASS 1 — 30 dialogues à embranchements + 3 classiques')
 for i in range(1,16):
  for route in [0,1]:
   page.locator(f'[data-v04talk="{i}"]').click();r=page.evaluate(f'workshop.item.routes[{route}]');page.get_by_role('button',name=r['es'],exact=True).click();assert page.locator('.word').inner_text()==r['next'];page.get_by_role('button',name=r['reply'],exact=True).click();assert page.evaluate('workshop.done');assert page.evaluate(f"profile().practice['talk-{i}'].streak")==1;page.locator('[data-v04next]').click()
 print('PASS 2 — les 30 parcours complets, pas de progression prématurée')
 page.locator('[data-v04talk="1"]').click();bad=page.evaluate('workshop.item.wrong');page.get_by_role('button',name=bad,exact=True).click();assert page.evaluate('workshop.wrong');r=page.evaluate('workshop.item.routes[0]');page.get_by_role('button',name=r['es'],exact=True).click();page.locator('[data-v04hint]').click();page.locator('[data-v04hint]').click();page.get_by_role('button',name=r['reply'],exact=True).click();assert page.evaluate("profile().practice['talk-1'].streak")==0;print('PASS 3 — erreur, deux indices, délai court')
 page.locator('[data-v04mic]').click();expect(page.locator('#voice-status')).to_have_text('Coche le consentement avant de démarrer.');page.locator('#voiceform input').fill(r['reply']);page.locator('#voiceform button').click();expect(page.locator('#voice-status')).to_have_text('La phrase correspond au modèle.');print('PASS 4 — consentement et alternative écrite')
 page.evaluate("()=>{window.SpeechRecognition=class{constructor(){this.processLocally=false}start(){window.micStarted=this.processLocally}abort(){window.micAborted=true}}}")
 page.locator('#voiceConsent').check();page.locator('[data-v04mic]').click();assert page.evaluate('window.micStarted') is True;page.locator('[data-action=switch]').click();assert page.evaluate('window.micAborted') is True;assert page.evaluate('profile().practice') is None;print('PASS 5 — API simulée locale, arrêt au changement de profil')
 page.locator('[data-v04=listen]').click();assert page.locator('.word').inner_text()=='Écoute avant de choisir.';page.evaluate('()=>{window.rates=[];speak=(s,r)=>rates.push(r)}');page.locator('[data-v04say=slow]').click();page.locator('[data-v04say=normal]').click();assert page.evaluate('rates')==[.65,1];page.locator('[data-v04hint]').click();page.locator('[data-v04hint]').click();expected=page.evaluate('workshop.item.fr');page.get_by_role('button',name=expected,exact=True).click();assert page.evaluate('workshop.done');assert page.evaluate("profile().practice['listen-'+workshop.id].streak")==0;print('PASS 6 — écoute, vitesses simulées, indices')
 page.locator('nav [data-page=world]').click();page.locator('[data-v04=grammar]').click()
 for i in range(1,9):
  assert page.evaluate('workshop.id')==i;ans=page.evaluate('workshop.item[2]');page.get_by_role('button',name=ans,exact=True).click();assert page.evaluate('workshop.done');page.locator('[data-v04next]').click()
 print('PASS 7 — huit exercices de grammaire interactifs')
 page.evaluate("profile().practice['grammar-1'].due=0");page.locator('nav [data-page=review]').click();page.locator('[data-v04due=grammar-1]').click();assert page.evaluate('workshop.id')==1;ans=page.evaluate('workshop.item[2]');page.get_by_role('button',name=ans,exact=True).click();assert page.evaluate("profile().practice['grammar-1'].streak")==2;assert page.evaluate('profile().xp')==0;print('PASS 8 — rappel échu, intervalle augmenté, pas de XP')
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors;assert not requests,requests;print('PASS 9 — aucun débordement, erreur JS ni requête réseau');b.close()
