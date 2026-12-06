from playwright.sync_api import sync_playwright,expect
from build_preview import build
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':390,'height':844});errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r.url));page.set_content(build())
 assert page.evaluate('ALL_WORDS.length')==700;expect(page.get_by_text('0/700',exact=True)).to_be_visible();print('PASS 1 — catalogue et compteur 500')
 page.locator('nav [data-page=talk]').click();assert page.locator('[data-v04talk]').count()==60
 for i in range(16,31):
  for route in [0,1]:
   page.locator(f'[data-v04talk="{i}"]').click();r=page.evaluate(f'workshop.item.routes[{route}]');page.get_by_role('button',name=r['es'],exact=True).click();page.get_by_role('button',name=r['reply'],exact=True).click();assert page.evaluate('workshop.done');assert page.evaluate(f"profile().practice['talk-{i}'].streak")==1;page.locator('[data-v04next]').click()
 print('PASS 2 — 30 nouveaux parcours de dialogue')
 def couple():
  page.locator('nav [data-page=world]').click();page.locator('.juntos-intro [data-page=couple]').click()
 def switch():
  page.locator('[data-action=switch]').click();page.locator('.juntos-intro [data-page=couple]').click()
 couple();page.locator('[data-home-kind=house][data-home-value=sea]').click();assert page.locator('[data-home-accept]').is_disabled();assert page.evaluate('state.juntos.home.house')=='cream';switch();page.locator('[data-home-accept]').click();assert page.evaluate('state.juntos.home.house')=='sea';assert '#b9dbe8' in page.locator('.juntos-scene').inner_html();print('PASS 3 — consentement local exact et rendu SVG')
 page.locator('[data-home-kind=garden][data-home-value=orange]').click();switch();page.locator('[data-home-reject]').click();assert page.evaluate('state.juntos.home.garden')=='plain';assert page.evaluate('state.juntos.pending') is None;print('PASS 4 — refus sans changement')
 page.locator('[data-duo=breakfast]').click();expect(page.get_by_text('Rôle guidé',exact=False)).to_be_visible();page.locator('[data-duo-finish]').click();assert page.evaluate('Engine.duoCount(state)')==0;switch();assert page.evaluate('duoRound===null');page.evaluate('profile().placement=8');page.locator('[data-duo=breakfast]').click();expect(page.get_by_text('Rôle autonome',exact=False)).to_be_visible();page.locator('[data-duo-hint]').click();expect(page.get_by_text('Veux-tu autre chose ?',exact=True)).to_be_visible();page.locator('[data-duo-finish]').click();assert page.evaluate('Engine.duoCount(state)')==1;page.locator('[data-duo-finish]').click();assert page.evaluate('Engine.duoCount(state)')==1;print('PASS 5 — rôles de niveaux différents, rappel et double validation sans doublon')
 for id in ['market-game','word-game']:
  for _ in range(2):
   page.locator(f'[data-duo={id}]').click();assert page.locator('[data-duo-finish]').is_disabled();bad=page.evaluate('duoRound.choices.findIndex(x=>x!==duoRound.correct)');good=1-bad;page.locator(f'[data-duo-answer="{bad}"]').click();assert page.locator('[data-duo-finish]').is_disabled();page.locator(f'[data-duo-answer="{good}"]').click();page.locator('[data-duo-finish]').click();switch()
 assert page.evaluate('Engine.duoCount(state)')==3;print('PASS 6 — deux jeux, quatre rôles, erreurs sans pénalité')
 for id in ['cafe-real','walk-real','info-real','outing','camping']:
  for _ in range(2):
   page.locator(f'[data-duo={id}]').click();page.locator('[data-duo-finish]').click();switch()
 assert page.evaluate('Engine.duoCount(state)')==8;assert page.evaluate('state.profiles.every(p=>p.xp===0)');assert page.evaluate('Engine.validate(state)');print('PASS 7 — huit missions, aucun XP ni pénalité')
 for width in [320,390,740]:
  page.set_viewport_size({'width':width,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
 assert not errors,errors;assert not requests,requests;print('PASS 8 — mobile, zéro erreur JS et zéro requête réseau');b.close()
