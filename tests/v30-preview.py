from playwright.sync_api import sync_playwright,expect
from build_preview import build
# Chromium DOM/touch on an in-memory page. HTTP navigation is blocked in this environment.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=1);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(build(False));expect(page.get_by_text('¡Hola, pequeño!')).to_be_visible();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert page.locator('canvas').count()==0;assert page.evaluate("typeof Scene20==='undefined'");page.screenshot(path='/mnt/data/Pequeno-V3.0-accueil.png');print('PASS accueil 2D et navigation mobile')
 assert page.locator('.p30step[data-p30="lesson:1"]').is_disabled();page.locator('[data-p30="lesson:0"]').first.tap();expect(page.get_by_text('Mis palabras')).to_be_visible();expect(page.get_by_text('Mamá',exact=True)).to_be_visible();expect(page.get_by_text('Le petit point de grammaire :',exact=False)).to_be_visible();expect(page.get_by_text('Abuelo',exact=True)).to_be_visible();page.locator('[data-p30=begin]').tap();page.screenshot(path='/mnt/data/Pequeno-V3.0-lecon.png');print('PASS découverte progressive et verrouillage')
 ids=page.evaluate('P30.lessons[0].items.map(w=>w.id)');assert len(ids)==30
 for i,id in enumerate(ids):
  mode=1 if i%2==0 else 2;prompt=page.evaluate(f'P30.items[{id}].'+('es' if mode==1 else 'fr'));w=page.evaluate(f'P30.items[{id}].'+('fr' if mode==1 else 'es'))
  kind=page.evaluate('([id,mode,i])=>{const q={w:P30.items[id],mode};q.adaptive=P40.mixedActivity(q,i);return P30.activity(q)}',[id,mode,i])
  if kind=='listen':
   expect(page.get_by_role('heading',name='Écoute l’expression')).to_be_visible();page.locator('[data-p30=reveal]').tap()
  expect(page.get_by_role('heading',name=prompt,exact=True)).to_be_visible();assert page.locator('[data-p30="say:'+str(id)+'"]').count()==(1 if mode==1 else 0)
  if kind=='write':
   page.locator('#p30written').fill(w);page.locator('[data-p30=writecheck]').tap()
  elif kind=='order':
   if id>=320:expect(page.get_by_text('Situation ·',exact=False)).to_be_visible()
   expect(page.locator('[data-p30=ordercheck]')).to_be_disabled();page.locator('[data-p30="tile:0"]').tap();expect(page.locator('[data-p30="tile:0"]')).to_be_disabled();page.locator('[data-p30=undo]').tap()
   for tile in range(page.evaluate(f'P30.orderTokens(P30.items[{id}]).length')):page.locator(f'[data-p30="tile:{tile}"]').tap()
   page.locator('[data-p30=ordercheck]').tap()
  else:
   if id>=320:expect(page.get_by_text('Situation ·',exact=False)).to_be_visible()
   page.get_by_role('button',name=w,exact=True).tap()
  expect(page.get_by_text('¡Perfecto!')).to_be_visible();assert page.evaluate('P30.next(profile())')==(0 if i<23 else 1);page.locator('[data-p30=next]').tap()
 page.locator('[data-p30=close]').tap();assert not page.locator('.p30step[data-p30="lesson:1"]').is_disabled();assert page.evaluate('Object.values(profile().v30).map(v=>v.mask).join()')=='1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2';assert not page.evaluate('P30.consolidated(profile(),0)');page.locator('[data-page=review30]').tap();page.evaluate('Object.values(profile().v30).forEach(v=>v.due=0);render()');qs=page.evaluate('P30.planQuestions(profile(),P30.due(profile()).map(w=>w.id),true).map(q=>({prompt:q.mode===1?q.w.es:q.w.fr,answer:q.mode===1?q.w.fr:q.w.es}))');assert len(qs)==30;page.locator('[data-p30=review]').tap()
 for q in qs:
  if page.locator('[data-p30=reveal]').count():page.locator('[data-p30=reveal]').tap()
  expect(page.get_by_role('heading',name=q['prompt'],exact=True)).to_be_visible()
  if page.locator('#p30written').count():page.locator('[data-p30=writefallback]').tap()
  if page.locator('[data-p30=orderfallback]').count():page.locator('[data-p30=orderfallback]').tap()
  page.get_by_role('button',name=q['answer'],exact=True).tap();page.locator('[data-p30=next]').tap()
 page.locator('[data-p30=close]').tap();assert page.evaluate('P30.consolidated(profile(),0)');page.locator('[data-page=home30]').tap();print('PASS trente expressions distinctes, situations et reconstruction, alternance, déblocage puis consolidation différée')
 page.locator('[data-p30="branchopen:0"]').tap();expect(page.get_by_role('heading',name='¡Hola!')).to_be_visible();page.locator('[data-p30="branchanswer:416"]').tap();expect(page.get_by_role('heading',name='¡Qué alegría verte!')).to_be_visible();page.locator('[data-p30="branchanswer:419"]').tap();expect(page.get_by_role('status')).to_contain_text('Essaie');page.locator('[data-p30="branchanswer:418"]').tap();expect(page.get_by_text('Conversation terminée.',exact=False)).to_be_visible();expect(page.get_by_role('heading',name='Ton dialogue')).to_be_visible();expect(page.get_by_text('Hola, abuelo',exact=True)).to_be_visible();expect(page.get_by_text('¿Cómo estás, abuelo?',exact=True)).to_be_visible();page.get_by_role('button',name='Terminer').tap();page.locator('[data-p30="branchopen:0"]').tap();page.locator('[data-p30="branchanswer:417"]').tap();expect(page.get_by_role('heading',name='Tengo tiempo libre.')).to_be_visible();page.locator('[data-p30="branchanswer:419"]').tap();expect(page.get_by_text('Conversation terminée.',exact=False)).to_be_visible();page.get_by_role('button',name='Terminer').tap();print('PASS deux chemins du dialogue et erreur sans changement des acquis')
 page.locator('[data-action=switch]').tap();assert page.locator('.p30step[data-p30="lesson:1"]').is_disabled();page.locator('[data-action=switch]').tap();assert not page.locator('.p30step[data-p30="lesson:1"]').is_disabled();print('PASS deux profils indépendants en mémoire')
 page.locator('[data-page=places30]').tap();page.locator('[data-p30="place:0"]').tap();page.locator('[data-spot="0"]').tap();expect(page.locator('.p30selected')).to_contain_text('Mamá');page.screenshot(path='/mnt/data/Pequeno-V3.0-chambre.png');assert page.locator('canvas').count()==0;print('PASS chambre 2D tactile')
 page.locator('[data-p30=chat]').tap();page.locator('[data-p30="chatanswer:0"]').tap();expect(page.get_by_text('¡Muy bien!',exact=False)).to_be_visible();page.locator('[data-p30=chatnext]').tap();page.locator('[data-p30="chatanswer:2"]').tap();page.locator('[data-p30=chatnext]').tap();expect(page.get_by_text('Conversation terminée.',exact=False)).to_be_visible();print('PASS dialogue bébé avec maman')
 page.locator('[data-page=couple]').tap();expect(page.get_by_text('¡Nuestra casa!')).to_be_visible();page.locator('[data-page=profiles]').tap();expect(page.get_by_text('Nos profils')).to_be_visible();assert page.locator('#importfile').count()==1;print('PASS Juntos et interface export/import historiques')
 assert not errors,errors
 page=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(build(False));page.evaluate("P30.record(profile(),193,1,true,1)")
 page.locator('[data-page=review30]').tap();expect(page.get_by_text('0/30 expressions accessibles consolidées dans les deux sens.',exact=True)).to_be_visible();page.locator('[data-p30=review]').tap();expect(page.get_by_role('heading',name='Tante',exact=True)).to_be_visible();page.locator('#p30written').fill('Tia');page.locator('[data-p30=writecheck]').tap();expect(page.get_by_text('Vérifie les accents écrits : ils peuvent changer le sens.',exact=True)).to_be_visible();assert page.evaluate('profile().v30[193].mask===1&&profile().v30[193].streak===0');page.locator('[data-p30=next]').tap();page.locator('[data-p30=close]').tap();page.locator('[data-action=switch]').tap();assert page.evaluate('profile().v30===undefined');assert not errors,errors;print('PASS diagnostic accent, consolidation et isolation des profils');b.close()
