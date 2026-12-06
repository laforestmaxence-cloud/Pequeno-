from playwright.sync_api import sync_playwright,expect
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height,target in [(320,568,2),(390,844,18),(844,390,4)]:
  page=b.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(build(False))
  assert page.locator('.p30nav button').count()==4
  assert page.locator('.p30nav button').evaluate_all('xs=>xs.map(e=>e.dataset.page)')==['home30','review30','couple','profiles']
  assert page.locator('.v40tools').evaluate('e=>!e.open')
  assert page.locator('.p30step[data-p30^="lesson:"]').count()==18
  assert page.locator('.p30step[data-p30="lesson:1"]').is_disabled()
  before=page.evaluate('JSON.stringify(state.profiles)')
  if width==390:page.screenshot(path='/mnt/data/Pequeno-V40-parcours.png')
  page.locator('[data-v40=menu]').tap();expect(page.get_by_role('heading',name='Choisis ton point de départ')).to_be_visible()
  page.locator(f'[data-v40="start:{target}"]').tap()
  qs=page.evaluate('n=>P40.start(P30,profile(),n).qs',target)
  for i,q in enumerate(qs):
   if q['mode']==1:page.get_by_role('button',name=q['w']['fr'],exact=True).tap()
   else:page.locator('#v40written').fill(q['w']['es']);page.locator(f'[data-v40="write:{i}"]').tap()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,i)
   if width==390 and i==0:page.screenshot(path='/mnt/data/Pequeno-V40-test.png')
  expect(page.get_by_role('heading',name='¡Muy bien!',exact=True)).to_be_visible()
  assert page.evaluate('JSON.stringify(state.profiles)')==before
  page.locator('[data-v40=apply]').tap()
  assert page.evaluate('n=>P30.next(profile())===n&&profile().v30===undefined&&Engine.validate(state)',target)
  assert page.locator('.v40skipped').count()==target
  assert not page.locator('.p30step[data-p30="lesson:0"]').is_disabled()
  if target<18:assert not page.locator(f'.p30step[data-p30="lesson:{target}"]').is_disabled()
  page.locator('[data-action=switch]').tap()
  assert page.evaluate('P30.next(profile())===0&&profile().v40===undefined')
  page.locator('[data-v40=menu]').tap();page.locator('[data-v40="start:1"]').tap()
  for i in range(6):page.locator(f'[data-v40="skip:{i}"]').tap()
  expect(page.get_by_role('heading',name='Encore un peu de pratique')).to_be_visible()
  assert page.locator('[data-v40=apply]').count()==0
  page.locator('[data-v40=close]').tap();assert page.evaluate('profile().v40===undefined')
  page.locator('[data-p30="lesson:0"]').first.tap();page.locator('[data-p30=begin]').tap()
  expect(page.locator('.v40-coach-person')).to_have_count(1)
  page.get_by_role('button',name='Maman',exact=True).tap()
  expect(page.locator('.v40coach span')).to_have_text('¡Muy bien!')
  page.locator('[data-p30=next]').tap();page.locator('[data-p30=close]').tap()
  page.locator('[data-page=couple]').tap();expect(page.locator('[data-j353="start:restaurant"]')).to_be_visible()
  page.locator('[data-action=switch]').tap()
  assert page.evaluate('n=>P30.next(profile())===n&&profile().v30===undefined',target)
  assert not errors,errors;print('PASS placement success/failure, four tabs, coach, Juntos and isolated profiles',width,height,target)
  page.close()
 b.close()
