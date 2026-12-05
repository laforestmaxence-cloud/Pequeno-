from playwright.sync_api import sync_playwright,expect
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844});errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r.url));page.set_content(build());assert page.evaluate('ALL_WORDS.length')==700
 print('PASS 1 — catalogue 600')
 page.locator('nav [data-page=talk]').click();assert page.locator('[data-v04talk]').count()==60
 for i in range(31,46):
  for route in [0,1]:
   page.locator(f'[data-v04talk="{i}"]').click();r=page.evaluate(f'workshop.item.routes[{route}]');page.get_by_role('button',name=r['es'],exact=True).click();page.get_by_role('button',name=r['reply'],exact=True).click();assert page.evaluate('workshop.done');page.locator('[data-v04next]').click()
 print('PASS 2 — 30 branches de conversation')
 def adv():
  page.locator('nav [data-page=world]').click();page.locator('.aventura [data-page=adventure]').click()
 adv()
 for id in ['granada','sevilla','valencia','madrid','galicia']:
  for branch in [0,1]:
   page.locator(f'[data-adv-start="{id}"]').click();page.locator(f'[data-adv-answer="{branch}"]').click();page.locator('[data-adv-answer="1"]').click();assert not page.evaluate('adventureRound.done');page.locator('[data-adv-answer="0"]').click();assert page.evaluate('adventureRound.done');page.locator('[data-adv-back]').first.click()
 assert page.evaluate('profile().adventure.done.length')==5;print('PASS 3 — 10 branches histoires et erreurs')
 for id in ['keys','ticket','bag','read-1','read-2','read-3','verb-1','verb-2','verb-3','verb-4','verb-5','verb-6']:
  page.locator(f'[data-adv-start="{id}"]').click();good=page.evaluate('adventureRound.opts.indexOf(adventureRound.item[5])');page.locator(f'[data-adv-answer="{1-good}"]').click();assert not page.evaluate('adventureRound.done');page.locator(f'[data-adv-answer="{good}"]').click();assert page.evaluate('adventureRound.done');page.locator('[data-adv-back]').first.click()
 assert page.evaluate('profile().adventure.done.length')==17;print('PASS 4 — 12 activités de compréhension et grammaire')
 page.locator('[data-adv-mode=es]').click();page.locator('[data-adv-start=granada]').click();assert not page.get_by_text('À Grenade,',exact=False).count();page.locator('[data-adv-hint]').click();expect(page.get_by_text('À Grenade,',exact=False)).to_be_visible();page.locator('[data-adv-back]').first.click();print('PASS 5 — immersion et traduction à la demande')
 page.locator('#journalform textarea').fill('Hola <script>alert(1)</script>');page.locator('#journalform button').click();expect(page.locator('.journal-entry')).to_have_text('Hola <script>alert(1)</script>');assert page.locator('.journal-entry script').count()==0;page.locator('[data-action=switch]').click();adv();assert page.locator('.journal-entry').count()==0;assert page.evaluate('Engine.translation(profile())');page.locator('[data-action=switch]').click();adv();assert page.locator('.journal-entry').count()==1;page.once('dialog',lambda d:d.accept());page.locator('[data-adv-delete]').click();assert page.locator('.journal-entry').count()==0;print('PASS 6 — journal séparé, échappement et suppression')
 for width in [320,390,740]:
  page.set_viewport_size({'width':width,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
 assert page.evaluate('Engine.validate(state)');assert not errors,errors;assert not requests,requests;print('PASS 7 — mobile, validation, zéro erreur JS et zéro requête');b.close()
