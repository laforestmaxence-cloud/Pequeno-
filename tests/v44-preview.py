from playwright.sync_api import sync_playwright,expect
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(375,812),(320,568)]:
  page=b.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(build(False))
  assert page.locator('.p30nav button').count()==4
  assert page.locator('.p30step[data-p30^="lesson:"]').count()==28
  page.evaluate('profile().v40=24;render()')
  assert page.locator('.p30step[data-p30="lesson:25"]').is_disabled()
  page.locator('.p30step[data-p30="lesson:24"]').tap();page.locator('[data-p30=begin]').tap()
  qs=page.evaluate('P30.planQuestions(profile(),P30.lessons[24].items.map(w=>w.id)).map((q,i)=>{q.adaptive=P40.mixedActivity(q,i);return {w:q.w,mode:q.mode,kind:P30.activity(q)}})')
  assert len(qs)==30 and len(set(q['w']['id'] for q in qs))==30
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
   if i==4:
    expect(page.get_by_role('heading',name='Associe les expressions')).to_be_visible()
    for k in [725,726,727]:page.locator(f'[data-p30="bonusleft:{k}"]').tap();page.locator(f'[data-p30="bonusright:{k}"]').tap()
    page.locator('[data-p30=bonusclose]').tap()
   if i==14:
    expect(page.get_by_role('heading',name='Conjugue le verbe')).to_be_visible()
    page.get_by_role('button',name='descargaré',exact=True).tap()
    page.locator('[data-p30=bonusclose]').tap()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,i)
  expect(page.get_by_role('heading',name='¡Muy bien!',exact=True)).to_be_visible()
  page.locator('[data-p30=close]').tap();assert page.evaluate('P30.next(profile())===25&&Engine.validate(state)')
  page.locator('[data-action=switch]').tap();assert page.evaluate('profile().v30===undefined&&profile().v40===undefined')
  page.locator('.v40tools summary').tap()
  page.locator('[data-p30="x32:dict"]').tap()
  report=page.evaluate('P32.lexicalReport(ALL_WORDS,P30.items,P31.packs.flatMap(p=>p.items))')
  assert len(report['added'])>80
  target=report['added'][0]
  page.locator('#p32search').fill(target['es'])
  expect(page.locator('#p32results .p30phrase b').filter(has_text=target['es']).first).to_be_visible()
  page.locator('[data-p30="x32:close"]').tap()
  page.locator('[data-page=couple]').tap();before=page.evaluate('JSON.stringify(state)')
  for scenario in ['hotel44','phone44']:
   page.locator(f'[data-j353="start:{scenario}"]').tap()
   routes={0:1,3:1} if scenario=='hotel44' else {0:1,4:1}
   if width==320:routes={k:0 for k in routes}
   first=page.evaluate('state.active')
   for i in range(20):
    model=page.evaluate('([id,i,first,routes])=>Juntos353.turn({id,i,first,routes})',[scenario,i,first,routes])
    expect(page.locator('.j353bubble p').first).to_have_text(model['es'])
    if i==0:
     wrong=next(k for k,o in enumerate(model['options']) if not o['ok'])
     page.locator(f'[data-j353="answer:{i}:{wrong}"]').tap()
     expect(page.locator('.j353error')).to_be_visible()
     assert page.locator('[data-j353^="next:"]').count()==0
    right=next(k for k,o in enumerate(model['options']) if o['ok'] and o['branch']==routes.get(i,0))
    page.locator(f'[data-j353="answer:{i}:{right}"]').tap()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(scenario,width,i)
    page.locator(f'[data-j353="next:{i}"]').tap()
   expect(page.get_by_role('heading',name='¡Enhorabuena!')).to_be_visible()
   assert page.locator('.j353history p').count()==20
   assert page.evaluate('JSON.stringify(state)')==before
   page.locator('[data-j353=close]').tap()
  assert not errors,errors
  print('PASS V44 integrated new lesson, dictionary, 40 dialogue turns and two profiles',width,height)
  page.close()
 b.close()
