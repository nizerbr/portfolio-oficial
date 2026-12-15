"""Auditoria estática, sem dependências. Execute: python tests/verificar_links.py"""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import re, sys

ROOT=Path(__file__).resolve().parents[1]
class Links(HTMLParser):
    def __init__(self):
        super().__init__();self.links=[];self.ids=set();self.assets=[]
    def handle_starttag(self,tag,attrs):
        d=dict(attrs)
        if d.get('id'):self.ids.add(d['id'])
        if tag=='a' and 'href' in d:self.links.append(d['href'])
        if tag=='link' and 'href' in d and d.get('rel') in {'stylesheet','icon'}:self.assets.append(d['href'])
        if tag=='script' and 'src' in d:self.assets.append(d['src'])

pages={}
for name in ('index.html','projeto.html','sobre.html'):
    parser=Links();parser.feed((ROOT/name).read_text(encoding='utf-8'));pages[name]=parser
problems=[];count=0
for page,html in pages.items():
    for target in html.links+html.assets:
        if not target or target=='#':problems.append(f'{page}: link vazio');continue
        if target.startswith(('http://','https://','mailto:','tel:')):
            if target.startswith('http://'):problems.append(f'{page}: link externo sem HTTPS: {target}')
            count+=1;continue
        parts=urlsplit(target)
        dest_name=Path(parts.path).name if parts.path else page
        dest=ROOT/parts.path if parts.path else ROOT/page
        count+=1
        if not dest.is_file() or not dest.resolve().is_relative_to(ROOT.resolve()):
            problems.append(f'{page}: arquivo não encontrado: {target}');continue
        if parts.fragment and dest_name in pages and parts.fragment not in pages[dest_name].ids:
            problems.append(f'{page}: âncora ausente: {target}')
source=(ROOT/'data/conteudo.js').read_text(encoding='utf-8')
slugs=re.findall(r"slug:\s*'([^']+)'",source)
if not slugs or len(slugs)!=len(set(slugs)) or any(not re.fullmatch('[a-z0-9-]+',s) for s in slugs):
    problems.append('Slugs de projetos inválidos, repetidos ou ausentes')
count+=len(slugs)
resume=ROOT/'assets/docs/curriculo-nicolas-rodrigues.pdf'
if not resume.is_file() or resume.stat().st_size < 1000:problems.append('Currículo PDF ausente ou incompleto')
count+=1
print(f'{count} verificações de caminhos, âncoras, arquivos e projetos.')
for issue in problems:print('ERRO:',issue)
print('RESULTADO:', 'FALHOU' if problems else 'PASSOU')
sys.exit(bool(problems))
