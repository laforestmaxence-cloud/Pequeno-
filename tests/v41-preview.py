from playwright.sync_api import sync_playwright,expect
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(320,568),(390,844)]:
  page=b.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(build(False))
  assert page.locator('.p30nav button').count()==4
  assert page.locator('.p30step[data-p30^="lesson:"]').count()==48
  page.evaluate('profile().v40=16;render()')
  assert page.locator('.p30step[data-p30="lesson:17"]').is_disabled()
  page.locator('.p30step[data-p30="lesson:16"]').tap();page.locator('[data-p30=begin]').tap()
  qs=page.evaluate('P30.planQuestions(profile(),P30.lessons[16].items.map(w=>w.id)).map((q,i)=>{q.adaptive=P40.mixedActivity(q,i);return {w:q.w,mode:q.mode,kind:P30.activity(q)}})')
  for i,q in enumerate(qs):
   if q['kind']=='listen':page.locator('[data-p30=reveal]').tap()
   if q['kind']=='write':
    page.locator('#p30written').fill(q['w']['es']);page.locator('[data-p30=writecheck]').tap()
   elif q['kind']=='order':
    for k in range(len(q['w']['es'].split(' '))):page.locator(f'[data-p30="tile:{k}"]').tap()
    page.locator('[data-p30=ordercheck]').tap()
   else:page.get_by_role('button',name=q['w']['fr'] if q['mode']==1 else q['w']['es'],exact=True).tap()
   expect(page.get_by_role('status').last).to_have_text('¡Perfecto!')
   page.locator('[data-p30=next]').tap()
   if i in (4,14):
    before=page.evaluate('JSON.stringify(state.profiles)')
    if i==4:
     expect(page.get_by_role('heading',name='Associe les expressions')).to_be_visible()
     page.locator('[data-p30="bonusleft:485"]').tap();page.locator('[data-p30="bonusright:486"]').tap();expect(page.get_by_role('status')).to_contain_text('Essaie encore')
     for k in [485,486,487]:page.locator(f'[data-p30="bonusleft:{k}"]').tap();page.locator(f'[data-p30="bonusright:{k}"]').tap()
     if width==390:page.screenshot(path='/mnt/data/Pequeno-V41-association.png')
    else:
     expect(page.get_by_role('heading',name='Conjugue le verbe')).to_be_visible()
     page.get_by_role('button',name='consigues',exact=True).tap();expect(page.get_by_role('status')).to_contain_text('Essaie encore')
     page.get_by_role('button',name='consigo',exact=True).tap();expect(page.get_by_role('status')).to_contain_text('¡Perfecto!')
     if width==390:page.screenshot(path='/mnt/data/Pequeno-V41-conjugaison.png')
    assert page.evaluate('JSON.stringify(state.profiles)')==before
    page.locator('[data-p30=bonusclose]').tap()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,i)
  expect(page.get_by_role('heading',name='¡Muy bien!',exact=True)).to_be_visible()
  page.locator('[data-p30=close]').tap();assert page.evaluate('P30.next(profile())===17&&Engine.validate(state)')
  page.locator('[data-action=switch]').tap();assert page.evaluate('profile().v30===undefined&&profile().v40===undefined')
  page.locator('[data-page=couple]').tap();page.locator('[data-j353="start:train"]').tap()
  assert page.locator('.v41-duo-person').count()==2
  before=page.evaluate('JSON.stringify(state)')
  first=page.evaluate('state.active');mask=7 if width==390 else 0
  for i in range(20):
   model=page.evaluate('([i,first,mask])=>Juntos353.turn({id:"train",i,first,routes:{0:mask&1,4:(mask>>1)&1,9:(mask>>2)&1}})',[i,first,mask])
   expect(page.locator('.j353bubble p').first).to_have_text(model['es'])
   if i==4:
    wrong=next(k for k,o in enumerate(model['options']) if not o['ok']);page.locator(f'[data-j353="answer:{i}:{wrong}"]').tap();expect(page.locator('.j353error')).to_be_visible()
   route={0:mask&1,4:(mask>>1)&1,9:(mask>>2)&1}.get(i,0)
   right=next(k for k,o in enumerate(model['options']) if o['ok'] and o['branch']==route)
   page.locator(f'[data-j353="answer:{i}:{right}"]').tap();page.locator(f'[data-j353="next:{i}"]').tap()
  expect(page.get_by_role('heading',name='¡Enhorabuena!')).to_be_visible();assert page.locator('.j353history p').count()==20;assert page.evaluate('JSON.stringify(state)')==before
  page.locator('[data-j353=close]').tap()
  for scenario in ['market43','museum43']:
   page.locator(f'[data-j353="start:{scenario}"]').tap()
   routes={0:1,7:1} if scenario=='market43' else {0:1,4:1}
   if width==320:routes={k:0 for k in routes}
   first=page.evaluate('state.active')
   for i in range(20):
    model=page.evaluate('([id,i,first,routes])=>Juntos353.turn({id,i,first,routes})',[scenario,i,first,routes])
    expect(page.locator('.j353bubble p').first).to_have_text(model['es'])
    assert page.locator('.avatar43-face').count()==2
    active=page.locator('.j353roles [aria-current=true]')
    expect(active).to_have_attribute('data-avatar-mood','ready')
    if i==0:
     wrong=next(k for k,o in enumerate(model['options']) if not o['ok'])
     page.locator(f'[data-j353="answer:{i}:{wrong}"]').tap()
     expect(active).to_have_attribute('data-avatar-mood','retry')
     assert page.locator('[data-j353^="next:"]').count()==0
    right=next(k for k,o in enumerate(model['options']) if o['ok'] and o['branch']==routes.get(i,0))
    page.locator(f'[data-j353="answer:{i}:{right}"]').tap()
    expect(active).to_have_attribute('data-avatar-mood','success')
    assert active.locator('svg').evaluate('(e)=>getComputedStyle(e).animationName')=='none'
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(scenario,width,i)
    page.locator(f'[data-j353="next:{i}"]').tap()
   expect(page.get_by_role('heading',name='¡Enhorabuena!')).to_be_visible()
   assert page.locator('.j353history p').count()==20
   assert page.evaluate('JSON.stringify(state)')==before
   page.locator('[data-j353=close]').tap()
  assert not errors,errors;print('PASS new lesson 30 expressions, in-lesson association and cloze, four tabs, 20 alternating train turns, profiles',width,height)
  page.close()
 b.close()
