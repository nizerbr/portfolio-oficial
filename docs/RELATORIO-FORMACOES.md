# Testes — Formações acadêmicas v3.2

## Escopo

Inclui navegação do sexto destino `#formacoes`, dois cartões acadêmicos, datas, status de ingresso previsto, artes WebP, links para instituições, visual responsivo, menu de volta, atalhos de teclado, zoom, alternância de temas e renderização com movimento reduzido.

## Resultados de validação local

- **104/104** verificações específicas de Formações acadêmicas — `python tests/testar_formacoes.py`.
- **102/102** verificações gerais da navegação e das páginas, incluindo a sexta opção — `python tests/testar_v3.py`.
- **78/78** verificações regressivas do Split Navigation — `python tests/testar_split_navigation.py` (executado após inclusão da sexta rota, antes do link auxiliar em Sobre mim).
- **31** caminhos, âncoras, arquivos e slugs verificados sem problemas — `python tests/verificar_links.py`.
- `node --check` de `assets/js/portal.js` e `data/conteudo.js`: sem erros de sintaxe.

Foram verificadas as larguras de **320, 360, 390, 768, 1024, 1440 e 1920 px**. As capturas estão em `docs/previews/formacoes-*.png`.

## Limites dos testes

A sandbox do navegador não permite servir uma URL local pelo HTTP. Para os testes com Playwright, HTML, CSS e JavaScript originais foram injetados em memória; as artes locais foram carregadas dos mesmos arquivos codificados como `data:` apenas no cenário de teste. Os caminhos relativos foram auditados separadamente. Os links HTTPS externos apontam para páginas oficiais pesquisadas, mas o clique de produção ainda deve ser conferido após o deploy.

## Nota sobre imagens

As ilustrações 3D são artes estilizadas derivadas do material visual previamente gerado para o autor; não são arquivos oficiais de marca fornecidos pelas instituições.
