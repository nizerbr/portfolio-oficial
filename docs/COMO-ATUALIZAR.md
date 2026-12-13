# Como atualizar seu portfólio

## 1. Onde editar seu perfil

Abra `data/conteudo.js`. Na seção `pessoa` ficam nome, texto de abertura, biografia, disponibilidade, cidade, e-mail, GitHub, LinkedIn e link do currículo. Use dados que você pode comprovar e mantenha a descrição do objetivo profissional atualizada.

## 2. Como adicionar um novo projeto

Dentro do array `projetos`, coloque um novo objeto como este **depois de desenvolver o projeto**:

```javascript
{
  slug: 'nome-do-projeto',
  numero: '04',
  titulo: 'Nome do projeto',
  categoria: 'backend',
  categoriaNome: 'Back-end',
  tipo: 'Projeto pessoal',
  status: 'Concluído',
  destaque: false,
  visual: 'default',
  capa: './assets/img/projetos/projeto-capa.webp',
  capaAlt: 'Captura real da página inicial do projeto Nome',
  resumo: 'Uma frase específica sobre o problema que o projeto resolve.',
  desafio: 'O problema que você decidiu resolver.',
  implementacao: [
    'Como você organizou a arquitetura ou as classes.',
    'Como foi feita a persistência e o tratamento de erros.',
    'Quais testes você escreveu e por quê.'
  ],
  aprendizados: ['O que você aprendeu de verdade'],
  proximosPassos: ['Uma melhoria de manutenção ou qualidade'],
  stack: ['Java', 'Spring Boot', 'MySQL'],
  repositorio: 'https://github.com/SEU-USUARIO/SEU-REPOSITORIO',
  demonstracao: '',
  imagens: [
    {
      arquivo: './assets/img/projetos/projeto-tela.webp',
      alt: 'Captura do painel do projeto Nome',
      legenda: 'Tela principal da aplicação'
    }
  ]
}
```

**O site não exige alterar o HTML**. A categoria aparece como filtro automaticamente. Use `categoria: 'backend'`, `'web'`, `'mobile'`, `'dados'` ou outro identificador sem espaços, conforme o projeto.

O campo `visual` pode ser `'default'`, `'cofrinho'`, `'academico'` ou `'android'`. Ao fornecer `capa` + `capaAlt`, o site usa sua screenshot real no lugar do diagrama ilustrativo.

Se ainda não há URL pública, deixe `repositorio` e `demonstracao` como strings vazias (`''`). O site esconderá os botões.

## 3. O projeto PrintOps

A seção `proximoProjeto` é **um plano**, separado dos projetos já desenvolvidos. Não altere o estado para "Concluído" antes de existir um software funcional. Quando o PrintOps estiver implementado, crie um objeto na lista `projetos` e remova `proximoProjeto` (ou defina `proximoProjeto: null`).

## 4. Currículo

Substitua o arquivo `assets/docs/curriculo-nicolas-rodrigues.pdf` pela versão atualizada sempre que mudar curso, experiência, links ou projeto publicado. Preserve o nome do arquivo para evitar editar HTML.

## 5. Checklist antes de enviar a recrutadores

- [ ] Confirmar o e-mail herdado do site original e cadastrar seu GitHub real (está oculto até isso acontecer).
- [ ] Incluir LinkedIn, se houver, em `pessoa.linkedin`.
- [ ] Verificar instituição e período da formação.
- [ ] Conferir se as descrições dos exercícios representam seu trabalho real.
- [ ] Publicar os melhores projetos com README, instruções para executar e testes.
- [ ] Adicionar screenshots **reais**, evitando telas fictícias.
- [ ] Atualizar currículo PDF.
- [ ] Testar todos os links em celular e computador.
- [ ] Publicar com HTTPS (GitHub Pages, por exemplo).

## 6. Personalização do visual v3

Edite as variáveis no começo de **`assets/css/portal.css`**. A navegação e os zooms ficam em **`assets/js/portal.js`** e nas animações de `portal.css`. A aparência dos detalhes dos projetos fica em `assets/css/portal-detail.css`. `estilo.css` e `fusion.css` seguem no pacote apenas para componentes visuais das páginas de projeto. Em dispositivos touch, o cursor estilizado não é ativado.

**Não edite o `index.html` para cadastrar projetos**: o novo menu central, filtros e cartões são atualizados a partir de `data/conteudo.js`.
