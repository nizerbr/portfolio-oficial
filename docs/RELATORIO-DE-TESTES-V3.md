# Auditoria de qualidade — Portfólio v3 / Minimal Zoom

**Data:** 13/12/2026

## Resultado

- **98/98 verificações aprovadas** na rodada final de interface e arquivos.
- **29 verificações aprovadas** na auditoria estática `tests/verificar_links.py`.
- Screenshots revisadas em desktop, tablet e celular.

## O que foi testado

| Área | Verificações |
|---|---|
| Menu principal | Cinco opções no centro, sem navegação redundante no cabeçalho |
| Mudança de seção | Projetos, Experiência, Sobre, Currículo e Contato |
| Retorno | Botão Voltar ao menu e teclado Esc |
| Zoom | Direção prevista em CSS e roteamento com View Transitions API; alternativa sem API |
| Projetos | Três cartões gerados, filtros Todos/Mobile, detalhes e slug inválido |
| Links e currículo | Existência dos destinos locais e do PDF; âncoras correspondentes |
| Tema | Alteração para claro e retorno ao escuro |
| Responsividade | 320, 360, 390, 768, 1024, 1440 e 1920 px sem rolagem horizontal indevida |
| Acessibilidade | Navegação por teclado e opção de movimento reduzido |
| JavaScript | Nenhuma exceção detectada durante os ensaios |

## Ajustes feitos durante a revisão

1. Removido o painel lateral apontado pelo usuário.
2. Construído um menu central, sem links de seção duplicados no cabeçalho.
3. Criados SVGs do cursor com fallback para dispositivos touch.
4. Corrigido o tratamento de `#conteudo` nos eventos `popstate` **e** `hashchange` (o atalho de acessibilidade não muda a seção atual para a capa).
5. Adicionado tratamento de fragmento de URL inválido.
6. Mantidos links de repositórios ocultos enquanto não houver URL pública confirmada.

## Limitações, sem promessas excessivas

O Chromium do ambiente bloqueou a abertura direta de arquivos e o acesso a `localhost` (`ERR_BLOCKED_BY_ADMINISTRATOR`). Por isso, a rodada de interface executou o HTML, o CSS e o JavaScript reais em uma página em memória do navegador, incluindo cliques, filtros, Escape, animações e medições de layout. A auditoria de links verificou caminhos e IDs nos arquivos de entrega. **Não foi possível executar uma navegação HTTP fim a fim de todas as páginas no site publicado**, nem confirmar se o e-mail cadastrado pertence ao proprietário. Um teste final após publicação permanece recomendado.

A duração/percepção do zoom pode variar conforme o navegador e as preferências de acessibilidade. A navegação continua funcional sem a View Transitions API.
