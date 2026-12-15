# Revisão visual e funcional — Formação acadêmica v3.3

## Escopo

Apenas o tópico `#formacoes` foi redesenhado no estilo **Academic Timeline 3D**, conforme a referência fornecida pelo autor. O menu Split Navigation e o restante do portfólio mantêm as rotas e comportamentos anteriores.

## Resultado dos testes locais

- **118/118** — testes de Formação acadêmica (rotas, zoom, teclado, tema, imagem, datas, viewport e links).
- **78/78** — regressão do menu Split Navigation, incluindo os seis destinos e o retorno por Escape.
- **102/102** — regressão geral da v3, projetos e navegação.
- **31 verificações** — arquivos locais, âncoras e estrutura de links.
- JavaScript validado com `node --check`.

As páginas HTML/CSS/JS foram executadas no Chromium headless com carregamento em memória, já que o navegador automatizado do ambiente restringiu `file://` e `localhost`. Isso não equivale a um teste em domínio público. Imagens foram carregadas a partir dos bytes WebP do pacote.

## Verificação dos links acadêmicos

- UniCesumar ADS EAD: `https://www.unicesumar.edu.br/cursos/graduacao/tecnologo-em-analise-e-desenvolvimento-de-sistemas/ead/`
- Impacta Sistemas de Informação EAD: `https://www.impacta.edu.br/graduacoes/sistemas-de-informacao-ead`

Ambas as URLs oficiais foram abertas em consulta pública em 13/12/2026. Os links são do curso, não da secretaria acadêmica ou validação de matrícula.

## Restrições respeitadas

- UniCesumar: período informado de fevereiro/2024 a dezembro/2026, **conclusão prevista**.
- Impacta: Sistemas de Informação, **início previsto em fevereiro/2027**.
- Nenhuma conclusão, matrícula ou certificação futura foi inventada.
- Ícones são **estilizações 3D**, não arquivos oficiais das instituições.
- Preferência por menos movimento respeitada e âncoras/links navegáveis por teclado.
