from playwright.sync_api import sync_playwright
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']);page=b.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('console',lambda m:print(m.text));page.set_content(build().replace('window.PEQUENO_PREVIEW=true','window.PEQUENO_PREVIEW=false'));page.on('console',lambda m:print(m.text));page.wait_for_timeout(800);print(page.locator('#sceneStatus20').inner_text(),errors);print('WebGL available:',page.evaluate('!!scene20'));assert page.locator('[data-groom="1"]').is_disabled();print('PASS locked salon (WebGL availability reported separately)');
 for term in ['la cama','la puerta','la ventana']:
  for i in range(2):
   page.locator(f'[data-gterm="{term}"]').click();page.locator(f'[data-ganswer="{term}"]').click()
 assert page.locator('[data-groom="1"]').is_enabled();page.locator('[data-groom="1"]').click();assert page.locator('h1').inner_text()=='Salon';page.locator('[data-action=switch]').click();assert page.locator('[data-groom="1"]').is_disabled();assert not errors,errors;print('PASS six skills, salon, profile isolation');b.close()
