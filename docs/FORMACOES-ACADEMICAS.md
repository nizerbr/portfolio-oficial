# Formações acadêmicas — conteúdo e atualização

A seção **Formações acadêmicas** fica disponível em `#formacoes`, como a sexta entrada do menu Split Navigation. A seção usa o layout **Academic Timeline 3D**: linha de progresso, dois cartões horizontais e ícones compactos. Os cartões são montados a partir de `formacoes` em `data/conteudo.js`, sem alterar o HTML.

## Informações cadastradas

- **UniCesumar:** Análise e Desenvolvimento de Sistemas (tecnólogo EAD), período informado de **fevereiro de 2024 a dezembro de 2026**, com **conclusão prevista**.
- **Faculdade Impacta:** Sistemas de Informação (bacharelado EAD), **início previsto para fevereiro de 2027**. Não apresentar como curso iniciado ou concluído até a confirmação.

## Como atualizar

Edite o array `formacoes` em `data/conteudo.js`. Os campos são: `instituicao`, `curso`, `tipo`, `periodo`, `situacao`, `arte`, `arteAlt` e `site`. A URL do site deve ser HTTPS. A pasta de imagens é `assets/img/formacoes`.

As artes WebP menores (`*-icon-3d.webp`) do portfólio são **representações 3D estilizadas**, criadas anteriormente a pedido do autor e inspiradas nas marcas das instituições. Não são arquivos vetoriais oficiais nem substituem identidades visuais institucionais. A página inclui links para os sites oficiais dos cursos/instituições.

Referências oficiais consultadas:
- [UniCesumar — identidade institucional](https://www.unicesumar.edu.br/cursos/graduacao/tecnologo-em-analise-e-desenvolvimento-de-sistemas/ead/)
- [Impacta — graduação em Sistemas de Informação EAD](https://www.impacta.edu.br/graduacoes/sistemas-de-informacao-ead)
- [Impacta — graduações, turma de fevereiro de 2027](https://www.impacta.edu.br/graduacao/)

## Verificação

Execute `python tests/testar_formacoes.py` para validar o menu, as duas formações, seus links, a navegação por teclado, as imagens e a responsividade. A edição foi feita em uma branch separada da `main`.

## Versão visual atual (v3.3)

A seção anterior com banners grandes foi substituída pelo modelo aprovado em conversa: linha de tempo em laranja e roxo, dois cartões horizontais, ícones pequenos, datas visíveis e selo de conclusão prevista. A entrada da Impacta mostra explicitamente **início previsto em fevereiro de 2027**. O layout usa CSS responsivo, mantém navegação por hash/zoom e dispensa bibliotecas JavaScript adicionais.
