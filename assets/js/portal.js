/* Portfolio v3 — navegação por cenas; sem frameworks e sem dependências externas. */
(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const root = document.documentElement;
  const $ = (q, context = document) => context.querySelector(q);
  const $$ = (q, context = document) => Array.from(context.querySelectorAll(q));
  const node = (tag, cls = '', value) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (value !== undefined && value !== null) el.textContent = String(value);
    return el;
  };
  const text = (selector, value) => { if ($(selector) && value !== undefined && value !== null) $(selector).textContent = String(value); };
  const httpsURL = value => typeof value === 'string' && /^https:\/\/[\w.-]+(?:[:/]|$)/i.test(value);
  const resume = data?.pessoa?.curriculo || '';
  const routeNames = {inicio:'PORTFÓLIO / 2026',projetos:'01 / PROJETOS',experiencia:'02 / EXPERIÊNCIA',sobre:'03 / SOBRE MIM',curriculo:'04 / CURRÍCULO',contato:'05 / CONTATO'};
  const allViews = new Map($$('[data-view]').map(view => [view.dataset.view, view]));

  function hydrate() {
    if (!data?.pessoa || !Array.isArray(data.projetos)) {
      console.error('Arquivo data/conteudo.js ausente ou inválido.');
      return;
    }
    text('[data-availability]', data.pessoa.disponibilidade);
    text('[data-summary-cv]', data.pessoa.resumo);
    text('#ano-atual', new Date().getFullYear());
    $$('[data-local]').forEach(el => el.textContent = data.pessoa.local || 'Brasil');
    $$('[data-curriculo]').forEach(el => {
      if (resume && /^\.\/assets\/docs\/[a-zA-Z0-9_.-]+\.pdf$/.test(resume)) el.setAttribute('href', resume);
      else el.hidden = true;
    });

    const projects = data.projetos.slice().sort((a,b) => Number(!!b.destaque) - Number(!!a.destaque));
    const filters = $('#filtros-projetos');
    const grid = $('#lista-projetos');
    const count = $('#contador-projetos');
    const categories = [{id:'todos',name:'Todos'}];
    projects.forEach(project => {
      if (project.categoria && !categories.some(cat => cat.id === project.categoria)) categories.push({id:project.categoria,name:project.categoriaNome || project.categoria});
    });
    let selected = 'todos';
    categories.forEach(cat => {
      const button = node('button','filter-btn',cat.name);
      button.type = 'button';
      button.dataset.filter = cat.id;
      button.setAttribute('aria-pressed',String(cat.id === selected));
      button.addEventListener('click',() => {selected=cat.id; drawProjects();});
      filters?.append(button);
    });
    function drawProjects() {
      if (!grid) return;
      grid.replaceChildren();
      const visible = projects.filter(p=>selected==='todos'||p.categoria===selected);
      visible.forEach(project => {
        const article = node('article','portfolio-card');
        const link = node('a');
        if (/^[a-z\d-]+$/i.test(project.slug)) link.href = './projeto.html?slug=' + encodeURIComponent(project.slug);
        else return;
        link.setAttribute('aria-label','Abrir detalhes do projeto ' + project.titulo);
        const top = node('div','project-card-top');
        const glyph = node('div','project-glyph',(project.titulo || 'P').slice(0,1).toUpperCase());
        glyph.setAttribute('aria-hidden','true');
        top.append(glyph,node('span','project-status',project.status || project.tipo || 'Em estudo'));
        const title = node('h3','',project.titulo);
        const desc = node('p','',project.resumo);
        const bottom = node('div','project-bottom');
        const tags = node('div','project-tags');
        (project.stack || []).slice(0,4).forEach(item=>tags.append(node('span','',item)));
        const icon = node('span','project-open','↗');
        icon.setAttribute('aria-hidden','true');
        bottom.append(tags,icon);
        link.append(top,title,desc,bottom);
        article.append(link);
        grid.append(article);
      });
      if (count) count.textContent = `${String(visible.length).padStart(2,'0')} / ${String(projects.length).padStart(2,'0')} PROJETOS`;
      $$('[data-filter]', filters || document).forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.filter===selected)));
    }
    drawProjects();

    const future = data.proximoProjeto;
    if (future) {
      text('[data-proximo-nome]',future.nome);
      text('[data-proximo-descricao]',future.descricao);
      (future.stackPrevista||[]).forEach(v=>$('#proximo-stack')?.append(node('span','',v)));
      (future.etapas||[]).forEach(v=>$('#proximo-etapas')?.append(node('li','',v)));
    } else $('#proximo-projeto')?.remove();

    const expRoot = $('#lista-experiencia');
    (data.experiencia || []).forEach(exp => {
      const item = node('article','experience-item');
      item.append(node('div','experience-date',exp.periodo));
      const main = node('div','experience-main');
      main.append(node('h3','',exp.cargo),node('p','experience-company',exp.empresa + (exp.local ? ' · '+exp.local:'')),node('p','',exp.descricao));
      if (Array.isArray(exp.pontos) && exp.pontos.length) {
        const ul = node('ul','experience-points');
        exp.pontos.forEach(point=>ul.append(node('li','',point)));
        main.append(ul);
      }
      item.append(main);expRoot?.append(item);
    });
    (data.pessoa.bio || []).forEach(p=>$('#biografia')?.append(node('p','',p)));
    text('[data-curso]',data.formacao?.curso);
    text('[data-formacao-instituicao]',data.formacao?.instituicao);
    text('[data-formacao-tipo]',data.formacao?.tipo);
    text('[data-formacao-periodo]',data.formacao?.periodo);
    text('[data-formacao-detalhe]',data.formacao?.detalhe);
    (data.habilidades||[]).forEach(skill => {
      const div=node('div','skill-block');
      div.append(node('h4','',skill.titulo),node('p','',(skill.itens||[]).join(' · ')));
      $('#lista-habilidades')?.append(div);
    });
    const contact=$('#contato-links');
    if (contact) {
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.pessoa.email || '')) {
        const mail=node('a','email-action');mail.href='mailto:'+data.pessoa.email;
        mail.append(node('span','',data.pessoa.email),node('span','','↗'));
        mail.setAttribute('aria-label','Enviar e-mail para '+data.pessoa.email);
        contact.append(mail);
      }
      const socials=node('div','social-links');
      [['GitHub',data.pessoa.github],['LinkedIn',data.pessoa.linkedin]].forEach(([label,url])=>{
        if (!httpsURL(url)) return;
        const a=node('a','',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';socials.append(a);
      });
      if (socials.childElementCount) contact.append(socials);
      if (!contact.childElementCount) contact.append(node('p','muted','Os links de contato serão disponibilizados após confirmação.'));
    }
  }

  function syncTheme(){
    const dark=root.dataset.theme!=='light';
    const button=$('[data-theme-toggle]');
    if(button){button.setAttribute('aria-label',dark?'Ativar tema claro':'Ativar tema escuro');button.title=dark?'Ativar tema claro':'Ativar tema escuro';}
    const symbol=$('.theme-symbol');if(symbol) symbol.textContent=dark?'☀':'☾';
    $('meta[name="theme-color"]')?.setAttribute('content',dark?'#0d0e11':'#f5f3ef');
  }
  syncTheme();
  $('[data-theme-toggle]')?.addEventListener('click',()=>{
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    try{localStorage.setItem('carbon-studio-theme',root.dataset.theme);}catch(_){}
    syncTheme();
  });

  function pushRoute(route) {
    const url = location.pathname + location.search + '#' + route;
    try { history.pushState({view:route}, '', url); }
    catch (_) { location.hash = '#' + route; }
  }
  function hashView(){
    let key='inicio';
    try { key=decodeURIComponent(location.hash.slice(1) || 'inicio'); } catch (_) { return 'inicio'; }
    return allViews.has(key)?key:'inicio';
  }
  let active='inicio';
  function changeView(next,{animate=true}={}){
    if(!allViews.has(next)||next===active) return;
    const previous=active;
    const direction=next==='inicio'?'back':previous==='inicio'?'forward':'lateral';
    root.dataset.zoom=direction;
    const update=()=>{
      allViews.forEach((view,name)=>{view.classList.toggle('is-active',name===next);view.setAttribute('aria-hidden',String(name!==next));});
      active=next;
      document.body.dataset.view=next;
      const back=$('[data-return]');if(back) back.hidden=next==='inicio';
      text('[data-route-label]',routeNames[next]);
      window.scrollTo(0,0);
    };
    const focus=()=>{
      const title=$('h1,h2',allViews.get(next));
      if(title){title.setAttribute('tabindex','-1');title.focus({preventScroll:true});}
    };
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if(animate&&!reduced&&typeof document.startViewTransition==='function'){
      try{const transition=document.startViewTransition(update);transition.finished.then(focus,focus);return;}catch(_){/* Fall back to instant navigation. */}
    }
    update();
    if(animate&&!reduced){const scene=allViews.get(next);scene.classList.remove('fallback-enter');void scene.offsetWidth;scene.classList.add('fallback-enter');}
    focus();
  }
  const initial=hashView();
  allViews.forEach((view,name)=>{view.classList.toggle('is-active',name===initial);view.setAttribute('aria-hidden',String(name!==initial));});
  active=initial;document.body.dataset.view=initial;
  const back=$('[data-return]');if(back) back.hidden=initial==='inicio';
  text('[data-route-label]',routeNames[initial]);
  hydrate();

  document.addEventListener('click',event=>{
    const anchor=event.target.closest?.('a[href^="#"]');
    if(!anchor||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
    const route=anchor.hash.slice(1);
    if(!allViews.has(route)) return;
    event.preventDefault();
    if(route===active) return;
    pushRoute(route);
    changeView(route);
  });
  window.addEventListener('popstate',()=>{ if(location.hash==='#conteudo') return; changeView(hashView()); });
  // The skip link targets the main landmark, not a scene. Do not navigate home on it.
  window.addEventListener('hashchange',()=>{ if(location.hash==='#conteudo') return; changeView(hashView()); });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&active!=='inicio'&&!event.defaultPrevented){
      event.preventDefault();
      pushRoute('inicio');
      changeView('inicio');
    }
  });
})();
