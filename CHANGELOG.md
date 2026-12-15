## v3.3 — Academic Timeline 3D

- Nova apresentação de Formação acadêmica baseada no layout escolhido: cartões horizontais ligados por linha do tempo.
- Ícones 3D institucionais compactos em vez de banners grandes.
- Preserva as datas informadas, o estado previsto da Faculdade Impacta e os links oficiais.
- Ajustes de responsividade, teclado e redução de movimento.

# Changelog

## 3.0.0 — Minimal Zoom Navigation (2026-12-13)

- Preservada a versão Fusion Studio como referência na branch `main`.
- Criada branch separada `feature/minimal-zoom-navigation`.
- Removido o painel lateral “Da prática para o código / Investigar, testar, resolver”.
- Nova página inicial com menu central, sem excesso de elementos no cabeçalho.
- Cinco seções independentes com zoom-in de entrada, zoom-out de retorno e fallback sem animações.
- Navegação com fragmentos de URL e compatibilidade com teclado, Esc e opção de reduzir movimentos.
- Cursor pixelado em SVG apenas para dispositivos com ponteiro preciso.
- Nova apresentação visual para projetos, experiência, formação, currículo e contato.
- Páginas individuais de projetos adaptadas para a mesma identidade.
- Correção do roteamento ao usar o link “Pular para o conteúdo”.
- Testes com Chromium/Playwright em memória e auditoria estática de caminhos/âncoras.

**A publicar:** os arquivos estão prontos como versão local, mas não foram enviados a um repositório remoto.

## v3.1.0 — Split Navigation (nova branch)

- Destaque editorial para Projetos, com quatro rotas compactas na lateral.
- Zoom de entrada/saída, filtros e páginas de projeto preservados.
- Breakpoints 320–1920px, foco por teclado e redução de movimento.
