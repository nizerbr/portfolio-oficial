# Nicolas Rodrigues — Portfolio v3 / Minimal Zoom

Nova versão do portfólio para candidaturas de estágio em desenvolvimento back-end. Feita a partir do projeto **Fusion Studio**, sem substituí-lo.

**Tecnologias:** HTML5, CSS3 e JavaScript puro. Nenhuma biblioteca ou sistema de build necessário.

## Como abrir

1. Extraia o ZIP.
2. Abra `index.html` no navegador.
3. Escolha uma das cinco opções centrais: **Projetos, Experiência, Sobre mim, Currículo ou Contato**.
4. Clique em **Voltar ao menu** ou pressione **Esc**. A transição é um zoom-out. Ao entrar em uma seção, ocorre um zoom-in sutil.
5. Os projetos usam `projeto.html?slug=...`, com páginas geradas automaticamente pelos dados.

Opcionalmente, inicie um servidor local:

```bash
python -m http.server 5500
```

Abra `http://localhost:5500/`.

## O que mudou na v3

- Remoção completa do painel **“Da prática para o código / Investigar, testar, resolver”** mostrado na captura.
- Capa simplificada: nome, objetivo profissional, menu central e disponibilidade. Sem navegação de seções no cabeçalho.
- Navegação por telas usando fragmentos de URL (`#projetos`, `#sobre` etc.). Cada endereço pode ser compartilhado.
- Zoom-in ao entrar e zoom-out ao voltar, com **View Transitions API** quando disponível, CSS como alternativa e animações desativadas se o visitante prefere movimento reduzido.
- Cursor SVG pixelado na versão para mouse; cursor nativo em dispositivos de toque. Foco visível e teclado preservados.
- Carbon preto/grafite, laranja de destaque, roxo em detalhes e leve textura de pixels. Layout responsivo.
- Os cartões dos projetos abrem as páginas originais. Links de GitHub e demonstração permanecem ocultos enquanto não forem confirmados.
- O tema claro/escuro continua disponível e é salvo pelo navegador.

## Projetos novos sem refazer o site

Edite **`data/conteudo.js`**. Acrescente um objeto ao array `projetos` com `slug`, `titulo`, `resumo`, `categoria`, `stack`, `desafio`, `implementacao`, `aprendizados` e demais campos. Os filtros e cartões serão atualizados automaticamente. A mesma entrada alimenta a página `projeto.html?slug=novo-projeto`.

Veja [`docs/COMO-ATUALIZAR.md`](docs/COMO-ATUALIZAR.md) com o modelo completo.

> O PrintOps é uma ideia em planejamento e está separado dos projetos de estudo. Não é apresentado como concluído.

## Estrutura

```text
index.html                         # capa / menu + seções com zoom
projeto.html                       # página de detalhes de projeto
assets/css/portal.css              # v3: design, responsividade, movimento e cursor
assets/css/portal-detail.css       # v3: design das páginas de projeto
assets/css/estilo.css              # base herdada, usada nas páginas de projeto
assets/css/fusion.css              # base herdada, usada nas páginas de projeto
assets/js/portal.js                # v3: rotas, tema, filtros, dados e navegação
assets/js/site.js                  # componentes compartilhados de projeto
assets/js/projeto.js               # detalhe dos projetos por slug
assets/img/cursor-pixel.svg        # cursor estilizado padrão (mouse)
assets/img/cursor-link.svg         # cursor estilizado em links e botões
assets/docs/curriculo-nicolas-rodrigues.pdf
assets/img/favicon.svg
data/conteudo.js                    # edite seus dados apenas aqui
tests/verificar_links.py           # links e arquivos locais
docs/COMO-ATUALIZAR.md
docs/RELATORIO-DE-TESTES-V3.md
```

## Git: versão preservada

A versão anterior foi registrada na branch `main`, e as alterações desta entrega foram feitas na branch **`feature/minimal-zoom-navigation`**. Foi produzido também um `.bundle` Git separado, com histórico suficiente para inspecionar a diferença entre as versões.

Para inspecionar a alteração em uma cópia do repositório:

```bash
git log --oneline --all --decorate
git diff main...feature/minimal-zoom-navigation
```

**Importante:** esta versão Git é local. Não foi enviada para um repositório remoto ou publicada no GitHub Pages.

## Requisitos de publicação

- **Confirme o e-mail** herdado do projeto anterior (`nr.nicolas@outlook.com`).
- Confirme as informações de formação, experiência e curso presentes no site e no currículo em PDF.
- Adicione seu GitHub e LinkedIn verdadeiros em `pessoa.github` e `pessoa.linkedin`; não foram inventadas URLs.
- Mantenha descrições de projetos fiéis ao código que realmente escreveu.
- Hospede por HTTPS, por exemplo no GitHub Pages. Como os caminhos são relativos, funciona em repositórios de projeto.

## Qualidade e testes

Foram aprovadas **98/98 verificações de interface e código**, além das **29 verificações estáticas**: navegação das cinco seções, retorno por clique e Esc, zoom direto/inverso, atalho de acessibilidade, filtros, três páginas de projeto, slug inexistente, PDF, links locais, tema, larguras de 320 a 1920px e movimento reduzido.

Leia [`docs/RELATORIO-DE-TESTES-V3.md`](docs/RELATORIO-DE-TESTES-V3.md).

**Limitação:** a política do Chromium disponível neste ambiente bloqueia a abertura direta de páginas `localhost` e `file://`; a interface HTML/CSS/JS foi executada em memória com Playwright e os caminhos foram auditados estaticamente. Isso não comprova o comportamento do site depois do deploy. Valide uma vez no endereço publicado.

## Referências de projeto

- **Foundry (DESIGN (1).md)**: cromia industrial, monoespaçado e microdetalhes pixelados.
- **Subframe (DESIGN.md)**: hierarquia editorial, espaçamento amplo e serifa pontual.
- [MDN: View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
- [web.dev: Designing view transitions](https://web.dev/articles/designing-view-transitions)

As referências foram adaptadas, não copiadas literalmente: a navegação central e a paleta laranja + roxo foram escolhidas para este portfólio.
