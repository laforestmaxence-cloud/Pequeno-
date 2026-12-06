from playwright.sync_api import sync_playwright,expect
from build_preview import build

# Complete application, actual handlers; Chromium mobile emulation, not an iPhone.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height,scenario,branch in [(320,568,'cafe',0),(390,844,'cafe',1),(844,390,'camping',1),(390,844,'camping',0)]:
  page=b.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(build(False))
  page.locator('[data-page=couple]').tap()
  before=page.evaluate('JSON.stringify(state)')
  names=page.evaluate('state.profiles.map(p=>p.name)')
  first=page.evaluate('state.active')
  page.locator('[data-j353="start:'+scenario+'"]').tap()
  expect(page.get_by_role('heading',name='À '+names[first]+' de répondre')).to_be_visible()
  assert page.locator('[data-j353^="answer:"]').count()==5
  page.locator('[data-j353="hint:0"]').tap()
  assert page.locator('.j353bubble p').count()==2
  for i in range(18):
   model=page.evaluate('([id,i,first,branch])=>Juntos353.turn({id,i,first,branch})',[scenario,i,first,branch])
   expect(page.get_by_role('heading',name='À '+names[(first+i)%2]+' de répondre')).to_be_visible()
   expect(page.locator('.j353bubble p').first).to_have_text(model['es'])
   assert page.locator('[data-j353^="answer:"]').count()==(5 if i==0 else 4)
   if i==0:
    wrong=next(j for j,o in enumerate(model['options']) if not o['ok'])
    page.locator(f'[data-j353="answer:{i}:{wrong}"]').tap()
    expect(page.locator('.j353error')).to_contain_text('Essaie encore')
    assert page.locator('[data-j353^="next:"]').count()==0
    assert page.evaluate('JSON.stringify(state)')==before
    if width==390 and scenario=='cafe':page.screenshot(path='/mnt/data/Pequeno-V353-correction.png',full_page=True)
   right=next(j for j,o in enumerate(model['options']) if o['ok'] and (i!=0 or o['branch']==branch))
   page.locator(f'[data-j353="answer:{i}:{right}"]').tap()
   expect(page.locator('.j353ok')).to_contain_text('¡Muy bien!')
   assert page.locator('[data-j353^="answer:"]:not(:disabled)').count()==0
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,i)
   page.locator(f'[data-j353="next:{i}"]').tap()
   if width==390 and scenario=='cafe' and i==0:page.screenshot(path='/mnt/data/Pequeno-V353-dialogue.png',full_page=True)
  expect(page.get_by_role('heading',name='¡Enhorabuena!')).to_be_visible()
  assert page.locator('.j353history p').count()==18
  assert page.evaluate('JSON.stringify(state)')==before
  page.locator('[data-j353=replay]').tap()
  expect(page.get_by_role('heading',name='À '+names[1-first]+' de répondre')).to_be_visible()
  page.locator('[data-page=home30]').tap();page.locator('[data-page=couple]').tap()
  assert page.locator('#junto353').count()==0
  assert page.locator('[data-duo=breakfast]').count()==1
  assert page.evaluate('JSON.stringify(state)')==before
  assert not errors,errors
  print('PASS 18 alternating turns, branch, correction, role replay, unchanged state and old Juntos',width,height,scenario,branch)
  page.close()
 legacy=b.new_page(viewport={'width':390,'height':844});legacy.set_content(build(True));assert legacy.locator('[data-j353]').count()==0
 print('PASS legacy isolation')
 b.close()
