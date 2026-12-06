from playwright.sync_api import sync_playwright,expect
from build_preview import build

# Complete application with real handlers, Chromium touch simulation, not physical iOS.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(375,812),(390,844),(844,390)]:
  page=b.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(build(False))
  assert page.locator('.p30nav svg').count()==4
  for x in page.locator('.p30nav button').all():
   r=x.bounding_box();assert r['width']>=44 and r['height']>=44
  page.locator('[data-page=places30] svg').tap()
  assert page.locator('[data-p30="place:8"]').is_disabled()
  assert page.locator('.costa-shop-link').count()==4
  page.locator('[data-page=home30] svg').tap()
  page.locator('[data-p30="lesson:0"]').first.tap()
  page.locator('[data-p30=begin]').tap()
  expect(page.locator('.costa-exercise-art')).to_have_count(1)
  expect(page.get_by_role('heading',name='Mamá',exact=True)).to_be_visible()
  page.get_by_role('button',name='Maman',exact=True).tap()
  expect(page.locator('.costa-ok')).to_have_text('¡Perfecto!')
  assert page.locator('.costa-ok').evaluate('e=>getComputedStyle(e).animationName')=='none'
  assert page.evaluate('profile().v30[0].mask===1')
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  if width==390: page.screenshot(path='/mnt/data/Pequeno-V352-exercice.png')
  page.locator('[data-p30=next]').tap()
  expect(page.get_by_role('heading',name='Papa',exact=True)).to_be_visible()
  page.locator('.choices button').filter(has_not_text='Papá').first.tap()
  expect(page.locator('.costa-error')).to_contain_text('On apprend ensemble')
  assert page.evaluate('profile().v30[1].mask===0')
  if width==390:page.screenshot(path='/mnt/data/Pequeno-V352-correction.png')
  page.locator('[data-p30=next]').tap();page.locator('[data-p30=close]').tap()
  page.evaluate("for(let i=0;i<12;i++)for(const w of P30.lessons[i].items)P30.record(profile(),w.id,1,true,1);render()")
  page.locator('[data-page=places30]').tap()
  before=page.evaluate('JSON.stringify(state.profiles)')
  for n,title in [(8,'Café de Carmen'),(9,'Marché de Pablo'),(10,'Boulangerie de Ana'),(11,'Gare de Luis')]:
   page.locator('[data-p30="place:'+str(n)+'"]').tap()
   expect(page.get_by_role('heading',name=title,exact=True)).to_be_visible()
   expect(page.locator('.costa-shop-art')).to_have_count(1)
   ids=page.locator('[data-spot]').evaluate_all('xs=>xs.map(e=>e.dataset.spot)')
   assert len(ids)>=3 and len(set(ids))==len(ids)
   label=page.locator('[data-spot]').first.get_attribute('aria-label')
   page.locator('[data-spot]').first.tap()
   expect(page.locator('.p30selected')).to_contain_text(label)
   assert page.locator('[data-spot]').evaluate_all('xs=>xs.map(e=>e.dataset.spot)')==ids
   second=page.locator('[data-spot]').nth(1);label=second.get_attribute('aria-label')
   second.focus();second.press('Enter')
   expect(page.locator('.p30selected')).to_contain_text(label)
   assert page.evaluate('JSON.stringify(state.profiles)')==before
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,title)
   if width==390 and n==8:page.screenshot(path='/mnt/data/Pequeno-V352-cafe.png')
   page.locator('[data-p30=backplace]').tap()
  page.locator('[data-action=switch]').tap()
  assert page.evaluate('profile().v30===undefined')
  page.locator('[data-action=switch]').tap()
  assert page.evaluate('profile().v30[0].mask===1')
  assert not errors,errors
  print('PASS Costa352 real exercise, right/wrong, four interactive shops, keyboard, profiles',width,height)
  page.close()
 page=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,reduced_motion='no-preference')
 page.set_content(build(False))
 page.locator('[data-p30="lesson:0"]').first.tap();page.locator('[data-p30=begin]').tap()
 page.get_by_role('button',name='Maman',exact=True).tap()
 assert page.locator('.costa-ok').evaluate('e=>getComputedStyle(e).animationName')=='costa-feedback-in'
 page.close()
 legacy=b.new_page(viewport={'width':390,'height':844});legacy.set_content(build(True))
 assert legacy.locator('.costa-exercise-art,.costa-shop-art,.p30nav svg').count()==0
 print('PASS optional feedback animation and legacy isolation')
 b.close()
