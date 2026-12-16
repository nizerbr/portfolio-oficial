/* Página interna de perfil "Sobre mim" — abas acessíveis, hidratação segura e tema. */
(() => {
  'use strict';

  const data = window.PORTFOLIO;
  const root = document.documentElement;
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const node = (tag, cls = '', value) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (value !== undefined && value !== null) el.textContent = String(value);
    return el;
  };

  const text = (selector, value) => {
    const el = $(selector);
    if (el && value !== undefined && value !== null) el.textContent = String(value);
  };

  const httpsURL = value => typeof value === 'string' && /^https:\/\/[\w.-]+(?:[:/]|$)/i.test(value);
  const safeResumePath = /^\.\/assets\/docs\/[a-zA-Z0-9_.-]+\.pdf$/;
  const safeLogoPath = /^\.\/assets\/img\/formacoes\/[a-z0-9-]+\.(webp|png|svg)$/i;
  const safeSlug = /^[a-z0-9-]+$/i;

  function syncTheme() {
    const dark = root.dataset.theme !== 'light';
    const button = $('[data-theme-toggle]');
    if (button) {
      button.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
      button.title = dark ? 'Ativar tema claro' : 'Ativar tema escuro';
    }
    const symbol = $('.theme-symbol');
    if (symbol) symbol.textContent = dark ? '☀' : '☾';
    $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0d0e11' : '#f5f3ef');
  }

  syncTheme();
  $('[data-theme-toggle]')?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('carbon-studio-theme', root.dataset.theme); } catch (_) {}
    syncTheme();
  });

  function svgNode(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    return el;
  }

  function calendarIcon() {
    const icon = svgNode('svg', {
      viewBox: '0 0 24 24',
      width: '15',
      height: '15',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.8',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    });
    icon.append(
      svgNode('rect', { x: '3', y: '5', width: '18', height: '16', rx: '2' }),
      svgNode('path', { d: 'M16 3v4 M8 3v4 M3 10h18' })
    );
    return icon;
  }

  function techIcon(name) {
    const icon = svgNode('svg', {
      class: 'tech-icon-svg',
      viewBox: '0 0 24 24',
      width: '20',
      height: '20',
      fill: 'none',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    });

    const shapes = {
      java: [
        ['path', { d: 'M5.5 10.5h9.5v4.5a4.5 4.5 0 0 1-4.5 4.5h-.5a4.5 4.5 0 0 1-4.5-4.5v-4.5z', stroke: 'currentColor', 'stroke-width': '1.6' }],
        ['path', { d: 'M15 11.5h2a2.2 2.2 0 0 1 0 4.4h-2', stroke: 'currentColor', 'stroke-width': '1.6' }],
        ['path', { d: 'M4.5 21h12', stroke: 'var(--purple)', 'stroke-width': '1.5' }],
        ['path', { d: 'M8.5 7.5c-.6-1.1.6-2 0-3.2 M12 7.5c-.6-1.1.6-2 0-3.2', stroke: 'var(--orange)', 'stroke-width': '1.6' }]
      ],
      poo: [
        ['rect', { x: '3.5', y: '3.5', width: '10', height: '7', rx: '1.6', stroke: 'currentColor', 'stroke-width': '1.55' }],
        ['line', { x1: '3.5', y1: '6.5', x2: '13.5', y2: '6.5', stroke: 'currentColor', 'stroke-width': '1.3' }],
        ['path', { d: 'M8.5 10.5l-1.5 2.2h3z M8.5 12.7v4.5h2.5', stroke: 'var(--orange)', 'stroke-width': '1.55' }],
        ['rect', { x: '11', y: '14', width: '9.5', height: '6.5', rx: '1.6', stroke: 'var(--purple)', 'stroke-width': '1.55' }]
      ],
      logica: [
        ['path', { d: 'M12 3.5l4 3.5-4 3.5-4-3.5z', stroke: 'var(--orange)', 'stroke-width': '1.6' }],
        ['path', { d: 'M8 7H6v7.5 M16 7h2v7.5', stroke: 'currentColor', 'stroke-width': '1.55' }],
        ['rect', { x: '3.5', y: '14.5', width: '5', height: '5', rx: '1.2', stroke: 'var(--purple)', 'stroke-width': '1.55' }],
        ['circle', { cx: '18', cy: '17', r: '2.5', stroke: 'var(--purple)', 'stroke-width': '1.55' }]
      ],
      html: [
        ['path', { d: 'M4.5 4h15l-1.3 13.4L12 20l-6.2-2.6z', stroke: 'currentColor', 'stroke-width': '1.55' }],
        ['path', { d: 'M9.5 9.2L7 11.7l2.5 2.5 M14.5 9.2l2.5 2.5-2.5 2.5', stroke: 'var(--orange)', 'stroke-width': '1.6' }],
        ['line', { x1: '12.9', y1: '8.7', x2: '11.1', y2: '14.7', stroke: 'var(--purple)', 'stroke-width': '1.5' }]
      ],
      css: [
        ['path', { d: 'M4.5 4h15l-1.3 13.4L12 20l-6.2-2.6z', stroke: 'currentColor', 'stroke-width': '1.55' }],
        ['path', { d: 'M9.8 8.3c-1.1 0-1.3.6-1.3 1.5v.8c0 .6-.4 1-.9 1.1.5.1.9.5.9 1.1v.8c0 .9.2 1.5 1.3 1.5', stroke: 'var(--purple)', 'stroke-width': '1.55' }],
        ['path', { d: 'M14.2 8.3c1.1 0 1.3.6 1.3 1.5v.8c0 .6.4 1 .9 1.1-.5.1-.9.5-.9 1.1v.8c0 .9-.2 1.5-1.3 1.5', stroke: 'var(--orange)', 'stroke-width': '1.55' }]
      ],
      javascript: [
        ['rect', { x: '3.5', y: '3.5', width: '17', height: '17', rx: '3', stroke: 'currentColor', 'stroke-width': '1.6' }],
        ['path', { d: 'M10.5 9.5v5.3c0 1.2-.6 1.8-1.6 1.8-.7 0-1.2-.3-1.6-.8', stroke: 'var(--orange)', 'stroke-width': '1.7' }],
        ['path', { d: 'M16.7 10.6c-.4-.7-1.1-1.1-1.9-1.1-1 0-1.7.6-1.7 1.4 0 2 3.8 1.3 3.8 3.6 0 1-.8 1.8-2 1.8-1 0-1.8-.4-2.2-1.1', stroke: 'var(--purple)', 'stroke-width': '1.65' }]
      ],
      dom: [
        ['rect', { x: '9', y: '3.5', width: '6', height: '4.5', rx: '1.2', stroke: 'var(--orange)', 'stroke-width': '1.6' }],
        ['path', { d: 'M12 8v4 M5.5 12h13 M5.5 12v3.5 M12 12v3.5 M18.5 12v3.5', stroke: 'currentColor', 'stroke-width': '1.5' }],
        ['rect', { x: '3.2', y: '15.5', width: '4.6', height: '4.2', rx: '1', stroke: 'var(--purple)', 'stroke-width': '1.5' }],
        ['rect', { x: '9.7', y: '15.5', width: '4.6', height: '4.2', rx: '1', stroke: 'currentColor', 'stroke-width': '1.5' }],
        ['rect', { x: '16.2', y: '15.5', width: '4.6', height: '4.2', rx: '1', stroke: 'var(--purple)', 'stroke-width': '1.5' }]
      ],
      sql: [
        ['rect', { x: '2.5', y: '3.5', width: '14', height: '12.5', rx: '2.2', stroke: 'currentColor', 'stroke-width': '1.6' }],
        ['path', { d: 'M5.5 7.6l2.4 2.2-2.4 2.2 M9.3 12h3', stroke: 'var(--orange)', 'stroke-width': '1.7' }],
        ['path', { d: 'M14.5 13.5v5.1c0 .9 1.57 1.6 3.5 1.6s3.5-.7 3.5-1.6v-5.1', fill: 'var(--panel)', stroke: 'var(--purple)', 'stroke-width': '1.5' }],
        ['ellipse', { cx: '18', cy: '13.5', rx: '3.5', ry: '1.6', fill: 'var(--panel)', stroke: 'var(--purple)', 'stroke-width': '1.5' }],
        ['path', { d: 'M14.5 16.1c0 .9 1.57 1.6 3.5 1.6s3.5-.7 3.5-1.6', stroke: 'var(--purple)', 'stroke-width': '1.3' }]
      ],
      mysql: [
        ['path', { d: 'M10.4 7.7c.8-1.5 2-2.5 3.3-2.9-.4 1.2-.2 2.4.4 3.4', stroke: 'var(--orange)', 'stroke-width': '1.6' }],
        ['path', { d: 'M19.5 17.5c-1.8-.4-2.8-1.5-3.3-3.1-.4-1.3-.9-2.8-2.3-4.1-1.6-1.5-4.1-2-6.2-1.2-1.4.5-2.4 1.5-3.1 2.7-.3.5.1 1.1.7.9 1.2-.4 2.4-.3 3.4.3-.7.8-1.1 1.8-.8 2.9.2.7 1 .8 1.4.2.5-.8 1.2-1.3 2.1-1.4 1.3-.1 2.3.7 3.1 1.8.8 1.1 1.7 2.1 3.3 2.3.8.1 1.4-.5 1.7-1.3z', stroke: 'currentColor', 'stroke-width': '1.55' }],
        ['circle', { cx: '7.4', cy: '10.6', r: '.85', fill: 'var(--purple)' }],
        ['path', { d: 'M4.5 19.5c3-.9 5.5-.6 8 0', stroke: 'var(--purple)', 'stroke-width': '1.4' }]
      ],
      git: [
        ['line', { x1: '7', y1: '6.5', x2: '7', y2: '17.5', stroke: 'currentColor', 'stroke-width': '1.7' }],
        ['path', { d: 'M7 15.5c0-3.2 4-3.5 7.2-4.6 1.6-.6 2.8-1.5 2.8-3.4', stroke: 'var(--orange)', 'stroke-width': '1.7' }],
        ['circle', { cx: '7', cy: '5.5', r: '2.2', fill: 'var(--panel)', stroke: 'currentColor', 'stroke-width': '1.7' }],
        ['circle', { cx: '7', cy: '18.5', r: '2.2', fill: 'var(--panel)', stroke: 'currentColor', 'stroke-width': '1.7' }],
        ['circle', { cx: '17', cy: '6.5', r: '2.2', fill: 'var(--panel)', stroke: 'var(--orange)', 'stroke-width': '1.7' }],
        ['circle', { cx: '17', cy: '6.5', r: '.8', fill: 'var(--purple)' }]
      ],
      linux: [
        ['path', { d: 'M12 3.2c-2.5 0-4.1 1.8-4.1 4.4 0 1.4-.5 2.5-1.4 4.1-.8 1.4-1.1 3-.6 4.4.5 1.4 1.8 2.3 3.4 2.5h5.4c1.6-.2 2.9-1.1 3.4-2.5.5-1.4.2-3-.6-4.4-.9-1.6-1.4-2.7-1.4-4.1 0-2.6-1.6-4.4-4.1-4.4z', stroke: 'currentColor', 'stroke-width': '1.55' }],
        ['path', { d: 'M9.1 17.8c-.4-1.9.4-4.4 1.5-5.6.8-.9 2-.9 2.8 0 1.1 1.2 1.9 3.7 1.5 5.6', stroke: 'var(--purple)', 'stroke-width': '1.35' }],
        ['circle', { cx: '10.4', cy: '6.9', r: '.75', fill: 'currentColor' }],
        ['circle', { cx: '13.6', cy: '6.9', r: '.75', fill: 'currentColor' }],
        ['path', { d: 'M10.4 8.9l1.6 1.2 1.6-1.2 M7.4 20h3.1 M13.5 20h3.1', stroke: 'var(--orange)', 'stroke-width': '1.7' }]
      ],
      docker: [
        ['rect', { x: '5.2', y: '10', width: '2.6', height: '2.3', rx: '.4', stroke: 'var(--purple)', 'stroke-width': '1.4' }],
        ['rect', { x: '8.7', y: '10', width: '2.6', height: '2.3', rx: '.4', stroke: 'var(--purple)', 'stroke-width': '1.4' }],
        ['rect', { x: '12.2', y: '10', width: '2.6', height: '2.3', rx: '.4', stroke: 'var(--purple)', 'stroke-width': '1.4' }],
        ['rect', { x: '7', y: '6.7', width: '2.6', height: '2.3', rx: '.4', stroke: 'var(--orange)', 'stroke-width': '1.4' }],
        ['rect', { x: '10.5', y: '6.7', width: '2.6', height: '2.3', rx: '.4', stroke: 'var(--orange)', 'stroke-width': '1.4' }],
        ['path', { d: 'M3 13.7h15.2c1.2 0 2.3-.7 2.8-1.8.4-.9.2-1.8-.3-2.4-.9.4-1.6 1.1-1.9 2-.5-.4-1.1-.6-1.8-.5H3c-.2 3.8 2.3 6.7 6.8 6.7 4.4 0 7.6-2 9-4.5', stroke: 'currentColor', 'stroke-width': '1.55' }],
        ['circle', { cx: '6.2', cy: '15.4', r: '.75', fill: 'var(--orange)' }]
      ],
      intellij: [
        ['rect', { x: '3.5', y: '3.5', width: '17', height: '17', rx: '3', stroke: 'currentColor', 'stroke-width': '1.6' }],
        ['path', { d: 'M7.5 7.5h3 M9 7.5v5.5 M7.5 13h3', stroke: 'currentColor', 'stroke-width': '1.5' }],
        ['path', { d: 'M13 7.5h3 M14.8 7.5v4.2c0 1-.6 1.5-1.5 1.5-.6 0-1-.2-1.3-.6', stroke: 'var(--purple)', 'stroke-width': '1.5' }],
        ['line', { x1: '6.8', y1: '16.8', x2: '12.2', y2: '16.8', stroke: 'var(--orange)', 'stroke-width': '1.8' }]
      ],
      vscode: [
        ['path', { d: 'M16.5 4.2l3.8 1.8v12l-3.8 1.8V4.2z', stroke: 'var(--purple)', 'stroke-width': '1.6' }],
        ['path', { d: 'M16.5 5.5L4.5 16l2.1 1.6 9.9-7.4', stroke: 'currentColor', 'stroke-width': '1.6' }],
        ['path', { d: 'M16.5 18.5L4.5 8l2.1-1.6 9.9 7.4', stroke: 'var(--orange)', 'stroke-width': '1.6' }]
      ]
    };

    const list = shapes[name] || [
      ['rect', { x: '4', y: '4', width: '16', height: '16', rx: '3', stroke: 'currentColor', 'stroke-width': '1.6' }],
      ['circle', { cx: '12', cy: '12', r: '3', stroke: 'var(--orange)', 'stroke-width': '1.6' }]
    ];
    list.forEach(([tag, attrs]) => icon.append(svgNode(tag, attrs)));
    return icon;
  }

  function buildLogoImg(src, extraCls, alt) {
    const img = document.createElement('img');
    img.className = ('edu-logo-img ' + extraCls).trim();
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
  }

  function createProfileLink(label, href, external = false) {
    const link = node('a', 'profile-link-btn');
    link.href = href;
    if (external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    const arrow = node('span', '', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(node('span', '', label), arrow);
    return link;
  }

  function bindSpotlight(cards) {
    if (!cards.length) return;
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    cards.forEach(card => {
      if (!card || card.dataset.spotlightBound === '1') return;
      card.dataset.spotlightBound = '1';
      let raf = 0;
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const mx = (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + '%';
        const my = (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + '%';
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.setProperty('--mx', mx);
          card.style.setProperty('--my', my);
          raf = 0;
        });
      });
    });
  }

  const SOBRE_REVEAL_SELECTOR = '.overview-story, .profile-card, .edu-card, .skill-category-card, .exp-profile-card, .printops-note';
  const sobreObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          sobreObserver.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    : null;

  function observeReveals(container, selector = SOBRE_REVEAL_SELECTOR) {
    if (!container) return;
    const targets = selector ? $$(selector, container) : [container];
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sobreObserver) {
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
        sobreObserver.observe(el);
      }
    });
  }

  function bindCardDepth(cards) {
    if (!cards.length) return;
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    cards.forEach(card => {
      let raf = 0;
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rx = ((0.5 - py) * 4.4).toFixed(2);
        const ry = ((px - 0.5) * 4.4).toFixed(2);
        const mx = (px * 100).toFixed(1) + '%';
        const my = (py * 100).toFixed(1) + '%';
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.setProperty('--rx', rx + 'deg');
          card.style.setProperty('--ry', ry + 'deg');
          card.style.setProperty('--mx', mx);
          card.style.setProperty('--my', my);
          raf = 0;
        });
      });
      card.addEventListener('pointerleave', () => {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  function hydrate() {
    text('#ano-atual', new Date().getFullYear());
    if (!data?.pessoa) return;

    const perfil = data.perfil || {};
    text('[data-profile-intro]', perfil.apresentacao || data.pessoa.resumo);
    text('[data-availability]', data.pessoa.disponibilidade);
    $$('[data-local]').forEach(el => { el.textContent = data.pessoa.local || 'Valinhos, SP'; });

    // 1. Visão geral
    const overviewRoot = $('#perfil-visao-geral');
    if (overviewRoot) {
      const paragraphs = Array.isArray(perfil.visaoGeral) && perfil.visaoGeral.length
        ? perfil.visaoGeral
        : (data.pessoa.bio || []);
      paragraphs.forEach(p => overviewRoot.append(node('p', '', p)));
    }

    const factsRoot = $('#perfil-fatos');
    if (factsRoot) {
      const currentCourse = (data.formacoes || [])[0];
      const facts = [
        ['LOCALIZAÇÃO', data.pessoa.local || 'Valinhos, SP'],
        ['OBJETIVO', perfil.objetivo || 'Estágio em desenvolvimento back-end'],
        ['FORMAÇÃO ATUAL', currentCourse ? `${currentCourse.instituicao} · ${currentCourse.curso}` : (data.formacao?.instituicao || '')],
        ['FOCO DE ESTUDO', perfil.foco || 'Java, orientação a objetos e SQL']
      ];
      facts.forEach(([label, val]) => {
        if (!val) return;
        const row = node('div');
        row.append(node('dt', '', label), node('dd', '', val));
        factsRoot.append(row);
      });
    }

    const linksRoot = $('#perfil-links');
    if (linksRoot) {
      linksRoot.append(createProfileLink('Explorar projetos', './index.html#projetos'));
      const resume = data.pessoa.curriculo || '';
      if (safeResumePath.test(resume)) {
        linksRoot.append(createProfileLink('Abrir currículo em PDF', resume, true));
      }
      linksRoot.append(createProfileLink('Ir para contato', './index.html#contato'));
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.pessoa.email || '')) {
        linksRoot.append(createProfileLink(data.pessoa.email, 'mailto:' + data.pessoa.email));
      }
      if (httpsURL(data.pessoa.github)) linksRoot.append(createProfileLink('GitHub', data.pessoa.github, true));
      if (httpsURL(data.pessoa.linkedin)) linksRoot.append(createProfileLink('LinkedIn', data.pessoa.linkedin, true));
    }

    // 2. Formação acadêmica
    const eduRoot = $('#perfil-formacoes');
    const eduCards = [];
    (data.formacoes || []).forEach((course, index) => {
      if (!eduRoot || !course.instituicao || !course.curso) return;
      const isCurrent = course.estado ? course.estado === 'atual' : index === 0;
      const card = node('article', 'edu-card ' + (isCurrent ? 'edu-card--current' : 'edu-card--planned'));
      const top = node('div', 'edu-card-top');
      const logoBox = node('div', 'edu-logo-box');
      const id = /^[a-z0-9-]+$/i.test(course.id || '') ? course.id.toLowerCase() : '';
      const idClass = id ? 'edu-logo--' + id : '';
      const altText = course.logoAlt || ('Logotipo oficial de ' + course.instituicao);
      const darkOk = safeLogoPath.test(course.logoEscuro || '');
      const lightOk = safeLogoPath.test(course.logoClaro || '');

      if (darkOk && lightOk && course.logoEscuro !== course.logoClaro) {
        logoBox.append(
          buildLogoImg(course.logoEscuro, 'edu-logo-img--dark ' + idClass, altText),
          buildLogoImg(course.logoClaro, 'edu-logo-img--light ' + idClass, altText)
        );
      } else if (darkOk) {
        const cls = [course.inverterNoClaro ? 'edu-logo-img--invert-light' : '', idClass].filter(Boolean).join(' ');
        logoBox.append(buildLogoImg(course.logoEscuro, cls, altText));
      } else {
        logoBox.append(node('span', 'edu-logo-fallback', course.instituicao));
      }
      top.append(logoBox);

      if (course.situacao) {
        const status = node('span', 'edu-status');
        const dot = node('span', 'edu-status-dot');
        dot.setAttribute('aria-hidden', 'true');
        status.append(dot, node('span', '', course.situacao));
        top.append(status);
      }

      const main = node('div', 'edu-card-main');
      const degreeText = (course.grau && course.modalidade) ? `${course.grau} · ${course.modalidade}` : (course.tipo || '');
      main.append(
        node('p', 'edu-degree', degreeText),
        node('h3', '', course.curso),
        node('p', 'edu-institution', course.instituicao)
      );

      const footer = node('div', 'edu-card-footer');
      const period = node('div', 'edu-period');
      const periodText = node('span');
      if (course.periodoLabel) periodText.append(node('span', 'edu-period-label', course.periodoLabel + ': '));
      periodText.append(document.createTextNode(course.periodo || ''));
      period.append(calendarIcon(), periodText);
      footer.append(period);

      if (httpsURL(course.site || '')) {
        const link = node('a', 'edu-official-link');
        link.href = course.site;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', 'Abrir informações oficiais de ' + course.curso + ' na ' + course.instituicao + ' em nova aba');
        const arrow = node('span', '', '↗');
        arrow.setAttribute('aria-hidden', 'true');
        link.append(document.createTextNode('Site oficial '), arrow);
        footer.append(link);
      }

      card.append(top, main, footer);
      eduRoot.append(card);
      eduCards.push(card);
    });
    bindCardDepth(eduCards);

    // 3. Habilidades e ferramentas
    const skillsRoot = $('#perfil-habilidades');
    if (skillsRoot) {
      const validSlugs = new Set((data.projetos || []).map(p => p.slug).filter(Boolean));
      const groups = Array.isArray(perfil.habilidadesPorUso) && perfil.habilidadesPorUso.length
        ? perfil.habilidadesPorUso
        : (data.habilidades || []);

      groups.forEach((group, idx) => {
        const accent = group.acento === 'purple' || (!group.acento && idx % 2 === 1) ? 'purple' : 'orange';
        const card = node('article', `skill-category-card skill-category-card--${accent}`);
        const head = node('div', 'skill-category-head');
        if (group.subtitulo) head.append(node('p', 'skill-category-kicker', group.subtitulo));
        head.append(node('h3', '', group.titulo || ''));
        card.append(head);

        if (group.layout === 'grade-icones' && Array.isArray(group.itensDetalhados) && group.itensDetalhados.length) {
          const grid = node('ul', 'tech-icon-grid');
          group.itensDetalhados.forEach(item => {
            const tile = node('li', 'tech-tile');
            const iconBox = node('span', 'tech-icon-box');
            iconBox.setAttribute('aria-hidden', 'true');
            iconBox.append(techIcon(item.icone));
            const copy = node('span', 'tech-tile-copy');
            copy.append(node('span', 'tech-tile-name', item.nome || ''));
            if (item.legenda) copy.append(node('span', 'tech-tile-sub', item.legenda));
            tile.append(iconBox, copy);
            grid.append(tile);
          });
          card.append(grid);
        } else if (Array.isArray(group.itens) && group.itens.length) {
          const tags = node('div', 'skill-tags');
          group.itens.forEach(item => tags.append(node('span', 'skill-tag', item)));
          card.append(tags);
        }

        if (Array.isArray(group.exemplos) && group.exemplos.length) {
          const examples = node('div', 'skill-examples');
          group.exemplos.forEach(ex => {
            const box = node('div', 'skill-example');
            box.append(node('p', '', ex.texto || ''));
            if (ex.projetoSlug && safeSlug.test(ex.projetoSlug) && validSlugs.has(ex.projetoSlug)) {
              const link = node('a', 'skill-project-link');
              link.href = './projeto.html?slug=' + encodeURIComponent(ex.projetoSlug);
              const arrow = node('span', '', '↗');
              arrow.setAttribute('aria-hidden', 'true');
              link.append(document.createTextNode((ex.projetoLabel || 'Ver projeto') + ' '), arrow);
              box.append(link);
            }
            examples.append(box);
          });
          card.append(examples);
        }

        skillsRoot.append(card);
      });
    }

    // 4. Experiência técnica
    const expRoot = $('#perfil-experiencia');
    if (expRoot) {
      const exp = (data.experiencia || [])[0];
      if (exp) {
        const card = node('article', 'exp-profile-card');
        const head = node('div', 'exp-profile-head');
        const titles = node('div');
        titles.append(
          node('h3', '', exp.cargo),
          node('p', 'exp-profile-meta', exp.empresa + (exp.local ? ' · ' + exp.local : ''))
        );
        head.append(titles);
        if (exp.periodo) head.append(node('span', 'exp-period-badge', exp.periodo));
        card.append(head);

        const summaryText = perfil.experienciaResumo || exp.descricao;
        if (summaryText) card.append(node('p', 'exp-profile-summary', summaryText));

        const actions = Array.isArray(perfil.acoesTecnicas) && perfil.acoesTecnicas.length
          ? perfil.acoesTecnicas
          : (exp.pontos || []).map((pt, i) => ({ titulo: `Atuação ${i + 1}`, descricao: pt }));

        if (actions.length) {
          const grid = node('div', 'exp-actions-grid');
          actions.forEach(action => {
            const item = node('div', 'exp-action-item');
            const title = node('p', 'exp-action-title');
            const mark = node('span', '', '↳');
            mark.setAttribute('aria-hidden', 'true');
            title.append(mark, document.createTextNode(action.titulo));
            item.append(title, node('p', '', action.descricao));
            grid.append(item);
          });
          card.append(grid);
        }
        expRoot.append(card);
      }

      const future = data.proximoProjeto;
      if (future) {
        const note = node('aside', 'printops-note');
        const top = node('div', 'printops-note-top');
        top.append(
          node('h3', '', `${future.nome || 'PrintOps'} — ideia de monitoramento`),
          node('span', 'printops-badge', future.estado || 'Em planejamento')
        );
        note.append(top);
        note.append(node('p', '', perfil.printOpsNota || future.descricao || ''));

        const foot = node('div', 'printops-foot');
        if (Array.isArray(future.stackPrevista) && future.stackPrevista.length) {
          const stack = node('div', 'printops-stack');
          future.stackPrevista.forEach(tech => stack.append(node('span', '', tech)));
          foot.append(stack);
        }
        const link = node('a', 'printops-link');
        link.href = './index.html#projetos';
        const arrow = node('span', '', '↗');
        arrow.setAttribute('aria-hidden', 'true');
        link.append(document.createTextNode('Ver roadmap em Projetos '), arrow);
        foot.append(link);
        note.append(foot);
        expRoot.append(note);
      }
    }

    bindSpotlight($$('.profile-card, .skill-category-card'));
  }

  function setupTabs() {
    const tablist = $('[role="tablist"]');
    const tabs = $$('[role="tab"]', tablist || document);
    if (!tablist || !tabs.length) return;

    const indicator = node('span', 'profile-tab-indicator');
    indicator.setAttribute('aria-hidden', 'true');
    tablist.append(indicator);
    tablist.classList.add('has-tab-indicator');

    const validTabs = new Set(tabs.map(t => t.dataset.tab));
    const aliases = {
      sobre: 'visao-geral',
      formacoes: 'formacao',
      'formacao-academica': 'formacao',
      skills: 'habilidades',
      exp: 'experiencia'
    };

    function resolveTab(raw) {
      const clean = (raw || '').replace(/^#/, '').toLowerCase();
      const mapped = aliases[clean] || clean;
      return validTabs.has(mapped) ? mapped : tabs[0].dataset.tab;
    }

    function positionIndicator(tab, { instant = false } = {}) {
      if (!tab) return;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const immediate = instant || reduced;
      indicator.classList.toggle('is-instant', immediate);
      indicator.style.width = tab.offsetWidth + 'px';
      indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
      if (immediate && !reduced) {
        requestAnimationFrame(() => indicator.classList.remove('is-instant'));
      }
    }

    let currentActiveTab = null;
    let isFirstActivation = true;

    function activateTab(tabId, { focus = false, updateHash = true } = {}) {
      const target = resolveTab(tabId);
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      let activeButton = null;
      let activePanel = null;

      tabs.forEach(tab => {
        const selected = tab.dataset.tab === target;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        const panel = document.getElementById(tab.getAttribute('aria-controls') || '');
        if (panel) panel.hidden = !selected;
        if (selected) {
          activeButton = tab;
          activePanel = panel;
        }
      });

      currentActiveTab = activeButton;
      if (activeButton) {
        positionIndicator(activeButton, { instant: isFirstActivation });
        isFirstActivation = false;
        activeButton.scrollIntoView?.({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest', inline: 'nearest' });
        if (focus) activeButton.focus();
      }
      if (activePanel) observeReveals(activePanel);

      if (updateHash && location.protocol !== 'about:') {
        try {
          history.replaceState(null, '', '#' + target);
        } catch (_) {}
      }
    }

    window.addEventListener('resize', () => {
      if (currentActiveTab) positionIndicator(currentActiveTab, { instant: true });
    });
    document.fonts?.ready?.then(() => {
      if (currentActiveTab) positionIndicator(currentActiveTab, { instant: true });
    });

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        activateTab(tab.dataset.tab);
      });
    });

    tablist.addEventListener('keydown', event => {
      const currentIndex = tabs.indexOf(document.activeElement);
      if (currentIndex === -1) return;

      let nextIndex = -1;
      if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activateTab(tabs[currentIndex].dataset.tab, { focus: true });
        return;
      }

      if (nextIndex !== -1) {
        event.preventDefault();
        activateTab(tabs[nextIndex].dataset.tab, { focus: true });
      }
    });

    window.addEventListener('hashchange', () => {
      if (location.hash === '#conteudo') return;
      activateTab(location.hash, { updateHash: false });
    });

    activateTab(location.hash || 'visao-geral', { updateHash: false });
  }

  hydrate();
  observeReveals($('.profile-hero'), '');
  setupTabs();
})();
