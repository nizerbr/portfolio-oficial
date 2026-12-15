# Validação da Split Navigation — v3.1

## Resultado

- **98/98** verificações da suíte original de interface e rotas (`tests/testar_v3.py`).
- **73/73** verificações específicas do Split Navigation (`tests/testar_split_navigation.py`).
- **29/29** verificações estáticas de links, imagens e caminhos (`tests/verificar_links.py`).
- `node --check assets/js/portal.js` e `git diff --check` sem erros.

## Escopo

Navegação entre Projetos, Experiência, Sobre mim, Currículo e Contato; zoom-in / zoom-out e retorno por `Esc`/botão; cartão principal acessível via Enter; temas claro/escuro; telas de 320, 360, 390, 720, 768, 900, 1024, 1440 e 1920px; nenhuma rolagem horizontal; suporte a movimento reduzido.

## Observação sobre o ambiente

O Chromium usado nos testes bloqueia URLs `file://` e `localhost` com `ERR_BLOCKED_BY_ADMINISTRATOR`. Os testes interativos executaram o HTML/CSS/JS reais carregados em memória por Playwright; links e arquivos relativos foram validados separadamente. Não equivale a uma checagem de deploy GitHub Pages ou de URLs externas.

Os projetos, textos profissionais e endereços de contato **não foram alterados** nesta versão.
