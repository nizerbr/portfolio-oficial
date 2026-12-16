/* Detalhes gerados a partir de data/conteudo.js; um único modelo para todos os projetos. */
(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const ui = window.PortfolioUI;
  const main = document.getElementById('conteudo');
  if (!data?.projetos || !ui || !main) return;
  const {node, validUrl, externalLink, createProjectArt} = ui;
  const slug = new URLSearchParams(window.location.search).get('slug');
  const project = data.projetos.find(p => p.slug === slug);
  if (!project) {
    const section = node('section', 'detail-error');
    section.append(node('p', 'section-kicker', 'PROJETO NÃO ENCONTRADO'), node('h1', '', 'Este projeto não está aqui.'), node('p', '', 'O endereço pode estar incorreto ou o projeto pode ter sido movido.'));
    const a = node('a', 'button button-dark', 'Voltar aos projetos ↗');
    a.href = './index.html#projetos';
    section.append(a);
    main.replaceChildren(section);
    document.title = 'Projeto não encontrado — Nicolas Rodrigues';
    return;
  }
  document.title = project.titulo + ' — Nicolas Rodrigues';
  const back = node('a', 'detail-back', '← Voltar aos projetos');
  back.href = './index.html#projetos';
  const header = node('header', 'detail-header');
  const headerCopy = node('div', 'detail-header-copy');
  headerCopy.append(node('p', 'section-kicker', (project.categoriaNome || 'Projeto').toUpperCase() + '  /  ' + (project.tipo || 'Estudo').toUpperCase()), node('h1', '', project.titulo), node('p', 'detail-summary', project.resumo));
  const badge = node('p', 'detail-status', project.status || 'Projeto de estudo');
  headerCopy.append(badge);
  const artwork = createProjectArt(project);
  artwork.classList.add('detail-art');
  header.append(headerCopy, artwork);
  const facts = node('div', 'detail-facts');
  const makeFact = (label, value) => {
    const f = node('div');
    f.append(node('span', '', label), node('strong', '', value));
    facts.append(f);
  };
  makeFact('TIPO', project.tipo || 'Estudo');
  makeFact('ÁREA', project.categoriaNome || 'Desenvolvimento');
  makeFact('TECNOLOGIAS', (project.stack || []).join(' · ') || 'Em definição');
  const content = node('div', 'detail-layout');
  const sidebar = node('aside', 'detail-sidebar');
  sidebar.append(node('p', 'tiny-label', 'FICHA DO PROJETO'), node('p', '', 'Documentação de um trabalho de estudo. Links para código e demonstração são incluídos quando publicados.'));
  const links = node('div', 'detail-links');
  if (validUrl(project.repositorio)) links.append(externalLink('Ver repositório ↗', project.repositorio, 'button button-dark'));
  if (validUrl(project.demonstracao)) links.append(externalLink('Abrir demonstração ↗', project.demonstracao, 'text-link'));
  if (!links.childElementCount) links.append(node('p', 'detail-unpublished', 'Código e demonstração ainda não estão disponíveis publicamente.'));
  sidebar.append(links);
  const sections = node('div', 'detail-sections');
  function addSection(number, title, value, isList = false) {
    if (!value || (Array.isArray(value) && !value.length)) return;
    const section = node('section', 'detail-section');
    section.append(node('span', 'detail-section-number', number), node('h2', '', title));
    if (isList) {
      const list = node('ul');
      value.forEach(point => list.append(node('li', '', point)));
      section.append(list);
    } else section.append(node('p', '', value));
    sections.append(section);
  }
  addSection('01', 'O desafio', project.desafio);
  addSection('02', 'Implementação', project.implementacao, true);
  addSection('03', 'Aprendizados', project.aprendizados, true);
  addSection('04', 'O que vem depois', project.proximosPassos, true);
  if (Array.isArray(project.imagens) && project.imagens.length) {
    const section = node('section', 'detail-section detail-gallery');
    section.append(node('span', 'detail-section-number', '05'), node('h2', '', 'Registros visuais'));
    const gallery = node('div', 'detail-images');
    project.imagens.forEach(image => {
      if (!image.arquivo || !image.alt) return;
      const figure = node('figure');
      const img = node('img');
      img.src = image.arquivo;
      img.alt = image.alt;
      img.loading = 'lazy'; img.decoding = 'async';
      figure.append(img);
      if (image.legenda) figure.append(node('figcaption', '', image.legenda));
      gallery.append(figure);
    });
    if (gallery.childElementCount) { section.append(gallery); sections.append(section); }
  }
  content.append(sidebar, sections);
  const bottom = node('nav', 'detail-bottom');
  bottom.setAttribute('aria-label', 'Mais projetos');
  const all = node('a', 'text-link', '← Todos os projetos');
  all.href = './index.html#projetos';
  bottom.append(all);
  const index = data.projetos.indexOf(project);
  const next = data.projetos[(index + 1) % data.projetos.length];
  if (next && next !== project) {
    const nextLink = node('a', 'text-link', 'Próximo: ' + next.titulo + ' ↗');
    nextLink.href = './projeto.html?slug=' + encodeURIComponent(next.slug);
    bottom.append(nextLink);
  }
  main.replaceChildren(back, header, facts, content, bottom);

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const targets = Array.from(main.querySelectorAll('.detail-header, .detail-facts, .detail-sidebar, .detail-section, .detail-bottom'));
  if (!reduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    const vh = window.innerHeight || document.documentElement.clientHeight || 900;
    targets.forEach((el, index) => {
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--reveal-delay', Math.min(index * 55, 220) + 'ms');
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.top < vh - 20 && rect.bottom > 0) el.classList.add('is-revealed');
      else observer.observe(el);
    });
  }
})();
