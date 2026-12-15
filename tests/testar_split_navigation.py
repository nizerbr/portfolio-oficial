"""Regressão de layout e links internos do menu Split Navigation (Chromium)."""
import json
import re
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent
checks = []
errors = []

def check(label, ok, detail=None):
    checks.append({'teste':label,'ok':bool(ok),'detalhe':str(detail or '')})
    if not ok:
        print('FALHOU:',label,detail)

def boot(page):
    html = (ROOT/'index.html').read_text()
    html = re.sub(r'<script[^>]+src=[^>]+></script>', '', html)
    html = re.sub(r'<link[^>]+rel="stylesheet"[^>]*>', '', html)
    page.set_content(html, wait_until='domcontentloaded')
    # Browser sandbox blocks localhost/file://; emulate only the hash write.
    page.evaluate("window.history.pushState = (_a,_b,url) => { const h=String(url).match(/#([^#]*)$/); if(h)location.hash='#'+h[1]; }")
    page.add_style_tag(content=(ROOT/'assets/css/portal.css').read_text())
    page.add_script_tag(content=(ROOT/'data/conteudo.js').read_text())
    page.add_script_tag(content=(ROOT/'assets/js/portal.js').read_text())
    page.wait_for_timeout(60)

routes=['projetos','experiencia','curriculo','contato']
with sync_playwright() as play:
    browser = play.chromium.launch(executable_path='/usr/bin/chromium', headless=True, args=['--no-sandbox','--disable-dev-shm-usage'])
    pg=browser.new_page(viewport={'width':1440,'height':900})
    pg.on('pageerror',lambda exc: errors.append(str(exc)))
    boot(pg)
    check('menu split com 5 destinos',pg.locator('nav.split-navigation a[data-destination]').count()==5)
    check('cartão principal aponta para projetos',pg.locator('a.split-feature').get_attribute('href')=='#projetos')
    check('Sobre mim aponta para sobre.html',pg.locator('nav.split-navigation a[data-destination="sobre"]').get_attribute('href')=='./sobre.html')
    check('coluna secundária com 4 links',pg.locator('.split-links a').count()==4)
    check('links sem botão simulado',pg.locator('nav.split-navigation button').count()==0)
    check('rotas únicas e corretas',[x.get_attribute('href') for x in pg.locator('nav.split-navigation a').all()]==['#projetos','#experiencia','./sobre.html','#curriculo','#contato'])
    check('grid 2 colunas desktop',len(pg.locator('.home-menu').evaluate('(el)=>getComputedStyle(el).gridTemplateColumns.split(" ")'))==2)
    for route in routes:
        pg.locator(f'nav.split-navigation a[href="#{route}"]').click()
        pg.wait_for_timeout(520)
        check(f'clique abre {route}',pg.locator('#'+route).is_visible())
        check(f'fragmento de URL de {route}',pg.url.endswith('#'+route),pg.url)
        check(f'zoom-in de {route}',pg.locator('html').get_attribute('data-zoom')=='forward')
        pg.keyboard.press('Escape')
        pg.wait_for_timeout(520)
        check(f'Escape volta de {route}',pg.locator('#inicio').is_visible())
        check(f'zoom-out de {route}',pg.locator('html').get_attribute('data-zoom')=='back')
    pg.locator('a.split-feature').focus()
    check('cartão recebe foco via teclado',pg.evaluate('document.activeElement.classList.contains("split-feature")'))
    pg.keyboard.press('Enter')
    pg.wait_for_timeout(510)
    check('Enter abre projetos',pg.locator('#projetos').is_visible())
    pg.locator('[data-return]').click()
    pg.wait_for_timeout(500)
    check('botão de voltar abre capa',pg.locator('#inicio').is_visible())
    pg.locator('[data-theme-toggle]').click()
    check('tema claro não quebra menu',pg.locator('html').get_attribute('data-theme')=='light' and pg.locator('.split-feature').is_visible())
    pg.close()
    for width in [320,360,390,720,768,900,1024,1440,1920]:
        p=browser.new_page(viewport={'width':width,'height':900})
        p.on('pageerror',lambda exc: errors.append(str(exc)))
        boot(p)
        d=p.evaluate('({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})')
        check(f'sem rolagem horizontal {width}px',d['scroll']<=d['client']+1,d)
        check(f'5 links visíveis {width}px',all(p.locator(f'a[data-destination="{k}"]').is_visible() for k in ['projetos','experiencia','sobre','curriculo','contato']))
        grid=p.locator('.home-menu').evaluate('(el)=>getComputedStyle(el).gridTemplateColumns')
        check(f'grid esperado {width}px',len(grid.split(' '))==(1 if width<=720 else 2),grid)
        p.locator('a.split-feature').click()
        p.wait_for_timeout(520)
        check(f'projetos acessíveis em {width}px',p.locator('#projetos').is_visible())
        p.close()
    p=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    p.on('pageerror',lambda exc: errors.append(str(exc)))
    boot(p)
    p.locator('.split-link[href="#contato"]').click()
    check('movimento reduzido funciona',p.locator('#contato').is_visible())
    p.close()
    browser.close()
check('sem erros JavaScript',not errors,errors)
report={'aprovados':sum(x['ok'] for x in checks),'total':len(checks),'falhas':[x for x in checks if not x['ok']],'erros_js':errors,'observacao':'Testes em Chromium com HTML/CSS/JS reais carregados em memória; a sandbox bloqueia URLs locais. Links relativos auditados separadamente.'}
(ROOT/'docs/RELATORIO-SPLIT-NAVIGATION.json').write_text(json.dumps(report,indent=2,ensure_ascii=False))
print(f"SPLIT NAVIGATION: {report['aprovados']}/{report['total']} aprovados")
if report['falhas'] or errors: raise SystemExit(1)
