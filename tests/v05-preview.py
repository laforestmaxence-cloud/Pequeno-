from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844});errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r.url));page.set_content(build())
 assert page.evaluate('ALL_WORDS.length')==700;expect(page.get_by_text('0/700',exact=True)).to_be_visible();page.locator('[data-zone="1"]').click();expect(page.get_by_text('La chambre · 140 mots')).to_be_visible();assert page.locator('[data-word]').count()==140;print('PASS 1 — catalogue, compteurs, 100 mots par lieu')
 page.locator('nav [data-page=world]').click();page.locator('[data-page=life]').click();expect(page.get_by_role('heading',name='¡Bienvenido!')).to_be_visible();assert page.locator('.life-scene').count()==1;assert page.locator('.life-avatar').count()==1;assert page.locator('[data-life-object]').count()==8;assert page.locator('[data-life-id=explorer]').is_disabled();print('PASS 2 — maison et personnages SVG, 8 interactions, verrouillage')
 for id in ['dog1','dog2','lamp','bed','plant','bowl','leash','ball']:
  page.locator(f'[data-life-object={id}]').click();q=page.evaluate(f'LIFE_QUESTIONS.{id}');page.locator('[data-life-answer]').filter(has_text=q[3][1]).click();assert page.evaluate('!lifeQuiz.done');page.get_by_role('button',name=q[2],exact=True).click();assert page.evaluate('lifeQuiz.done');assert page.locator('[data-life-say]').count()==1
 assert page.evaluate('profile().life.learned.length')==8;assert page.evaluate('profile().xp')==0;expect(page.get_by_text('¡Muy bien! Mission du jour accomplie.')).to_be_visible();print('PASS 3 — huit interactions complètes, erreurs sans pénalité, mission réussie')
 page.locator('[data-life-object=dog1]').click();page.get_by_role('button',name='el perro salchicha',exact=True).click();assert page.evaluate('Engine.dailyCount(profile())')==8;print('PASS 4 — répétition sans double récompense')
 page.evaluate("for(let i=1;i<=60;i++){Engine.record(state,i,'recognize',true);Engine.record(state,i,'write',true)};render()")
 for kind,id in [('outfit','explorer'),('room','sea'),('garden','orange'),('village','flags')]:
  page.locator(f'[data-life-kind={kind}][data-life-id={id}]').click();assert page.evaluate(f'profile().life.{kind}')==id;assert page.locator(f'[data-life-kind={kind}][data-life-id={id}]').get_attribute('aria-pressed')=='true'
 assert page.locator('.life-flags').count()==1;assert '#b9dbe8' in page.locator('.life-scene').inner_html();print('PASS 5 — quatre décorations répercutées visuellement')
 page.locator('[data-life-object=bed]').click();page.locator('[data-action=switch]').click();page.locator('[data-page=life]').click();assert page.evaluate('lifeQuiz===null');assert page.evaluate('profile().life') is None;assert page.locator('[data-life-id=explorer]').is_disabled();page.locator('[data-life-object=dog2]').click();page.get_by_role('button',name='la pata',exact=True).click();page.locator('[data-action=switch]').click();page.locator('[data-page=life]').click();assert page.evaluate('profile().life.room')=='sea';assert page.evaluate('profile().life.learned.length')==8;print('PASS 6 — isolation des maisons, exercices et retours de profil')
 page.evaluate("for(let i=61;i<=350;i++){Engine.record(state,i,'recognize',true);Engine.record(state,i,'write',true)};render()")
 expect(page.get_by_role('heading',name='Adolescente')).to_be_visible();assert page.evaluate('Engine.validate(state)');print('PASS 7 — croissance du personnage au seuil de 350 mots')
 for width in [320,390,740]:
  page.set_viewport_size({'width':width,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
 assert not errors,errors;assert not requests,requests;print('PASS 8 — 320/390/740 px, zéro erreur JavaScript, zéro requête réseau');b.close()
