from playwright.sync_api import sync_playwright,expect
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(414,896),(320,568)]:
  page=b.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,device_scale_factor=1,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(build(False))
  assert page.locator('.p30nav button').count()==4
  assert page.locator('.p30step[data-p30^="lesson:"]').count()==60
  page.evaluate('profile().v40=56;render()')
  assert page.locator('.p30step[data-p30="lesson:57"]').is_disabled()
  page.locator('.p30step[data-p30="lesson:56"]').tap();page.locator('[data-p30=begin]').tap()
  qs=page.evaluate('P30.planQuestions(profile(),P30.lessons[56].items.map(w=>w.id)).map((q,i)=>{q.adaptive=P40.mixedActivity(q,i);return {w:q.w,mode:q.mode,kind:P30.activity(q)}})')
  assert len(qs)==30 and len(set(q['w']['id'] for q in qs))==30
  for i,q in enumerate(qs):
   if q['kind']=='listen':
    expect(page.locator('.v40coach')).to_have_attribute('data-avatar-mood','listen')
    page.locator('[data-p30=reveal]').tap()
   if q['kind']=='write':
    expect(page.locator('.v40coach')).to_have_attribute('data-avatar-mood','think')
    page.locator('#p30written').fill(q['w']['es']);page.locator('[data-p30=writecheck]').tap()
   elif q['kind']=='order':
    expect(page.locator('.v40coach')).to_have_attribute('data-avatar-mood','think')
    for k in range(len(q['w']['es'].split(' '))):page.locator(f'[data-p30="tile:{k}"]').tap()
    page.locator('[data-p30=ordercheck]').tap()
   else:page.get_by_role('button',name=q['w']['fr'] if q['mode']==1 else q['w']['es'],exact=True).tap()
   expect(page.get_by_role('status').last).to_have_text('¡Perfecto!')
   page.locator('[data-p30=next]').tap()
   if i==4:
    expect(page.get_by_role('heading',name='Associe les expressions')).to_be_visible()
    for k in [1685,1686,1687]:page.locator(f'[data-p30="bonusleft:{k}"]').tap();page.locator(f'[data-p30="bonusright:{k}"]').tap()
    page.locator('[data-p30=bonusclose]').tap()
   if i==14:
    expect(page.get_by_role('heading',name='Conjugue le verbe')).to_be_visible()
    page.get_by_role('button',name='usando',exact=True).tap()
    page.locator('[data-p30=bonusclose]').tap()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,i)
  expect(page.get_by_role('heading',name='¡Muy bien!',exact=True)).to_be_visible()
  page.locator('[data-p30=close]').tap();assert page.evaluate('P30.next(profile())===57&&Engine.validate(state)')
  page.evaluate('Object.values(profile().v30).forEach(v=>v.due=0)')
  planned=page.evaluate('P30.planQuestions(profile(),P30.lessons[56].items.map(w=>w.id),true).map(q=>q.w.id)')
  assert set(planned[-5:])==set(range(1705,1710)),planned
  page.evaluate('Object.assign(profile().v30[1680],{mask:3,streak:3});Object.assign(profile().v30[1681],{mask:3,streak:0})')
  assert page.evaluate('P30.planQuestions(profile(),[1680,1681],true).every(q=>q.w.id===1680?q.adaptive===(q.mode===1?"listen":"write"):q.adaptive==="choice")')
  page.evaluate('Object.assign(profile().v30[1682],{mask:1,streak:2})')
  assert page.evaluate('P30.planQuestions(profile(),[1682],true)[0].adaptive==="order"')
  page.evaluate('Object.assign(profile().v30[1683],{mask:2,streak:2})')
  assert page.evaluate('P30.planQuestions(profile(),[1683],true)[0].adaptive==="listen"')
  assert page.evaluate('(()=>{const p={v40:56,v30:{1680:{mask:1,streak:2,due:1},1681:{mask:1,streak:0,due:4},1682:{mask:1,streak:0,due:2}}};return P30.due(p,10).map(w=>w.id).join()=== "1682,1681,1680"&&P30.planQuestions(p,[1680,1681,1682],true).map(q=>q.w.id).join()==="1682,1681,1680"})()')
  page.locator('[data-action=switch]').tap();assert page.evaluate('profile().v30===undefined&&profile().v40===undefined')
  parity=page.evaluate('(()=>{const h=ALL_WORDS,c=P30.items,p=P31.packs.flatMap(x=>x.items),start=performance.now(),reports=[P32.lexicalReport(h,c,p),...[45,46,47,48,49,50,51].map(i=>P32["lexicalReport"+i](h,c,p))],base=P32.dictionary(P32.catalogRows(h,c,p),...reports.map((r,i)=>i?r.accepted:r.added));reports.push(Lexicon52.audit(base,Lexicon44.key));const rows=P32.dictionary(base,reports[8].accepted),oldMs=performance.now()-start,t=performance.now(),fast=P32.dictionaryPipeline52(h,c,p),newMs=performance.now()-t;return {identical:JSON.stringify({rows,reports})===JSON.stringify(fast),oldMs,newMs,entries:rows.length}})()')
  assert parity['identical'],parity
  print('V52_CHROMIUM_PERF',width,height,parity)
  page.locator('.v40tools summary').tap()
  page.locator('[data-p30="x32:dict"]').tap()
  report=page.evaluate('P32.lexicalReport52(ALL_WORDS,P30.items,P31.packs.flatMap(p=>p.items))')
  assert len(report['accepted'])>200
  target=report['accepted'][0]
  page.locator('#p32search').fill(target['es'])
  expect(page.locator('#p32results .p30phrase b').filter(has_text=target['es']).first).to_be_visible()
  page.locator('[data-p30="x32:close"]').tap()
  page.locator('[data-page=couple]').tap();before=page.evaluate('JSON.stringify(state)')
  for scenario in ['lost52','bike52']:
   page.locator(f'[data-j353="start:{scenario}"]').tap()
   routes={0:1,3:1}
   if width==320:routes={k:0 for k in routes}
   first=page.evaluate('state.active')
   for i in range(20):
    model=page.evaluate('([id,i,first,routes])=>Juntos353.turn({id,i,first,routes})',[scenario,i,first,routes])
    expect(page.locator('.j353bubble p').first).to_have_text(model['es'])
    if i==11:assert ('verde' in model['es'] if scenario=='lost52' else 'motor' in model['es'])==bool(routes[0])
    if i==15:assert ('mañana' in model['es'] if scenario=='lost52' else 'tarde' in model['es'])==bool(routes[3])
    expect(page.locator('.j353roles [aria-current=true]')).to_have_attribute('data-avatar-mood','ready')
    expect(page.locator('.j353roles [data-avatar-mood=listen]')).to_have_count(1)
    if i==0:
     wrong=next(k for k,o in enumerate(model['options']) if not o['ok'])
     page.locator(f'[data-j353="answer:{i}:{wrong}"]').tap()
     expect(page.locator('.j353error')).to_be_visible()
     expect(page.locator('.j353roles [aria-current=true]')).to_have_attribute('data-avatar-mood','retry')
     assert page.locator('[data-j353^="next:"]').count()==0
    right=next(k for k,o in enumerate(model['options']) if o['ok'] and o['branch']==routes.get(i,0))
    page.locator(f'[data-j353="answer:{i}:{right}"]').tap()
    expect(page.locator('.j353roles [aria-current=true]')).to_have_attribute('data-avatar-mood','success')
    assert page.locator('.j353roles [aria-current=true] svg').evaluate('(e)=>getComputedStyle(e).animationName')=='none'
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(scenario,width,i)
    page.locator(f'[data-j353="next:{i}"]').tap()
   expect(page.get_by_role('heading',name='¡Enhorabuena!')).to_be_visible()
   assert page.locator('.j353history p').count()==20
   assert page.evaluate('JSON.stringify(state)')==before
   page.locator('[data-j353=close]').tap()
  assert not errors,errors
  print('PASS V52 integrated new lesson, dictionary, 40 dialogue turns and two profiles',width,height)
  page.close()
 b.close()
