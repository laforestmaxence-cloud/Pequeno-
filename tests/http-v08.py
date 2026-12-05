from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
base=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(base)))
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);c=b.new_context();page=c.new_page();url=f'http://127.0.0.1:{server.server_port}/'
 page.goto(url,timeout=10000);page.wait_for_function('navigator.serviceWorker.controller !== null',timeout=15000)
 page.evaluate("state.profiles[0].name='Persistido'; persist()");page.reload();assert page.evaluate('state.profiles[0].name')=='Persistido';print('PASS 1 — actual browser storage, reload and service worker')
 other=c.new_page();other.goto(url);other.wait_for_function('navigator.serviceWorker.controller !== null');page.evaluate("state.profiles[0].name='Primero'; persist()");other.wait_for_function('blocked === true');other.evaluate("state.profiles[0].name='Segundo'; persist()");page.reload();assert page.evaluate('state.profiles[0].name')=='Primero';print('PASS 2 — stale tab cannot overwrite')
 c.set_offline(True);page.reload();assert page.evaluate('ALL_WORDS.length')==700;assert page.evaluate('state.profiles[0].name')=='Primero';print('PASS 3 — offline reload and saved progression');b.close()
server.shutdown()
