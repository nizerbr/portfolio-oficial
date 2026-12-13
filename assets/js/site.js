/* Nicolas Rodrigues — interface sem frameworks e sem dependências. */
(() => {
  'use strict';
  const dados = window.PORTFOLIO;
  if (!dados?.pessoa || !Array.isArray(dados.projetos)) {
    console.error('Conteúdo ausente. Verifique data/conteudo.js.');
    return;
  }
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const node = (tag, className = '', content) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (content !== undefined) el.textContent = String(content);
    return el;
  };
  const setText = (selector, value) => {
    const el = $(selector);
    if (el && value != null) el.textContent = value;
  };
  const validUrl = value => typeof value === 'string' && /^https:\/\/[a-z0-9]/i.test(value);
  const externalLink = (label, href, className) => {
    const a = node('a', className, label);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  };

  function createProjectArt(projeto) {
    const visual = node('div', 'project-art visual-' + (/^[a-z-]+$/.test(projeto.visual || '') ? projeto.visual : 'default'));
    const visualLabel = node('span', 'visual-label', 'CADERNO DE PROJETOS   /   ' + (projeto.numero || '—'));
    visual.append(visualLabel);
    if (projeto.capa && projeto.capaAlt) {
      const img = node('img', 'project-cover-image');
      img.src = projeto.capa;
      img.alt = projeto.capaAlt;
      img.loading = 'lazy';
      img.decoding = 'async';
      visual.append(img);
      return visual;
    }
    const graphic = node('div', 'project-graphic');
    if (projeto.visual === 'cofrinho') {
      const stages = [ ['Moeda', 'valor'], ['Cofrinho', 'coleção'], ['Total', 'soma'] ];
      stages.forEach((stage, index) => {
        const card = node('div', 'diagram-cell');
        card.append(node('span', 'diagram-num', '0' + (index + 1)), node('strong', '', stage[0]), node('small', '', stage[1]));
        graphic.append(card);
        if (index < 2) graphic.append(node('span', 'diagram-arrow', '→'));
      });
    } else if (projeto.visual === 'academico') {
      const center = node('div', 'academic-diagram');
      center.append(node('span', 'academic-node', 'Aluno'), node('span', 'academic-connector', '⟶'), node('span', 'academic-node academic-main', 'Turma'), node('span', 'academic-connector', '⟵'), node('span', 'academic-node', 'Professor'));
      graphic.append(center);
    } else if (projeto.visual === 'android') {
      const mock = node('div', 'phone-mock');
      mock.append(node('span', 'phone-top', 'minhas tarefas'));
      ['Estudar Java', 'Praticar lógica', 'Revisar código'].forEach((task, index) => {
        const row = node('div', 'phone-task');
        row.append(node('span', 'task-check' + (index === 0 ? ' checked' : ''), index === 0 ? '✓' : ''), node('span', '', task));
        mock.append(row);
      });
      graphic.append(mock);
    } else {
      graphic.append(node('span', 'generic-mark', (projeto.titulo || 'Projeto').slice(0, 1).toUpperCase()), node('span', 'generic-caption', projeto.categoriaNome || 'Desenvolvimento'));
    }
    visual.append(graphic, node('span', 'visual-bottom', 'DIAGRAMA ILUSTRATIVO / NÃO É UMA CAPTURA DO APP'));
    return visual;
  }
  window.PortfolioUI = { node, validUrl, externalLink, createProjectArt };

  // Tema persistente, sem alterar a legibilidade quando o storage estiver indisponível.
  let storedTheme = null;
  try { storedTheme = localStorage.getItem('carbon-studio-theme'); } catch {}
  const theme = storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : 'dark';
  document.documentElement.dataset.theme = theme;
  function syncTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    $$('[data-tema]').forEach(button => {
      button.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
      button.title = dark ? 'Ativar tema claro' : 'Ativar tema escuro';
      const icon = $('[data-tema-icone]', button);
      if (icon) icon.textContent = dark ? '☀' : '☾';
      else button.textContent = dark ? '☀' : '☾';
    });
    $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#101014' : '#F7F5F1');
  }
  syncTheme();
  $$('[data-tema]').forEach(button => button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('carbon-studio-theme', next); } catch {}
    syncTheme();
  }));

  // Menu móvel: estado consistente e fechamento por Escape, link ou clique externo.
  const menuButton = $('[data-menu]');
  const mobileMenu = $('#navegacao-mobile');
  function closeMenu() {
    if (!menuButton || !mobileMenu) return;
    mobileMenu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    const glyph = $('.menu-glyph', menuButton);
    if (glyph) glyph.textContent = '☰'; else menuButton.textContent = '☰';
  }
  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      mobileMenu.hidden = open;
      menuButton.setAttribute('aria-expanded', String(!open));
      menuButton.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
      const glyph = $('.menu-glyph', menuButton);
      if (glyph) glyph.textContent = open ? '☰' : '✕'; else menuButton.textContent = open ? '☰' : '✕';
    });
    $$('a', mobileMenu).forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => {
      if (!mobileMenu.hidden && !mobileMenu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.matchMedia?.('(min-width: 861px)').addEventListener?.('change', event => { if (event.matches) closeMenu(); });
  }

  setText('#ano-atual', new Date().getFullYear());
  setText('[data-disponibilidade]', dados.pessoa.disponibilidade);
  setText('[data-resumo]', dados.pessoa.resumo);
  setText('[data-frase]', dados.pessoa.frase);
  $$('[data-local]').forEach(el => { el.textContent = dados.pessoa.local || 'Brasil'; });
  $$('[data-curriculo]').forEach(a => {
    if (dados.pessoa.curriculo) a.href = dados.pessoa.curriculo;
    else a.hidden = true;
  });

  // Cartões e filtros construídos a partir do conteúdo cadastrado. Não há categorias vazias.
  const projectsRoot = $('#lista-projetos');
  if (projectsRoot) {
    const toolbar = $('#filtros-projetos');
    const counter = $('#contador-projetos');
    const projects = [...dados.projetos].sort((a, b) => Number(!!b.destaque) - Number(!!a.destaque));
    const categories = [{ key: 'todos', label: 'Todos' }];
    projects.forEach(p => {
      if (!categories.some(c => c.key === p.categoria)) categories.push({ key: p.categoria, label: p.categoriaNome || p.categoria || 'Outros' });
    });
    let selected = 'todos';
    categories.forEach(category => {
      const button = node('button', 'filter-button', category.label);
      button.type = 'button';
      button.dataset.filter = category.key;
      button.setAttribute('aria-pressed', String(selected === category.key));
      button.addEventListener('click', () => { selected = category.key; renderProjects(); });
      toolbar?.append(button);
    });
    function renderProjects() {
      const filtered = projects.filter(p => selected === 'todos' || p.categoria === selected);
      projectsRoot.replaceChildren();
      filtered.forEach(p => {
        const article = node('article', 'project-card' + (p.destaque && selected === 'todos' ? ' is-featured' : ''));
        const a = node('a', 'project-link');
        a.href = './projeto.html?slug=' + encodeURIComponent(p.slug);
        a.setAttribute('aria-label', 'Abrir projeto: ' + p.titulo);
        const body = node('div', 'project-body');
        const topline = node('div', 'project-topline');
        topline.append(node('span', '', p.categoriaNome || 'Projeto'), node('span', 'project-status', p.status || p.tipo || 'Estudo'));
        const title = node('h3', '', p.titulo);
        const desc = node('p', 'project-description', p.resumo);
        const bottom = node('div', 'project-bottom');
        const stack = node('div', 'project-stack');
        (p.stack || []).slice(0, 4).forEach(t => stack.append(node('span', '', t)));
        bottom.append(stack, node('span', 'project-open', 'Explorar ↗'));
        body.append(topline, title, desc, bottom);
        a.append(createProjectArt(p), body);
        article.append(a);
        projectsRoot.append(article);
      });
      if (!filtered.length) projectsRoot.append(node('p', 'empty-projects', 'Nenhum projeto nesta categoria, por enquanto.'));
      if (counter) counter.textContent = String(filtered.length).padStart(2, '0') + ' / ' + String(projects.length).padStart(2, '0') + ' PROJETOS';
      $$('[data-filter]', toolbar || document).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === selected)));
    }
    renderProjects();
  }

  // Projeto futuro: separado dos trabalhos existentes, com estado explícito.
  const next = dados.proximoProjeto;
  if (next) {
    const nextTitle = $('[data-proximo-nome]');
    if (nextTitle) { nextTitle.textContent = next.nome || 'Próximo projeto'; nextTitle.append(node('span', 'accent', '.')); }
    setText('[data-proximo-titulo]', next.titulo);
    setText('[data-proximo-descricao]', next.descricao);
    setText('[data-proximo-estado]', next.estado?.toUpperCase());
    const stack = $('#proximo-stack');
    (next.stackPrevista || []).forEach(s => stack?.append(node('span', '', s)));
    const plan = $('#proximo-etapas');
    (next.etapas || []).forEach((s, index) => {
      const item = node('li');
      item.append(node('span', '', String(index + 1).padStart(2,'0')), node('strong', '', s));
      plan?.append(item);
    });
  } else $('#proximo-projeto')?.remove();

  // Experiência.
  const experienceRoot = $('#lista-experiencia');
  (dados.experiencia || []).forEach(exp => {
    if (!experienceRoot) return;
    const item = node('article', 'experience-item');
    item.append(node('p', 'experience-date', exp.periodo));
    const main = node('div', 'experience-main');
    main.append(node('h3', '', exp.cargo), node('p', 'experience-place', [exp.empresa,exp.local].filter(Boolean).join(' · ')), node('p', 'experience-description', exp.descricao));
    const list = node('ul', 'experience-points');
    (exp.pontos || []).forEach(point => list.append(node('li', '', point)));
    item.append(main, list);
    experienceRoot.append(item);
  });

  const bio = $('#biografia');
  (dados.pessoa.bio || []).forEach(paragraph => bio?.append(node('p', '', paragraph)));
  setText('[data-curso]', dados.formacao?.curso);
  setText('[data-formacao-instituicao]', dados.formacao?.instituicao);
  setText('[data-formacao-tipo]', dados.formacao?.tipo);
  setText('[data-formacao-periodo]', dados.formacao?.periodo);
  setText('[data-formacao-detalhe]', dados.formacao?.detalhe);
  const skillRoot = $('#lista-habilidades');
  (dados.habilidades || []).forEach(group => {
    const section = node('div', 'skill-row');
    section.append(node('h3', '', group.titulo));
    const values = node('p', '', (group.itens || []).join(' · '));
    section.append(values);
    skillRoot?.append(section);
  });

  const contactRoot = $('#contato-links');
  const email = dados.pessoa.email;
  if (contactRoot) {
    if (typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const a = node('a', 'contact-primary');
      a.href = 'mailto:' + email;
      a.append(node('span', '', 'Enviar um e-mail'), node('span', '', '↗'));
      contactRoot.append(a);
    }
    const socials = node('div', 'contact-social');
    if (validUrl(dados.pessoa.github)) socials.append(externalLink('GitHub ↗', dados.pessoa.github));
    if (validUrl(dados.pessoa.linkedin)) socials.append(externalLink('LinkedIn ↗', dados.pessoa.linkedin));
    if (socials.childElementCount) contactRoot.append(socials);
    if (!contactRoot.childElementCount) contactRoot.append(node('p', '', 'Meus contatos estão sendo atualizados.'));
  }
})();
