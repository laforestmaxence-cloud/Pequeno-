from playwright.sync_api import sync_playwright
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(build().replace('window.PEQUENO_PREVIEW=true','window.PEQUENO_PREVIEW=false'))
 for term,step in [('la cama','bed'),('la ventana','window'),('la puerta','door')]:
  assert page.evaluate('story211(profile())')==step
  for i in range(2):
   page.locator('[data-gparent]').click();assert page.locator('#gamequiz20 [data-gterm]').get_attribute('data-gterm')==term
   page.locator('#gamequiz20 [data-gterm]').click();page.locator(f'[data-ganswer="{term}"]').click()
 print('PASS story progression from bed to window to door via parents')
 assert page.evaluate('story211(profile())')=='complete';page.locator('[data-gparent]').click();assert page.get_by_text('¡Lo conseguimos!',exact=False).count()>=1;page.locator('#gamequiz20 [data-groom="1"]').click();assert page.locator('h1').inner_text()=='Salon';print('PASS narrative finale and unlocked salon')
 page.locator('[data-action=switch]').click();assert page.evaluate('story211(profile())')=='bed';assert page.locator('[data-groom="1"]').is_disabled();assert not errors,errors;print('PASS independent story progress and no JS error');b.close()
