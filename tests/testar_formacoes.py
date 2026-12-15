"""End-to-end da página interna sobre.html: 4 abas, teclado, formação, habilidades, experiência e responsividade."""
from pathlib import Path
import base64
import json
import re
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs' / 'previews'
OUT.mkdir(parents=True, exist_ok=True)
checks = []
errors = []

def check(name, result, info=''):
    checks.append({'name':name, 'ok':bool(result), 'info':str(info)})
    if not result: print('FAIL:', name, info)

def boot(page):
    html = (ROOT / 'sobre.html').read_text()
    html = re.sub(r'<script[^>]+src=[^>]+></script>', '', html)
    html = re.sub(r'<link[^>]+rel="stylesheet"[^>]*>', '', html)
    page.set_content(html, wait_until='domcontentloaded')
    page.add_style_tag(content=(ROOT / 'assets/css/portal.css').read_text())
    page.add_style_tag(content=(ROOT / 'assets/css/sobre.css').read_text())
    page.add_script_tag(content=(ROOT / 'data/conteudo.js').read_text())
    page.add_script_tag(content=(ROOT / 'assets/js/sobre.js').read_text())
    page.wait_for_timeout(50)
    logo_map = {
        'unicesumar-logo-branco.webp': ROOT / 'assets/img/formacoes/unicesumar-logo-branco.webp',
        'unicesumar-logo.webp': ROOT / 'assets/img/formacoes/unicesumar-logo.webp',
        'impacta-logo-branco.webp': ROOT / 'assets/img/formacoes/impacta-logo-branco.webp',
    }
    for fname, path in logo_map.items():
        check(f'{fname} exists', path.is_file() and len(path.read_bytes()) > 2000)
        url = 'data:image/webp;base64,' + base64.b64encode(path.read_bytes()).decode()
        page.locator(f'.edu-logo-img[src$="{fname}"]').evaluate_all('(els,src)=>els.forEach(el=>el.src=src)', url)
    page.wait_for_timeout(120)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    for width, height in [(320,800),(360,820),(390,844),(768,900),(1024,800),(1440,900),(1920,1080)]:
        page = browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
        page.on('pageerror', lambda e: errors.append(str(e)))
        boot(page)
        check(f'4 tabs present {width}',page.locator('[role="tab"]').count()==4)
        check(f'overview visible initially {width}',page.locator('#panel-visao-geral').is_visible())
        check(f'overview overflow {width}',page.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1'))
        page.locator('#tab-formacao').click()
        page.wait_for_timeout(150)
        check(f'formacao visible {width}',page.locator('#panel-formacao').is_visible())
        check(f'2 edu cards {width}',page.locator('.edu-card').count()==2)
        check(f'formacao overflow {width}',page.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1'))
        check(f'visible logos loaded {width}',page.evaluate('[...document.querySelectorAll(".edu-logo-img")].filter(el=>getComputedStyle(el).display!=="none").every(el=>el.complete&&el.naturalWidth>0)'))
        if width==1440:
            c0 = page.locator('.edu-card').nth(0).inner_text()
            c1 = page.locator('.edu-card').nth(1).inner_text()
            check('unicesumar fields', all(t in c0 for t in ['UniCesumar','Análise e Desenvolvimento de Sistemas','TECNÓLOGO','EAD','2026','EM ANDAMENTO']))
            check('impacta fields', all(t in c1 for t in ['Faculdade Impacta Tecnologia','Sistemas de Informação','BACHARELADO','EAD','fevereiro de 2027','INGRESSO PREVISTO']))
            page.locator('[data-theme-toggle]').click()
            check('light theme sobre page', page.locator('html').get_attribute('data-theme')=='light')
            page.screenshot(path=str(OUT/'formacoes-light.png'),full_page=True,animations='disabled')
            page.locator('[data-theme-toggle]').click()
            page.screenshot(path=str(OUT/'formacoes-desktop.png'),full_page=True,animations='disabled')
        if width==390: page.screenshot(path=str(OUT/'formacoes-mobile.png'),full_page=True,animations='disabled')
        page.locator('#tab-habilidades').click()
        page.wait_for_timeout(120)
        check(f'habilidades visible {width}',page.locator('#panel-habilidades').is_visible() and page.locator('.skill-category-card').count()==4)
        check(f'habilidades overflow {width}',page.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1'))
        page.locator('#tab-experiencia').click()
        page.wait_for_timeout(120)
        check(f'experiencia visible {width}',page.locator('#panel-experiencia').is_visible() and page.locator('.exp-profile-card').count()==1 and page.locator('.printops-note').count()==1)
        check(f'experiencia overflow {width}',page.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1'))
        page.close()
    page=browser.new_page(viewport={'width':1440,'height':900})
    page.on('pageerror',lambda e: errors.append(str(e)))
    boot(page)
    page.locator('#tab-visao-geral').focus()
    page.keyboard.press('ArrowRight')
    check('keyboard ArrowRight activates formacao',page.locator('#tab-formacao').get_attribute('aria-selected')=='true' and page.locator('#panel-formacao').is_visible())
    page.keyboard.press('End')
    check('keyboard End activates experiencia',page.locator('#tab-experiencia').get_attribute('aria-selected')=='true' and page.locator('#panel-experiencia').is_visible())
    page.keyboard.press('Home')
    check('keyboard Home activates visao-geral',page.locator('#tab-visao-geral').get_attribute('aria-selected')=='true' and page.locator('#panel-visao-geral').is_visible())
    page.close()
    browser.close()
check('No JavaScript errors',not errors,errors)
report={'approved':sum(x['ok'] for x in checks),'total':len(checks),'errors':errors,'failures':[x for x in checks if not x['ok']]}
(ROOT/'docs'/'RELATORIO-FORMACOES.json').write_text(json.dumps(report,indent=2,ensure_ascii=False))
print(f"SOBRE: {report['approved']}/{report['total']}")
if report['failures']:raise SystemExit(1)
