from playwright.sync_api import sync_playwright,expect
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height,x,y in [(320,568,0,0),(390,844,0,1),(390,844,1,0),(844,390,1,1)]:
  page=b.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(build(False));page.locator('[data-page=couple]').tap()
  before=page.evaluate('JSON.stringify(state)');names=page.evaluate('state.profiles.map(p=>p.name)');first=page.evaluate('state.active')
  page.locator('[data-j353="start:restaurant"]').tap()
  for i in range(18):
   model=page.evaluate('([i,first,x,y])=>Juntos353.turn({id:"restaurant",i,first,branch:x,routes:{0:x,10:y}})',[i,first,x,y])
   expect(page.get_by_role('heading',name='À '+names[(first+i)%2]+' de répondre')).to_be_visible()
   expect(page.locator('.j354goal')).to_contain_text(model['goal'])
   expect(page.locator('.j353bubble p').first).to_have_text(model['es'])
   assert page.locator('[data-j353^="answer:"]').count()==(5 if i in (0,10) else 4)
   if i in (0,10):
    wrong=next(j for j,o in enumerate(model['options']) if not o['ok']);page.locator(f'[data-j353="answer:{i}:{wrong}"]').tap()
    expect(page.locator('.j353error')).to_contain_text(model['why']);assert page.locator('[data-j353^="next:"]').count()==0
   right=next(j for j,o in enumerate(model['options']) if o['ok'] and o['branch']==(x if i==0 else y if i==10 else 0))
   page.locator(f'[data-j353="answer:{i}:{right}"]').tap();expect(page.locator('.j353ok')).to_contain_text('¡Muy bien!')
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
   if width==390 and i==10:page.screenshot(path='/mnt/data/Pequeno-V354-restaurant.png',full_page=True)
   page.locator(f'[data-j353="next:{i}"]').tap()
  expect(page.get_by_role('heading',name='¡Enhorabuena!')).to_be_visible();assert page.locator('.j353history p').count()==18
  assert page.evaluate('JSON.stringify(state)')==before
  page.locator('[data-j353=replay]').tap();expect(page.get_by_role('heading',name='À '+names[1-first]+' de répondre')).to_be_visible()
  page.locator('[data-page=home30]').tap();page.locator('[data-page=couple]').tap();assert page.locator('#junto353').count()==0
  assert not errors,errors;print('PASS restaurant 18 tours, two independent decisions, contextual errors and unchanged profiles',width,height,x,y)
  page.close()
 b.close()
