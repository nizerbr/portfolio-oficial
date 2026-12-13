import re,json,os
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
out=root/'docs'/'previews';out.mkdir(exist_ok=True)
checks=[];errors=[]
def check(n,c,detail=''):
 checks.append({'name':n,'passed':bool(c),'detail':str(detail)})
 if not c: print('FAIL',n,detail)

def boot(pg,name='index.html',slug=None):
 pg.set_default_timeout(7000)
 html=(root/name).read_text()
 html=re.sub(r'<script[^>]+src=[^>]+></script>','',html)
 html=re.sub(r'<link[^>]+rel="stylesheet"[^>]*>','',html)
 pg.set_content(html,wait_until='domcontentloaded')
 # Patch History for about:blank sandbox, making location hashes work as on a hosted URL.
 pg.evaluate("window.history.pushState = (_a,_b,url) => { const h = String(url).match(/#([^#]*)$/); if(h) location.hash='#'+h[1]; }; ")
 files=['assets/css/portal.css'] if name=='index.html' else ['assets/css/estilo.css','assets/css/fusion.css','assets/css/portal.css','assets/css/portal-detail.css']
 for f in files: pg.add_style_tag(content=(root/f).read_text())
 pg.add_script_tag(content=(root/'data/conteudo.js').read_text())
 if name=='index.html':pg.add_script_tag(content=(root/'assets/js/portal.js').read_text())
 else:
  pg.add_script_tag(content=(root/'assets/js/site.js').read_text())
  js=(root/'assets/js/projeto.js').read_text()
  js=js.replace("new URLSearchParams(window.location.search).get('slug')",json.dumps(slug))
  pg.add_script_tag(content=js)
 pg.wait_for_timeout(100)

# static link/assets inspection
for fname in ['index.html','projeto.html']:
 soup=BeautifulSoup((root/fname).read_text(),'html.parser')
 ids={x.get('id') for x in soup.select('[id]')}
 for a in soup.select('a[href]'):
  h=a['href']
  if h.startswith('#'):check(f'anchor {fname} {h}',h[1:] in ids)
  elif h.startswith('./'):
   from urllib.parse import urlparse
   u=urlparse(h)
   p=(root/u.path).resolve()
   check(f'file link {fname} {h}',p.is_file() and p.is_relative_to(root.resolve()))
   if u.fragment and u.path=='./index.html':
    target_ids={i.get('id') for i in BeautifulSoup((root/'index.html').read_text(),'html.parser').select('[id]')}
    check(f'target section {h}',u.fragment in target_ids)
  elif h.startswith('mailto:'):check(f'mailto {h}',bool(re.fullmatch(r'mailto:[^@\s]+@[^@\s]+\.[^@\s]+',h)))
  elif h.startswith('https://'):pass
  else:check(f'unsupported link {fname} {h}',False)
 for attr,ext in [('href',('.css','.svg','.pdf')),('src',('.js',))]:
  for v in soup.select(f'[{attr}]'):
   val=v[attr]
   if val.startswith('./') and any(val.endswith(s) for s in ext):check(f'asset {fname} {val}',(root/val).is_file())

with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 pg=b.new_page(viewport={'width':1440,'height':900},device_scale_factor=1)
 pg.on('pageerror',lambda err:errors.append(str(err)))
 boot(pg)
 check('home visible',pg.locator('#inicio').is_visible())
 check('five central options',pg.locator('.home-menu a').count()==5)
 check('removed quote panel',pg.locator('.hero-aside, .aside-quote').count()==0)
 check('no primary top navigation',pg.locator('header nav').count()==0)
 pg.screenshot(path=str(out/'home-desktop.png'),full_page=True,animations='disabled')
 pg.locator('.home-menu a[href="#projetos"]').click();pg.wait_for_timeout(540)
 check('projects view',pg.locator('#projetos').is_visible())
 check('forward zoom direction',pg.locator('html').get_attribute('data-zoom')=='forward')
 check('other hidden',not pg.locator('#inicio').is_visible())
 check('projects URL hash',pg.url.endswith('#projetos'),pg.url)
 check('3 projects',pg.locator('.portfolio-card').count()==3)
 check('back control appears',pg.locator('[data-return]').is_visible())
 pg.screenshot(path=str(out/'projects-desktop.png'),full_page=True,animations='disabled')
 pg.locator('.filter-btn',has_text='Mobile').click()
 check('filter mobile',pg.locator('.portfolio-card').count()==1)
 pg.locator('.filter-btn',has_text='Todos').click()
 check('filter reset',pg.locator('.portfolio-card').count()==3)
 pg.keyboard.press('Escape');pg.wait_for_timeout(520)
 check('ESC back home',pg.locator('#inicio').is_visible())
 check('reverse zoom direction',pg.locator('html').get_attribute('data-zoom')=='back')
 for k in ['experiencia','sobre','curriculo','contato']:
  pg.locator(f'.home-menu a[href="#{k}"]').click();pg.wait_for_timeout(500)
  check(f'open {k}',pg.locator(f'#{k}').is_visible(),pg.url)
  if k=='sobre': pg.screenshot(path=str(out/'about-desktop.png'),full_page=True,animations='disabled')
  if k=='curriculo':check('PDF button',pg.locator('a[data-curriculo][href$=".pdf"]').count()==1)
  if k=='contato':check('email button',pg.locator('a[href^="mailto:"]').count()==1)
  if k=='sobre':
   pg.locator('.skip-link').focus()
   pg.keyboard.press('Enter')
   pg.wait_for_timeout(50)
   check('Skip link does not reset scene',pg.locator('#sobre').is_visible())
  pg.locator('[data-return]').click();pg.wait_for_timeout(500)
  check(f'return {k}',pg.locator('#inicio').is_visible())
 pg.locator('[data-theme-toggle]').click()
 check('theme toggles to light',pg.locator('html').get_attribute('data-theme')=='light')
 pg.screenshot(path=str(out/'home-light.png'),full_page=True,animations='disabled')
 pg.locator('[data-theme-toggle]').click()
 check('theme toggles back dark',pg.locator('html').get_attribute('data-theme')=='dark')
 pg.close()
 for width,height in [(320,780),(360,780),(390,844),(768,900),(1024,768),(1440,900),(1920,1080)]:
  page=b.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
  page.on('pageerror',lambda err:errors.append(str(err)))
  boot(page)
  dims=page.evaluate('[document.documentElement.clientWidth,document.documentElement.scrollWidth]')
  check(f'home {width} no overflow',dims[1]<=dims[0]+1,dims)
  if width in (320,390,768,1440):page.screenshot(path=str(out/f'home-{width}.png'),full_page=True,animations='disabled')
  page.locator('.home-menu a[href="#sobre"]').click();page.wait_for_timeout(500)
  dims=page.evaluate('[document.documentElement.clientWidth,document.documentElement.scrollWidth]')
  check(f'about {width} no overflow',dims[1]<=dims[0]+1,dims)
  if width==390:page.screenshot(path=str(out/'about-mobile.png'),full_page=True,animations='disabled')
  page.close()
 for width,height in [(320,780),(390,844),(768,900),(1440,900),(1920,1080)]:
  pg=b.new_page(viewport={'width':width,'height':height})
  pg.on('pageerror',lambda err:errors.append(str(err)))
  boot(pg,'projeto.html','cofrinho-java')
  check(f'detail valid {width}',pg.locator('.detail-header h1').count()==1)
  check(f'detail back link {width}',pg.locator('.detail-back').get_attribute('href')=='./index.html#projetos')
  dims=pg.evaluate('[document.documentElement.clientWidth,document.documentElement.scrollWidth]')
  check(f'detail {width} no overflow',dims[1]<=dims[0]+1,dims)
  if width==1440:pg.screenshot(path=str(out/'project-detail.png'),full_page=True,animations='disabled')
  pg.close()
 pg=b.new_page(viewport={'width':1440,'height':900});boot(pg,'projeto.html','nao-existe')
 check('invalid detail view',pg.locator('.detail-error').count()==1)
 pg.close()
 pg=b.new_page(viewport={'width':390,'height':800},reduced_motion='reduce');boot(pg)
 pg.locator('.home-menu a[href="#contato"]').click()
 check('reduced motion navigation works',pg.locator('#contato').is_visible())
 pg.close()
 b.close()
# Check all detail route variants and their next-project destinations.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for slug in ['cofrinho-java','modelo-academico','lista-tarefas-android']:
  pg=b.new_page(viewport={'width':1000,'height':780})
  pg.on('pageerror',lambda err:errors.append(str(err)))
  boot(pg,'projeto.html',slug)
  check(f'detail scene {slug}',pg.locator('.detail-header h1').count()==1 and pg.locator('.detail-section').count()==4)
  check(f'detail next link {slug}',pg.locator('.detail-bottom a[href^="./projeto.html?slug="]').count()==1)
  check(f'no invented project links {slug}',pg.locator('.detail-links a').count()==0)
  pg.close()
 b.close()
check('Cursor SVGs exist',(root/'assets/img/cursor-link.svg').is_file() and (root/'assets/img/cursor-pixel.svg').is_file())
check('JavaScript errors absent',not errors,errors)
report={'passed':sum(x['passed'] for x in checks),'total':len(checks),'failed':sum(not x['passed'] for x in checks),'checks':checks,'errors':errors,'browser_note':'In-memory HTML/CSS/JS via Playwright Chromium; navigation over localhost/file:// blocked by sandbox admin policy. Anchors/assets verified separately.'}
(root/'docs/RELATORIO-DE-TESTES-V3.json').write_text(json.dumps(report,indent=2,ensure_ascii=False))
print('TOTAL:',report['passed'],'/',report['total'])
