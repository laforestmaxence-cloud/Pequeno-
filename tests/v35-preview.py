from playwright.sync_api import sync_playwright,expect
from build_preview import build

# Real application with inline local assets, Chromium touch emulation.
# This is not a physical iPhone, installed PWA or voice test.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(375,812),(390,844),(844,390)]:
  page=b.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(build(False))
  assert page.locator('html').evaluate("e=>e.classList.contains('pequeno35')")
  expect(page.get_by_role('heading',name='¡Hola, pequeño!')).to_be_visible()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,height)
  assert page.locator('.p30hero').evaluate('el=>getComputedStyle(el).backgroundImage').startswith('linear-gradient')
  assert page.locator('.p30nav button').count()==4
  for x in page.locator('.p30nav button').all():
   r=x.bounding_box();assert r['width']>=44 and r['height']>=44,(width,r)
  assert page.locator('.primary').first.evaluate('el=>getComputedStyle(el).transitionDuration')=='0s'
  assert page.locator('.p30step[data-p30="lesson:1"]').is_disabled()
  before=page.evaluate('JSON.stringify(state.profiles)')
  for dest in ['review30','places30','profiles','home30']:
   page.locator('[data-page="'+dest+'"]').tap()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,dest)
  assert page.evaluate('JSON.stringify(state.profiles)')==before
  if width==390: page.screenshot(path='/mnt/data/Pequeno-V3.5-accueil.png')
  page.locator('[data-p30="lesson:0"]').first.tap()
  expect(page.get_by_role('heading',name='Mis palabras')).to_be_visible()
  page.locator('[data-p30=begin]').tap()
  expect(page.get_by_role('heading',name='Mamá',exact=True)).to_be_visible()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  page.get_by_role('button',name='Maman',exact=True).tap()
  expect(page.get_by_text('¡Perfecto!')).to_be_visible()
  assert page.evaluate('profile().v30[0].mask===1')
  assert page.locator('.choices .right').evaluate('el=>getComputedStyle(el).opacity')=='1'
  if width==390: page.screenshot(path='/mnt/data/Pequeno-V3.5-exercice.png')
  page.locator('[data-p30=next]').tap()
  page.locator('[data-p30=close]').tap()
  page.locator('[data-action=switch]').tap()
  assert page.evaluate('profile().v30===undefined')
  page.locator('[data-action=switch]').tap()
  assert page.evaluate('profile().v30[0].mask===1')
  assert not errors,errors
  print('PASS Costa Clara, navigation, first answer and profile isolation',width,height)
  page.close()
 legacy=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 legacy.set_content(build(True))
 assert not legacy.locator('html').evaluate("e=>e.classList.contains('pequeno35')")
 print('PASS theme not applied to legacy')
 b.close()
