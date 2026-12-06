from playwright.sync_api import sync_playwright,expect
from build_preview import build

# Complete application, local inline assets; simulated mobile viewport, not physical iOS.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(375,812),(390,844),(844,390)]:
  page=b.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(build(False))
  expect(page.locator('.costa-person')).to_have_attribute('aria-label','Personnage, étape 1')
  expect(page.locator('.costa-stop')).to_have_count(8)
  expect(page.locator('.costa-land')).to_have_count(8)
  expect(page.locator('.costa-stop[data-costa-state=locked]')).to_have_count(7)
  assert page.locator('.costa-route-progress').evaluate('e=>e.value===0&&e.max===20')
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,height)
  assert page.locator('.costa-person').evaluate('el=>getComputedStyle(el).animationName')=='none'
  assert page.evaluate('new Set(Array.from({length:8},(_,i)=>Costa351.portrait(i))).size===8')
  assert page.evaluate('new Set(Array.from({length:8},(_,i)=>Costa351.landscape(i))).size===8')
  before=page.evaluate('JSON.stringify(state.profiles)')
  page.locator('[data-page=review30]').tap();page.locator('[data-page=home30]').tap()
  assert page.evaluate('JSON.stringify(state.profiles)')==before
  assert page.locator('.costa-route-progress').count()==1
  if width==390:
   page.screenshot(path='/mnt/data/Pequeno-V351-accueil.png')
   page.locator('.costa-stop').first.scroll_into_view_if_needed()
   page.screenshot(path='/mnt/data/Pequeno-V351-parcours.png')
  page.locator('[data-p30="lesson:0"]').first.tap()
  expect(page.get_by_role('heading',name='Mis palabras')).to_be_visible()
  assert page.locator('.costa-person').count()==0
  page.locator('[data-p30=begin]').tap()
  page.get_by_role('button',name='Maman',exact=True).tap()
  expect(page.get_by_text('¡Perfecto!')).to_be_visible()
  page.locator('[data-p30=next]').tap();page.locator('[data-p30=close]').tap()
  assert page.evaluate('profile().v30[0].mask===1')
  page.evaluate("for(let i=0;i<2;i++)for(const w of P30.lessons[i].items)P30.record(profile(),w.id,1,true,1);render()")
  assert page.locator('.costa-route-progress').evaluate('e=>e.value===2')
  expect(page.locator('.costa-person')).to_have_attribute('aria-label','Personnage, étape 1')
  assert page.locator('.costa-stop[data-costa-state=locked]').count()==7
  page.evaluate("for(let i=2;i<4;i++)for(const w of P30.lessons[i].items)P30.record(profile(),w.id,1,true,1);render()")
  assert page.locator('.costa-route-progress').evaluate('e=>e.value===4')
  expect(page.locator('.costa-person')).to_have_attribute('aria-label','Personnage, étape 2')
  assert page.locator('.costa-stop[data-costa-state=locked]').count()==6
  page.locator('[data-action=switch]').tap()
  assert page.locator('.costa-route-progress').evaluate('e=>e.value===0')
  expect(page.locator('.costa-person')).to_have_attribute('aria-label','Personnage, étape 1')
  page.locator('[data-action=switch]').tap()
  assert page.locator('.costa-route-progress').evaluate('e=>e.value===4')
  assert not errors,errors
  print('PASS illustrated route, actual unlock, real answer and profile isolation',width,height)
  page.close()
 page=b.new_page(viewport={'width':390,'height':844},reduced_motion='no-preference')
 page.set_content(build(False))
 assert page.locator('.costa-person').evaluate('e=>getComputedStyle(e).animationName')=='costa-arrive'
 page.close()
 legacy=b.new_page(viewport={'width':390,'height':844});legacy.set_content(build(True))
 assert legacy.locator('.costa-person').count()==0
 assert not legacy.locator('html').evaluate("e=>e.classList.contains('pequeno35')")
 print('PASS optional motion and legacy isolation')
 b.close()
