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
  const routeNames = {inicio:'PORTFÓLIO / 2026',projetos:'01 / PROJETOS',experiencia:'02 / EXPERIÊNCIA',curriculo:'04 / CURRÍCULO',contato:'05 / CONTATO'};
  const allViews = new Map($$('[data-view]').map(view => [view.dataset.view, view]));
  const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)');

  function bindSpotlight(elements) {
    if (!finePointerQuery?.matches || reducedMotionQuery?.matches) return;
    elements.forEach(el => {
      if (!el || el.dataset.spotlightBound === '1') return;
      el.dataset.spotlightBound = '1';
      let raf = 0;
      el.addEventListener('pointermove', event => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const mx = (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + '%';
        const my = (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + '%';
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.style.setProperty('--mx', mx);
          el.style.setProperty('--my', my);
          raf = 0;
        });
      });
    });
  }

  const REVEAL_SELECTOR = '.view-heading, .filter-header, .portfolio-card, .future-project, .experience-item, .editorial-note, .cv-lead, .cv-points > div, .contact-layout > div, .contact-panel';
  const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    : null;

  function observeReveals(container) {
    if (!container) return;
    const targets = $$(REVEAL_SELECTOR, container);
    if (reducedMotionQuery?.matches || !revealObserver) {
      targets.forEach(el => el.classList.add('is-revealed'));
      return;
    }
    const vh = window.innerHeight || document.documentElement.clientHeight || 900;
    targets.forEach((el, index) => {
      if (el.classList.contains('is-revealed')) return;
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--reveal-delay', Math.min(index * 55, 220) + 'ms');
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.top < vh - 20 && rect.bottom > 0) {
        el.classList.add('is-revealed');
      } else {
        revealObserver.observe(el);
      }
    });
  }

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
      bindSpotlight($$('.portfolio-card', grid));
      if (active === 'projetos') observeReveals(grid);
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
  function redirectLegacyProfileHash() {
    if (location.protocol === 'about:') return false;
    let key = '';
    try { key = decodeURIComponent(location.hash.slice(1) || ''); } catch (_) { return false; }
    if (key === 'sobre') { location.replace('./sobre.html'); return true; }
    if (key === 'formacoes' || key === 'formacao-academica') { location.replace('./sobre.html#formacao'); return true; }
    return false;
  }
  function hashView(){
    let key='inicio';
    try { key=decodeURIComponent(location.hash.slice(1) || 'inicio'); } catch (_) { return 'inicio'; }
    return allViews.has(key)?key:'inicio';
  }
  let active='inicio';
  const homeView = allViews.get('inicio');
  let portraitController = null;
  function replayHomeEntrance() {
    if (!homeView) return;
    if (reducedMotionQuery?.matches) {
      homeView.classList.remove('is-home-entering');
      portraitController?.replayIntro?.();
      return;
    }
    homeView.classList.remove('is-home-entering');
    void homeView.offsetWidth;
    homeView.classList.add('is-home-entering');
    portraitController?.replayIntro?.();
  }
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
      if(next!=='inicio') observeReveals(allViews.get(next));
    };
    const focus=()=>{
      const title=$('h1,h2',allViews.get(next));
      if(title){title.setAttribute('tabindex','-1');title.focus({preventScroll:true});}
    };
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (next === 'inicio') {
      update();
      if (animate && !reduced) replayHomeEntrance();
      focus();
      return;
    }
    if(animate&&!reduced&&typeof document.startViewTransition==='function'){
      try{const transition=document.startViewTransition(update);transition.finished.then(focus,focus);return;}catch(_){/* Fall back to instant navigation. */}
    }
    update();
    if(animate&&!reduced){const scene=allViews.get(next);scene.classList.remove('fallback-enter');void scene.offsetWidth;scene.classList.add('fallback-enter');}
    focus();
  }
  redirectLegacyProfileHash();
  const initial=hashView();
  allViews.forEach((view,name)=>{view.classList.toggle('is-active',name===initial);view.setAttribute('aria-hidden',String(name!==initial));});
  active=initial;document.body.dataset.view=initial;
  const back=$('[data-return]');if(back) back.hidden=initial==='inicio';
  text('[data-route-label]',routeNames[initial]);
  hydrate();
  bindSpotlight($$('.split-feature'));
  if (initial === 'inicio' && !reducedMotionQuery?.matches) homeView?.classList.add('is-home-entering');
  if (initial !== 'inicio') observeReveals(allViews.get(initial));

  function initHeroPortrait() {
    const canvas = $('#hero-portrait');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const LOGICAL = 300;
    const GRID = 36;
    const CELL = 8;
    const GAP = 1;
    const SIZE = CELL - GAP;
    const ORIGIN = Math.floor((LOGICAL - (GRID * CELL - GAP)) / 2);
    const RADIUS = 65;
    const SPRING = 0.085;
    const DAMPING = 0.80;
    const ORANGE = [232, 122, 72];
    const LILAC = [157, 148, 232];
    const PALETTES = {
      dark: [[58, 58, 68], [125, 125, 140], [189, 188, 192], [242, 241, 237]],
      light: [[20, 20, 24], [76, 76, 86], [141, 140, 146], [197, 196, 190]]
    };

    const particles = [];
    const waves = [];
    const pointer = { x: 0, y: 0, active: false };
    const reducedQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let reducedMotion = !!reducedQuery?.matches;
    let rafId = 0;

    function syncCanvasSize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.round(LOGICAL * dpr);
      canvas.height = Math.round(LOGICAL * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    }

    function activePalette() {
      return root.dataset.theme === 'light' ? PALETTES.light : PALETTES.dark;
    }

    function draw() {
      ctx.clearRect(0, 0, LOGICAL, LOGICAL);
      const palette = activePalette();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const base = palette[p.tone];
        if (p.glow > 0.01) {
          const g = p.glow;
          const r = Math.round(base[0] + (p.accent[0] - base[0]) * g);
          const gr = Math.round(base[1] + (p.accent[1] - base[1]) * g);
          const b = Math.round(base[2] + (p.accent[2] - base[2]) * g);
          ctx.fillStyle = `rgb(${r},${gr},${b})`;
        } else {
          ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
        }
        ctx.fillRect(p.x, p.y, SIZE, SIZE);
      }
    }

    function snapStatic() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      waves.length = 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = p.ox; p.y = p.oy; p.vx = 0; p.vy = 0; p.glow = 0;
      }
      draw();
    }

    function step() {
      rafId = 0;
      if (reducedMotion) { snapStatic(); return; }

      for (let w = waves.length - 1; w >= 0; w--) {
        waves[w].r += waves[w].speed;
        if (waves[w].r > waves[w].maxR) waves.splice(w, 1);
      }

      let moving = pointer.active || waves.length > 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        for (let w = 0; w < waves.length; w++) {
          const wave = waves[w];
          const dx = p.x - wave.cx;
          const dy = p.y - wave.cy;
          const dist = Math.hypot(dx, dy) || 1;
          if (Math.abs(dist - wave.r) < 26) {
            const push = (1 - wave.r / wave.maxR) * 5.8;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
          }
        }

        if (pointer.active) {
          const dx = p.x + SIZE * 0.5 - pointer.x;
          const dy = p.y + SIZE * 0.5 - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < RADIUS && dist > 0.01) {
            const force = (1 - dist / RADIUS) * 2.1;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx = (p.vx + (p.ox - p.x) * SPRING) * DAMPING;
        p.vy = (p.vy + (p.oy - p.y) * SPRING) * DAMPING;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.hypot(p.x - p.ox, p.y - p.oy);
        const speed = Math.hypot(p.vx, p.vy);
        const targetGlow = Math.min(1, disp * 0.09 + speed * 0.22);
        const glowRate = targetGlow === 0 && disp < 0.08 ? 0.085 : 0.28;
        p.glow += (targetGlow - p.glow) * glowRate;

        if (Math.abs(p.ox - p.x) > 0.04 || Math.abs(p.oy - p.y) > 0.04 || p.glow > 0.01) {
          moving = true;
        } else {
          p.x = p.ox; p.y = p.oy; p.vx = 0; p.vy = 0; p.glow = 0;
        }
      }

      draw();
      if (moving) rafId = requestAnimationFrame(step);
    }

    function startLoop() {
      if (reducedMotion) return;
      if (!rafId && particles.length) rafId = requestAnimationFrame(step);
    }

    function toLogical(event) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return { x: LOGICAL * 0.5, y: LOGICAL * 0.5 };
      return {
        x: (event.clientX - rect.left) * (LOGICAL / rect.width),
        y: (event.clientY - rect.top) * (LOGICAL / rect.height)
      };
    }

    function triggerWave(cx, cy) {
      if (reducedMotion || !particles.length) return;
      waves.push({ cx, cy, r: 0, maxR: 250, speed: 9 });
      startLoop();
    }

    canvas.addEventListener('pointermove', event => {
      if (reducedMotion || !particles.length) return;
      const pos = toLogical(event);
      pointer.x = pos.x;
      pointer.y = pos.y;
      pointer.active = true;
      startLoop();
    });

    canvas.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    canvas.addEventListener('click', event => {
      const pos = toLogical(event);
      triggerWave(pos.x, pos.y);
    });

    canvas.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        triggerWave(LOGICAL * 0.5, LOGICAL * 0.5);
      }
    });

    const themeObserver = new MutationObserver(() => draw());
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    reducedQuery?.addEventListener?.('change', event => {
      reducedMotion = event.matches;
      if (reducedMotion) snapStatic();
    });

    window.addEventListener('resize', () => {
      syncCanvasSize();
      draw();
    });

    syncCanvasSize();

    const FALLBACK_GRID = [
      '..............00000000..............',
      '..............00000000..............',
      '...........000100110100000..........',
      '..........00001000001000010.........',
      '.........0110101101000001010........',
      '.......0000010000100010000000.......',
      '.......0011000000000000001010.......',
      '......011010000110001000001010......',
      '......010010011221112111001010......',
      '......000000123333333322100000......',
      '.......0000233333333333332000.......',
      '.......0000233333333333332000.......',
      '.......0000233333333333332000.......',
      '.........0000001133310000000........',
      '.........0020000023200000200........',
      '.......0130022222000222220030.......',
      '.......0130020022000200120030.......',
      '.......0011213033020300212110.......',
      '.......0121033300232033330120.......',
      '.........0330002233320000330........',
      '..........03333330203333330.........',
      '...........233333212333332..........',
      '...........233322333233332..........',
      '...........233111222113332..........',
      '...........233200111023322..........',
      '...........002333212332200..........',
      '...........100233333320001..........',
      '..........00020112121021000.........',
      '.........0100220000002210010........',
      '......000010023220002221001000......',
      '....00101211023332222322011201000...',
      '....00101211023332222321011201000...',
      '...011101211003333333300011201111...',
      '....11111001100000000000120011111...',
      '.....111111210000000001120111111....',
      '........01102000000000220111........'
    ];

    let built = false;

    function pushParticle(row, col, tone) {
      const ox = ORIGIN + col * CELL;
      const oy = ORIGIN + row * CELL;
      particles.push({
        ox, oy,
        x: ox, y: oy,
        vx: 0, vy: 0,
        tone,
        accent: (row + col) % 2 === 0 ? ORANGE : LILAC,
        glow: 0
      });
    }

    function scatterIntro() {
      if (reducedMotion || active !== 'inicio') {
        draw();
        return;
      }
      const cx = LOGICAL * 0.5;
      const cy = LOGICAL * 0.5;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.ox - cx;
        const dy = p.oy - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const seed = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
        const spread = 16 + seed * 18;
        p.x = p.ox + (dx / dist) * spread;
        p.y = p.oy + (dy / dist) * spread - 4;
        p.glow = 0.35 + (i % 5) * 0.1;
      }
      draw();
      startLoop();
    }

    function buildFromFallback() {
      if (built) return;
      built = true;
      particles.length = 0;
      for (let row = 0; row < FALLBACK_GRID.length; row++) {
        const line = FALLBACK_GRID[row];
        for (let col = 0; col < line.length; col++) {
          const ch = line[col];
          if (ch === '.') continue;
          pushParticle(row, col, Number(ch));
        }
      }
      scatterIntro();
    }

    const img = new Image();
    function buildFromImage() {
      if (built) return;
      const off = document.createElement('canvas');
      off.width = GRID;
      off.height = GRID;
      const offCtx = off.getContext('2d');
      if (!offCtx) { buildFromFallback(); return; }
      try {
        offCtx.imageSmoothingEnabled = false;
        offCtx.drawImage(img, 0, 0, GRID, GRID);
        const { data: pixels } = offCtx.getImageData(0, 0, GRID, GRID);
        built = true;
        particles.length = 0;

        for (let row = 0; row < GRID; row++) {
          for (let col = 0; col < GRID; col++) {
            const idx = (row * GRID + col) * 4;
            if (pixels[idx + 3] < 20) continue;
            const v = 0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2];
            if (v < 20) continue;
            const tone = v < 80 ? 0 : v < 145 ? 1 : v < 210 ? 2 : 3;
            pushParticle(row, col, tone);
          }
        }
        scatterIntro();
      } catch (_) {
        buildFromFallback();
      }
    }

    img.onload = buildFromImage;
    img.onerror = buildFromFallback;
    img.src = './assets/minha-foto.png';
    if (img.complete && img.naturalWidth > 0) buildFromImage();

    function replayIntro() {
      if (!particles.length) return;
      waves.length = 0;
      if (reducedMotion) {
        snapStatic();
        return;
      }
      scatterIntro();
    }

    setInterval(() => {
      if (document.hidden || reducedMotion || active !== 'inicio' || pointer.active || waves.length > 0 || !particles.length) return;
      for (let k = 0; k < 3; k++) {
        const p = particles[Math.floor(Math.random() * particles.length)];
        if (p) p.glow = Math.max(p.glow, 0.88);
      }
      startLoop();
    }, 3400);

    return { replayIntro };
  }

  portraitController = initHeroPortrait();

  document.addEventListener('click',event=>{
    const anchor=event.target.closest?.('a[href^="#"]');
    if(!anchor||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
    const route=anchor.hash.slice(1);
    if(!allViews.has(route)) return;
    event.preventDefault();
    if(route===active){
      if(route==='inicio'){
        window.scrollTo({top:0,behavior:reducedMotionQuery?.matches?'auto':'smooth'});
        replayHomeEntrance();
      }
      return;
    }
    pushRoute(route);
    changeView(route);
  });
  window.addEventListener('popstate',()=>{ if(location.hash==='#conteudo') return; changeView(hashView()); });
  // The skip link targets the main landmark, not a scene. Do not navigate home on it.
  window.addEventListener('hashchange',()=>{ if(location.hash==='#conteudo' || redirectLegacyProfileHash()) return; changeView(hashView()); });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&active!=='inicio'&&!event.defaultPrevented){
      event.preventDefault();
      pushRoute('inicio');
      changeView('inicio');
    }
  });
})();
