/**
 * EDITE AQUI: todo o conteúdo do site fica neste arquivo.
 * Não é necessário modificar HTML/CSS/JS ao adicionar projetos.
 * Campos de URL vazios escondem o respectivo botão.
 * Confira e-mail, GitHub, instituição e trabalhos antes de publicar.
 */
window.PORTFOLIO = {
  pessoa: {
    nome: 'Nicolas Rodrigues',
    titulo: 'Desenvolvedor back-end em formação',
    local: 'Valinhos, SP',
    disponibilidade: 'Em busca de estágio em desenvolvimento',
    resumo: 'Estudo Análise e Desenvolvimento de Sistemas, com foco em Java e SQL. Trabalho com diagnóstico e manutenção de equipamentos e quero aplicar essa experiência ao desenvolvimento back-end.',
    frase: 'Investigar, testar e só depois resolver. Foi assim que aprendi no suporte técnico — e é assim que quero programar.',
    bio: [
      'Estudo Análise e Desenvolvimento de Sistemas e tenho direcionado meus projetos para Java, orientação a objetos e bancos de dados.',
      'No trabalho, lido com impressoras e scanners: investigo falhas, testo hipóteses e procuro soluções que realmente funcionem. Essa rotina influencia a forma como estudo programação.',
      'Quero um estágio em desenvolvimento back-end para participar de projetos reais, receber feedback técnico e aprender em equipe.'
    ],
    // Confirme a titularidade do e-mail antes de publicar. Link social sem confirmação fica oculto.
    email: 'nr.nicolas@outlook.com',
    github: '', // O perfil do ZIP original não pôde ser confirmado; informe seu GitHub real.
    linkedin: '',
    curriculo: './assets/docs/curriculo-nicolas-rodrigues.pdf'
  },
  experiencia: [
    {
      periodo: 'Abr 2025 — presente',
      cargo: 'Suporte técnico e manutenção de impressoras',
      empresa: 'Assistência técnica de equipamentos de impressão',
      local: 'Região de Campinas, SP',
      descricao: 'Diagnóstico de falhas, manutenção, configuração e atendimento técnico em equipamentos de impressão e digitalização.',
      pontos: [
        'Investigar causas de falhas por meio de testes e validação das hipóteses.',
        'Instalar e configurar impressoras, scanners e recursos de rede.',
        'Documentar ocorrências e comunicar procedimentos e soluções técnicas.'
      ]
    }
  ],
  formacao: {
    curso: 'Análise e Desenvolvimento de Sistemas',
    instituicao: 'UniCesumar',
    tipo: 'Tecnólogo · EAD',
    periodo: '2026',
    detalhe: 'Em andamento.'
  },
  formacoes: [
    {
      id: 'unicesumar',
      instituicao: 'UniCesumar',
      curso: 'Análise e Desenvolvimento de Sistemas',
      grau: 'Tecnólogo',
      modalidade: 'EAD',
      tipo: 'Tecnólogo · EAD',
      periodoLabel: 'Período',
      periodo: '2026',
      situacao: 'Em andamento',
      estado: 'atual',
      logoEscuro: './assets/img/formacoes/unicesumar-logo-branco.webp',
      logoClaro: './assets/img/formacoes/unicesumar-logo.webp',
      logoAlt: 'Logotipo oficial da UniCesumar',
      site: 'https://www.unicesumar.edu.br/cursos/graduacao/tecnologo-em-analise-e-desenvolvimento-de-sistemas/ead/'
    },
    {
      id: 'impacta',
      instituicao: 'Faculdade Impacta Tecnologia',
      curso: 'Sistemas de Informação',
      grau: 'Bacharelado',
      modalidade: 'EAD',
      tipo: 'Bacharelado · EAD',
      periodoLabel: 'Início previsto',
      periodo: 'fevereiro de 2027',
      situacao: 'Ingresso previsto',
      estado: 'previsto',
      logoEscuro: './assets/img/formacoes/impacta-logo-branco.webp',
      logoClaro: './assets/img/formacoes/impacta-logo-branco.webp',
      inverterNoClaro: true,
      logoAlt: 'Logotipo oficial da Faculdade Impacta Tecnologia',
      site: 'https://www.impacta.edu.br/graduacoes/sistemas-de-informacao-ead'
    }
  ],
  habilidades: [
    { titulo: 'Linguagens e fundamentos', itens: ['Java', 'Orientação a objetos', 'Lógica de programação', 'JavaScript'] },
    { titulo: 'Dados e web', itens: ['SQL', 'MySQL', 'HTML', 'CSS', 'DOM'] },
    { titulo: 'Ferramentas', itens: ['Git / GitHub', 'Linux', 'IntelliJ IDEA', 'VS Code', 'Docker (fundamentos)'] }
  ],
  perfil: {
    apresentacao: 'Desenvolvedor back-end em formação, unindo a prática em suporte técnico ao estudo de Java e SQL.',
    objetivo: 'Estágio em desenvolvimento back-end',
    foco: 'Java, orientação a objetos e SQL',
    visaoGeral: [
      'Estudo Análise e Desenvolvimento de Sistemas na UniCesumar e busco estágio em back-end. Pratico Java e orientação a objetos nos meus projetos e estudo SQL. Trabalho com diagnóstico e manutenção de impressoras e scanners, além de configurar equipamentos em rede.',
      'Na rotina do suporte técnico, aprendi a investigar falhas com calma, testar hipóteses e validar soluções antes de entregar um equipamento. É essa mesma disciplina que aplico ao estudar programação.',
      'Busco meu primeiro estágio em desenvolvimento back-end para participar de projetos reais, receber retorno técnico e evoluir trabalhando em equipe.'
    ],
    habilidadesPorUso: [
      {
        titulo: 'Programação',
        subtitulo: 'Back-end e orientação a objetos',
        acento: 'orange',
        layout: 'grade-icones',
        itensDetalhados: [
          { nome: 'Java', icone: 'java' },
          { nome: 'Orientação a objetos', icone: 'poo' },
          { nome: 'Lógica de programação', icone: 'logica' }
        ],
        itens: ['Java', 'Orientação a objetos', 'Lógica de programação'],
        exemplos: [
          {
            texto: 'No Cofrinho em Java, usei classes, métodos e coleções para guardar moedas, listar valores e calcular o total.',
            projetoSlug: 'cofrinho-java',
            projetoLabel: 'Ver Cofrinho em Java'
          },
          {
            texto: 'No Modelo acadêmico, estruturei as entidades Aluno, Professor e Turma para praticar encapsulamento e relacionamentos entre classes.',
            projetoSlug: 'modelo-academico',
            projetoLabel: 'Ver Modelo acadêmico'
          }
        ]
      },
      {
        titulo: 'Banco de dados',
        subtitulo: 'Consultas e estruturação de dados',
        acento: 'purple',
        layout: 'grade-icones',
        itensDetalhados: [
          { nome: 'SQL', icone: 'sql' },
          { nome: 'MySQL', icone: 'mysql' }
        ],
        itens: ['SQL', 'MySQL'],
        exemplos: [
          {
            texto: 'Estudo modelagem relacional e consultas em SQL com MySQL para aplicar persistência de dados nos meus projetos back-end.'
          }
        ]
      },
      {
        titulo: 'Web',
        subtitulo: 'Estrutura, estilo e interatividade',
        acento: 'orange',
        layout: 'grade-icones',
        itensDetalhados: [
          { nome: 'HTML', icone: 'html' },
          { nome: 'CSS', icone: 'css' },
          { nome: 'JavaScript', icone: 'javascript' },
          { nome: 'DOM', icone: 'dom' }
        ],
        itens: ['HTML', 'CSS', 'JavaScript', 'DOM'],
        exemplos: [
          {
            texto: 'Neste portfólio, construo páginas semânticas em HTML, layouts responsivos em CSS puro e interações com JavaScript manipulando o DOM.'
          }
        ]
      },
      {
        titulo: 'Ferramentas',
        subtitulo: 'Ambiente de desenvolvimento e rotina',
        acento: 'purple',
        layout: 'grade-icones',
        itensDetalhados: [
          { nome: 'Git', icone: 'git' },
          { nome: 'Linux', icone: 'linux' },
          { nome: 'Docker', icone: 'docker', legenda: 'Fundamentos' },
          { nome: 'IntelliJ IDEA', icone: 'intellij' },
          { nome: 'VS Code', icone: 'vscode' }
        ],
        itens: ['Git / GitHub', 'Linux', 'Docker (fundamentos)', 'IntelliJ IDEA', 'VS Code'],
        exemplos: [
          {
            texto: 'Versiono estudos com Git e GitHub, utilizo Linux no dia a dia, programo no IntelliJ IDEA e no VS Code e estudo os fundamentos de Docker.'
          }
        ]
      }
    ],
    experienciaResumo: 'No dia a dia com impressoras e scanners, sigo um fluxo direto: entender o sintoma, testar hipóteses, executar o reparo e confirmar o funcionamento estável antes de encerrar o atendimento.',
    acoesTecnicas: [
      {
        titulo: 'Investigar falhas',
        descricao: 'Analisar sintomas, isolar a causa do defeito e validar hipóteses com testes práticos.'
      },
      {
        titulo: 'Testar após a manutenção',
        descricao: 'Validar impressão, digitalização e estabilidade do equipamento depois do reparo.'
      },
      {
        titulo: 'Configurar dispositivos em rede',
        descricao: 'Instalar drivers, ajustar conexão e configurar impressoras e scanners compartilhados em rede.'
      },
      {
        titulo: 'Documentar procedimentos',
        descricao: 'Registrar ocorrências e comunicar diagnósticos e soluções técnicas com clareza.'
      }
    ],
    printOpsNota: 'A partir dessa prática no suporte técnico, estou planejando o PrintOps: uma ideia de sistema para cadastrar impressoras em rede, consultar disponibilidade e suprimentos via SNMP e acompanhar manutenções. Ainda está em planejamento.'
  },
  /** Projeto futuro: aparece APENAS em uma área separada, como planejamento. */
  proximoProjeto: {
    nome: 'PrintOps',
    estado: 'Em planejamento',
    titulo: 'Um monitor para os equipamentos que conheço de perto.',
    descricao: 'A proposta é criar um sistema para registrar impressoras, consultar disponibilidade e suprimentos via SNMP e acompanhar incidentes e manutenção. A implementação será construída por etapas.',
    stackPrevista: ['Java', 'Spring Boot', 'MySQL', 'SNMP'],
    etapas: ['Cadastro e inventário', 'API e persistência', 'Leituras SNMP', 'Painel e alertas']
  },
  projetos: [
    {
      slug: 'cofrinho-java',
      numero: '01',
      titulo: 'Cofrinho em Java',
      categoria: 'backend',
      categoriaNome: 'Back-end',
      tipo: 'Exercício de estudo',
      status: 'Em documentação',
      destaque: true,
      visual: 'cofrinho',
      capa: '', capaAlt: '',
      resumo: 'Classes, objetos e operações com moedas para praticar os fundamentos da programação orientada a objetos.',
      desafio: 'Representar moedas e as operações de um cofrinho sem concentrar toda a lógica em um único método.',
      implementacao: [
        'Modelagem das entidades e seus comportamentos utilizando Java.',
        'Organização das operações de adicionar, consultar e calcular valores.',
        'Uso de estruturas de repetição e coleções no exercício.'
      ],
      aprendizados: ['Encapsulamento e responsabilidade de métodos', 'Classes e objetos', 'Coleções e estruturas de controle'],
      proximosPassos: ['Publicar repositório com instruções de execução.', 'Adicionar testes automatizados.'],
      stack: ['Java', 'POO', 'Coleções'],
      repositorio: '',
      demonstracao: '',
      imagens: []
    },
    {
      slug: 'modelo-academico',
      numero: '02',
      titulo: 'Modelo acadêmico',
      categoria: 'backend',
      categoriaNome: 'Back-end',
      tipo: 'Exercício de estudo',
      status: 'Em documentação',
      destaque: false,
      visual: 'academico',
      capa: '', capaAlt: '',
      resumo: 'Modelagem das entidades Aluno, Professor e Turma para estudar relacionamentos entre objetos.',
      desafio: 'Traduzir elementos de um domínio acadêmico para um modelo orientado a objetos simples e claro.',
      implementacao: [
        'Definição das classes e de seus atributos e métodos.',
        'Representação dos relacionamentos entre alunos, professores e turmas.',
        'Organização das responsabilidades de cada entidade.'
      ],
      aprendizados: ['Modelagem de domínio', 'Encapsulamento', 'Relacionamento entre classes'],
      proximosPassos: ['Documentar decisões do modelo.', 'Experimentar persistência com banco de dados.'],
      stack: ['Java', 'POO', 'Modelagem'],
      repositorio: '', demonstracao: '', imagens: []
    },
    {
      slug: 'lista-tarefas-android',
      numero: '03',
      titulo: 'Lista de tarefas Android',
      categoria: 'mobile',
      categoriaNome: 'Mobile',
      tipo: 'Exercício de estudo',
      status: 'Em documentação',
      destaque: false,
      visual: 'android',
      capa: '', capaAlt: '',
      resumo: 'Aplicativo para praticar eventos, entrada de dados e atualização de listas em uma interface Android.',
      desafio: 'Criar uma interação direta entre os componentes da interface e os dados de uma lista de tarefas.',
      implementacao: [
        'Construção da interface utilizando componentes básicos do Android.',
        'Tratamento de eventos de botão e entrada de texto.',
        'Atualização da lista exibida conforme a interação do usuário.'
      ],
      aprendizados: ['Eventos de interface', 'Componentes Android', 'Manipulação de listas'],
      proximosPassos: ['Adicionar persistência local.', 'Publicar capturas e instruções para executar.'],
      stack: ['Java', 'Android', 'UI'],
      repositorio: '', demonstracao: '', imagens: []
    }
  ]
};
