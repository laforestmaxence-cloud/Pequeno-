from playwright.sync_api import sync_playwright,expect
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(build(False))
 page.locator('[data-p30="x32:dict"]').tap();page.locator('#p32search').fill('maman');expect(page.locator('#p32results')).to_contain_text('Mamá');page.locator('#p32search').fill('qzxqzxqzx');expect(page.locator('#p32results')).to_contain_text('0 résultat');page.locator('[data-p30="x32:close"]').tap();print('PASS dictionnaire tactile, recherche bilingue et aucun résultat')
 page.locator('[data-p30="x32:verbs"]').tap();page.locator('[data-p30="x32:verb:0"]').tap();page.locator('[data-p30="x32:start"]').tap();expect(page.locator('[data-p30="x32:next"]')).to_be_disabled()
 answers=['soy','eres','es','somos','sois','son']
 for i,answer in enumerate(answers):
  page.get_by_role('button',name=answer,exact=True).tap();assert page.get_by_role('heading',name='Correction',exact=False).count()==0;assert page.evaluate('profile().v32===undefined');page.locator('[data-p30="x32:next"]').tap()
 expect(page.get_by_role('heading',name='Correction · 6/6')).to_be_visible();assert page.evaluate('profile().v32[0].best===6&&profile().v32[0].attempts===1');print('PASS choix uniques, correction différée et résultat individuel')
 page.locator('[data-action=switch]').tap();assert page.evaluate('profile().v32===undefined');page.locator('[data-action=switch]').tap();assert page.evaluate('profile().v32[0].best===6');page.locator('[data-p30="x32:verbs"]').tap();expect(page.get_by_text('Meilleur : 6/6',exact=True)).to_be_visible();assert not errors,errors;print('PASS changement de profil et conservation du score en mémoire');b.close()
