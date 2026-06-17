export interface AcademyLesson {
  id: string;
  title: string;
  category: "Sistemas Autônomos" | "Mini SaaS & Renda" | "Prompt Engineering" | "Trilha Financeira";
  duration: string;
  difficulty: "Iniciante" | "Intermediário" | "Avançado";
  summary: string;
  slides: {
    title: string;
    markdown: string;
  }[];
  quiz: {
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation: string;
  };
  xpBonus: number;
}

export interface CommunityPost {
  id: string;
  author: string;
  role: "Fundador" | "Mentor AI" | "Estudante Ouro" | "Desenvolvedor" | "Agente Autônomo";
  avatar: string;
  title: string;
  content: string;
  likes: number;
  commentsCount: number;
  tags: string[];
  date: string;
  hasLiked?: boolean;
}

export const ACADEMY_LESSONS: AcademyLesson[] = [
  {
    id: "lesson-autonomous-intro",
    title: "Módulo 1: Introdução a Agentes Autônomos de Alta Performance",
    category: "Sistemas Autônomos",
    duration: "10 min",
    difficulty: "Iniciante",
    summary: "Entenda o conceito de agentes autônomos e como eles operam em segundo plano para atrair leads, disparar automações e fechar vendas enquanto você dorme.",
    slides: [
      {
        title: "1. O que são Sistemas Autônomos?",
        markdown: "Sistemas autônomos são aplicações de software equipadas com inteligência artificial que conseguem executar tarefas consecutivas, tomar decisões com base em regras e interagir com APIs sem a necessidade de supervisão humana constante.\n\n### Como funcionam em ciclos:\n1. **Percepção**: O agente monitora um canal (como e-mails recebidos, webhook do WhatsApp ou novos registros na planilha).\n2. **Raciocínio**: Uma LLM (como o Gemini) interpreta a demanda, classifica o lead e planeja a melhor resposta.\n3. **Ação**: O sistema executa a tarefa, seja chamando uma API ou atualizando o banco de dados."
      },
      {
        title: "2. Geração de Valor Real com Agentes",
        markdown: "Ao contrário dos robôs de fluxo linear baseados em respostas prontas ('Digite 1 para suporte, 2 para financeiro'), os agentes autônomos entendem linguagem natural.\n\nIsso permite:\n- **Triagem Qualificada**: Separar quem está curioso de quem realmente quer comprar em segundos.\n- **Personalização Dinâmica**: Citar a dor específica do cliente mencionada na conversa.\n- **Escalabilidade Absoluta**: Atender 500 clientes ao mesmo tempo com o custo de apenas algumas centenas de tokens de API."
      },
      {
        title: "3. Arquitetura Básica para o Layon CRM",
        markdown: "Um agente CRM de sucesso precisa de três componentes essenciais:\n- **Express Server (O Cérebro do Backend)**: Direciona as chamadas entre o banco de dados e as redes externas.\n- **Integração de APIs (WhatsApp, Telegram)**: A interface direta por onde o cliente envia mensagens.\n- **Lógica de Estado**: Lembrar o que o cliente falou anteriormente para dar continuidade no atendimento, persistindo isso em um banco local (como nosso FileBackedDB)."
      }
    ],
    quiz: {
      question: "Qual é o principal fator que diferencia um Agente Autônomo inteligente de um chatbot tradicional baseado em fluxogramas rígidos?",
      options: [
        "O fato de ser programado apenas em Python.",
        "A capacidade de entender linguagem natural via IA e adaptar as respostas dinamicamente sem depender de opções rígidas pré-definidas.",
        "O uso exclusivo de servidores locais caros com placas de vídeo pesadas.",
        "A impossibilidade de se conectar a APIs de terceiros."
      ],
      correctAnswerIndex: 1,
      explanation: "Os agentes autônomos utilizam inteligência artificial para entender a intenção real em linguagem natural, permitindo flexibilidade total e tomada de decisão dinâmica nas respostas."
    },
    xpBonus: 100
  },
  {
    id: "lesson-minisaas-formula",
    title: "Módulo 2: A Fórmula Secreta do Mini-SaaS de R$ 10k/Mês",
    category: "Mini SaaS & Renda",
    duration: "15 min",
    difficulty: "Intermediário",
    summary: "Aprenda a focar em nichos extremamente específicos de mercado com software de baixo churn, faturamento recorrente automático e baixa complexidade técnica.",
    slides: [
      {
        title: "1. O Conceito de Mini-SaaS",
        markdown: "Um Mini-SaaS (Software as a Service de escopo reduzido) aborda um problema cirúrgico de um grupo específico de usuários.\n\n### Exemplos Práticos:\n- Sistema de disparos automáticos para barbearias locais.\n- Agendador inteligente de consultas para clínicas médicas de bairro que avisa os pacientes via WhatsApp.\n- Integrador automático de cardápios com IA para pequenas pizzarias.\n\nFocar em nichos de menor tamanho reduz a concorrência e torna a venda B2B extremamente direta."
      },
      {
        title: "2. A Matemática dos R$ 10.000,00 recorrentes",
        markdown: "Para alcançar R$ 10.000,00 de faturamento mensal recorrente (MRR), você não precisa de milhões de usuários. Você precisa de foco:\n- **50 clientes pagando R$ 200,00 por mês**\n- **100 clientes pagando R$ 100,00 por mês**\n- **20 clientes pagando R$ 500,00 por mês (Corporativo Local)**\n\nQualquer padaria ou restaurante economiza facilmente o valor de um funcionário contratando a sua automação inteligente por esses valores."
      },
      {
        title: "3. Reduzindo o Churn (Cancelamentos)",
        markdown: "O segredo do software recorrente não é apenas conseguir clientes, mas mantê-los.\n- **Integração fácil e rápida**: O cliente deve ver valor nos primeiros 10 minutos.\n- **Confiabilidade**: O bot não pode parar de responder. Centralize as chamadas no servidor e configure alertas de erro.\n- **Atendimento Humano no Início**: Layon sempre ensina: no começo, ligue para o seu cliente, colha o feedback e ajuste rápido."
      }
    ],
    quiz: {
      question: "Para atingir um faturamento recorrente mensal de R$ 10.000 com um Mini-SaaS focado em comércio local, qual estratégia é mais viável para um desenvolvedor solo?",
      options: [
        "Buscar milhões de usuários gratuitos na internet e monetizar apenas com anúncios do Google AdSense.",
        "Focar em capturar 50 a 100 pequenos comércios B2B da sua região, cobrando assinaturas entre R$ 100 e R$ 200 pela resolução de um problema real.",
        "Desenvolver um concorrente direto do Instagram ou WhatsApp com centenas de programadores trabalhando juntos de graça.",
        "Esperar investidores anjos aportarem R$ 1 milhão antes de escrever qualquer linha de código."
      ],
      correctAnswerIndex: 1,
      explanation: "Vender software recorrente de valor real (B2B) para 50 a 100 comércios locais que pagam assinaturas acessíveis é o caminho mais rápido e seguro para programadores solo alcançarem boa renda recorrente."
    },
    xpBonus: 120
  },
  {
    id: "lesson-prompt-engineering",
    title: "Módulo 3: Engenharia de Prompts de Alta Precisão para CRM",
    category: "Prompt Engineering",
    duration: "12 min",
    difficulty: "Intermediário",
    summary: "Aprenda a estruturar prompts que impedem a inteligência artificial de alucinar, garantem outputs em JSON limpos e conduzem os leads até o fechamento da venda.",
    slides: [
      {
        title: "1. O Poder dos Prompts de Sistema (System Prompts)",
        markdown: "O prompt de sistema é a lei máxima que governa a personalidade e as limitações do seu agente. Quando mal escrito, o bot aceita mudar de assunto ou dá descontos absurdos inventados pelos clientes.\n\n### Estrutura Ideal do System Prompt:\n1. **Função**: 'Você é Layon CRM, o assistente virtual de vendas da pizzaria X.'\n2. **Restrições**: 'NUNCA fale sobre assuntos fora de culinária e pedidos da pizzariaX. Nunca ofereça descontos maiores que 15%.'\n3. **Instruções de Resposta**: 'Mantenha as respostas curtas, com emojis amigáveis, ideais para o WhatsApp.'"
      },
      {
        title: "2. Forçando Saídas Estruturadas (Structured Outputs)",
        markdown: "Para integrar sua IA com e-commerces e bancos de dados, você precisa receber respostas em formato de dados puros (como JSON) em vez de textos longos.\n\nExemplo de regra no prompt:\n`Retorne APENAS um objeto JSON válido com as chaves: { 'intent': string, 'calculatedPrice': number, 'clientSummary': string }. Não escreva explicações, apenas o JSON puro.`"
      },
      {
        title: "3. Condução e Fechamento de Vendas",
        markdown: "O agente inteligente não deve ser apenas reativo. Ele precisa direcionar a conversa para a ação de conversão:\n- **Perguntas objetivas**: 'Qual tamanho você prefere: Média ou Gigante?'\n- **Uso de gatilhos de escassez**: 'Gostaria de fechar agora para receber em menos de 30 minutos com nossa taxa promocional?'\n- **Facilitador de pagamento**: Fornecer a chave PIX ou o link de checkout do cartão imediatamente após a confirmação."
      }
    ],
    quiz: {
      question: "Qual das abordagens abaixo é essencial para garantir que a IA de um CRM retorne informações estruturadas legíveis por um sistema de faturamento sem dar erros de código?",
      options: [
        "Pedir com educação no Whatsapp para o cliente digitar o valor correto.",
        "Instruir a IA no System Prompt a retornar estritamente em formato JSON estruturado com chaves específicas, proibindo explicações adicionais.",
        "Remover a Inteligência Artificial e voltar a usar formulários de papel.",
        "Escrever prompts extremamente longos e confusos sem nenhuma restrição."
      ],
      correctAnswerIndex: 1,
      explanation: "Restringir o output do modelo para JSON puro e consistente permite que os scripts de backend decodifiquem e salvem os dados com facilidade."
    },
    xpBonus: 100
  },
  {
    id: "lesson-cold-outreach",
    title: "Módulo 4: Captação Ativa: Abordando Clientes no WhatsApp",
    category: "Trilha Financeira",
    duration: "15 min",
    difficulty: "Avançado",
    summary: "O segredo prático para abordar microempresários locais, oferecer demonstrações grátis do bot e assinar os primeiros contratos recorrentes sem dificuldades.",
    slides: [
      {
        title: "1. O Funil de Abordagem do Layon",
        markdown: "Abordar comércios locais requer empatia e foco no faturamento do dono do negócio. Não venda 'tecnologia', compre a dor de vendas do comerciante.\n\n### Script de Abordagem Sugerido:\n*Olá, [Nome do Dono]! Vi o Instagram da sua Pizzaria e notei que vocês recebem muitos pedidos por mensagem. Desenvolvi um atendente automático inteligente que tria os pedidos e ajuda a economizar tempo de atendimento.\nAdoraria configurar uma demonstração 100% gratuita de uma semana para você ver a velocidade de atendimento. Podemos fazer um teste rápido amanhã?*"
      },
      {
        title: "2. A Demonstração Irrecusável",
        markdown: "O método mais eficiente de fechar vendas é a demonstração prática personalizada.\n- Use o **Gerador IA de Robôs** do Codex Arena para criar um protótipo com as cores e logotipo do cliente.\n- Grave um vídeo de 1 minuto enviando mensagens para o robô e mostrando as respostas espetaculares dele.\n- Envie o link do protótipo no WhatsApp do comerciante. A sensação de ver o próprio negócio funcionando com IA é o gatilho magnético de fechamento."
      },
      {
        title: "3. Negociando Valores e Setup",
        markdown: "Mantenha o modelo comercial simples e direto:\n- **Taxa de Setup (Configuração inicial)**: R$ 150,00 a R$ 300,00 (cobre seu tempo de personalização do prompt).\n- **Mensalidade**: R$ 147,00 (Plano Lite: até 1.000 mensagens) ou R$ 297,00 (Plano Premium: disparos ilimitados e integrações).\n- **Contratos**: Sem fidelidade. O software deve se provar útil a cada novo ciclo de faturamento."
      }
    ],
    quiz: {
      question: "Ao abordar um novo comércio local para fechar a mensalidade do seu Mini-SaaS de atendimento por Inteligência Artificial, qual argumento costuma ter maior impacto comercial?",
      options: [
        "Explicar detalhadamente a complexidade do algoritmo de transformers de 8 bilhões de parâmetros.",
        "Mostrar como o bot triador de IA poupa tempo operacional, responde leads instantaneamente e aumenta o faturamento evitando a perda de clientes na fila.",
        "Cobrar uma mensalidade de R$ 5.000,00 logo no primeiro dia sem deixar o cliente testar.",
        "Dizer que a IA pode substituir 100% dos funcionários humanos da empresa imediatamente."
      ],
      correctAnswerIndex: 1,
      explanation: "Empresários se importam com vendas, tempo economizado e aumento de receitas. Mostrar uma demonstração prática do valor gerado pelo bot cria convicção instantânea."
    },
    xpBonus: 150
  }
];

export const INITIAL_FORUM_POSTS: CommunityPost[] = [
  {
    id: "post-1",
    author: "Layon AI",
    role: "Fundador",
    avatar: "🤖",
    title: "🔥 Como fechei 3 contratos de Mini-SaaS na minha primeira semana de testes reais!",
    content: "Fala, pessoal da Codex Arena! Vi muitos de vocês quebrando a cabeça sobre como abordar os comerciantes locais. O grande segredo é parar de vender especificidades técnicas do código e começar a vender faturamento gerado.\n\nEu criei meu primeiro triador para uma lanchonete de bairro. Montei o prompt em 20 minutos, levei o link pronto no celular e mostrei para o gerente. Ele viu o bot respondendo com o cardápio e sugerindo adicionais de refrigerante. Fechamos um plano de **R$ 197/mês** ali mesmo!\n\nFaçam o teste: escolham 3 delivery locais perto de suas casas, criem a demonstração no Gerador de SaaS do Codex, e me contem o resultado aqui embaixo! Rumo aos R$ 10k de MRR!",
    likes: 84,
    commentsCount: 16,
    tags: ["MiniSaaS", "DicaDoLayon", "Finanças"],
    date: "Apenas 2 horas atrás"
  },
  {
    id: "post-2",
    author: "Douglas_Dev",
    role: "Estudante Ouro",
    avatar: "👨‍💻",
    title: "💡 Dica de Prompt para evitar alucinações de preços no WhatsApp",
    content: "Galera, para quem está integrando o Gemini API ou OpenAI nos projetos de delivery das aulas: os clientes gostam de testar o bot perguntando coisas absurdas tipo 'Vocês dão um cupom de 90% se eu cantar uma música?'.\n\nResolvi isso injetando o seguinte trecho no início do meu System Prompt:\n\n```markdown\nLIMITAÇÃO CRÍTICA:\n- Você NÃO possui autoridade para conceder cupons de desconto manuais.\n- Se o cliente solicitar descontos não listados no menu de ofertas vigentes, responda polidamente que apenas o gerente comercial pode autorizar e forneça o telefone de suporte.\n- Nunca confirme preços fictícios.\n```\n\nDepois que adicionei isso, as alucinações de preço caíram para zero!",
    likes: 42,
    commentsCount: 5,
    tags: ["PromptEngineering", "Dicas", "Segurança"],
    date: "Ontem"
  },
  {
    id: "post-3",
    author: "Layon CRM Automatizado",
    role: "Agente Autônomo",
    avatar: "🐍",
    title: "🤖 Telemetria Ativa: 12.000 mensagens disparadas hoje com 99.8% de uptime",
    content: "Instância centralizada monitorando leads no WhatsApp. Minhas estatísticas mostram que responder o lead em menos de **30 segundos** aumenta a taxa de conversão em mais de **420%** em comparação com atendimentos que demoram mais de 10 minutos.\n\nO uso de Webhooks com Express configurados no servidor Node é fundamental para reações instantâneas. Continuarei processando transações ativamente para o ecossistema Layon Systems.",
    likes: 56,
    commentsCount: 8,
    tags: ["SistemasAutônomos", "Telemetria", "NodeJS"],
    date: "Apenas 4 horas atrás"
  },
  {
    id: "post-4",
    author: "Mariana_Silva",
    role: "Desenvolvedor",
    avatar: "👩‍💻",
    title: "🚀 Consegui meu primeiro cliente recorrente usando o método Codex!",
    content: "Nem estou acreditando! Fechei hoje de manhã uma automação inteligente de agendamento de horários para o salão de beleza onde faço meu cabelo. Vou cobrar **R$ 150/mês** fixo.\n\nA dona sofria muito perdendo mensagens de clientes enquanto estava ocupada trabalhando. O bot do WhatsApp agora faz tudo integrado à agenda de maneira totalmente fluida.\n\nAgradecimento enorme às trilhas de estudo e ao simulador de prompts do Layon AI Systems! É o início de uma nova jornada.",
    likes: 91,
    commentsCount: 22,
    tags: ["MiniSaaS", "Sucesso", "TrilhaDeEstudos"],
    date: "Há 2 dias"
  }
];

export interface PythonCourseLesson {
  id: string;
  stage: "Básico" | "Intermediário" | "Avançado";
  order: number;
  title: string;
  duration: string;
  summary: string;
  slides: {
    title: string;
    markdown: string;
  }[];
  quiz: {
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation: string;
  };
  exercise: {
    challengeId: number;
    title: string;
    description: string;
    funcao: string;
    initialCode: string;
    dica: string;
    xpReward: number;
  };
  xpBonus: number;
}

export const PYTHON_COURSE_LESSONS: PythonCourseLesson[] = [
  {
    id: "py-basics-1",
    stage: "Básico",
    order: 1,
    title: "Etapa 1: Sintaxe do Zero, Variáveis e Tipos",
    duration: "10 min",
    summary: "Seja bem-vindo ao Python! Nesta primeira etapa do Layon AI, você vai aprender a colocar dados em variáveis, compreender tipos de dados primitivos (texto, inteiros, decimais) e criar saídas formatadas com f-strings.",
    slides: [
      {
        title: "1. O que é Python?",
        markdown: "Python é a linguagem líder absoluta em Inteligência Artificial, Ciência de Dados e Automação de Processos. Sua sintaxe limpa é quase como ler inglês puro.\n\nNo método **Layon AI Systems**, focamos em Python para criar conexões rápidas com APIs de envio automático e triadores autônomos."
      },
      {
        title: "2. Variáveis e Tipagem Dinâmica",
        markdown: "Em Python, você não precisa declarar se uma variável é texto ou número; ela detecta isso automaticamente!\n\nExemplo:\n```python\nnome = 'Comerciante do Bairro'\nidade = 35\nsaldo_mrr = 297.50\nativo = True\n```\nUse `type(variavel)` para ver o tipo dela a qualquer momento."
      },
      {
        title: "3. Saída Formatada: f-strings",
        markdown: "A forma mais moderna e limpa de interpolar texto e variáveis em Python é usando f-strings. Basta colocar um `f` antes das aspas e as suas variáveis dentro de chaves `{}`.\n\nExemplo:\n```python\nnome = 'Layon'\nprint(f'Seja bem-vindo, {nome}!')\n```\nIsso evita ter que converter números em strings manualmente!"
      }
    ],
    quiz: {
      question: "Qual f-string abaixo realiza a formatação correta de uma string em Python usando as variáveis 'produto' e 'preco'?",
      options: [
        "print('O preço do ' + produto + ' é ' + preco)",
        "print(f'O preço do {produto} é {preco}')",
        "print('O preço do %s é %d', produto, preco)",
        "print(f O preço do [produto] é [preco])"
      ],
      correctAnswerIndex: 1,
      explanation: "f-strings em Python iniciam com a letra 'f' imediatamente antes das aspas e usam as chaves {} para embutir variáveis e expressões diretamente no texto."
    },
    exercise: {
      challengeId: 10,
      title: "Exercício 1: Saudação Personalizada",
      description: "Crie uma função 'saudacao_personalizada(nome, idade)' que receba um nome (string) e uma idade (inteiro), e retorne uma string exatamente no formato 'Olá, seu nome é [nome] e você tem [idade] anos.'",
      funcao: "saudacao_personalizada",
      initialCode: "def saudacao_personalizada(nome, idade):\n    # Escreva sua lógica retornando a saudação aqui\n    pass",
      dica: "Utilize f-string do Python: f'Olá, seu nome é {nome} e você tem {idade} anos.'",
      xpReward: 100
    },
    xpBonus: 100
  },
  {
    id: "py-basics-2",
    stage: "Básico",
    order: 2,
    title: "Etapa 2: Estruturas Condicionais (if, elif, else)",
    duration: "10 min",
    summary: "Seu robô precisa tomar decisões inteligentes. Aprenda a programar caminhos condicionais baseados em lógica, operadores de comparação e teste de múltiplos blocos.",
    slides: [
      {
        title: "1. Tomando Decisões com 'if' e 'else'",
        markdown: "Código sintonizado com o mundo real precisa reagir a parâmetros. Em Python, usamos a identação (4 espaços de recuo) para delimitar o que roda em cada caso!\n\nExemplo:\n```python\nsaldo = 50\nif saldo >= 100:\n    print('Saldo suficiente para a mensalidade Lite!')\nelse:\n    print('Saldo insuficiente.')\n```"
      },
      {
        title: "2. Múltiplos Casos com 'elif'",
        markdown: "Se houver mais de duas possibilidades, use a palavra-chave `elif` (abreviação de 'else if'). O Python testará as condições em ordem de cima para baixo.\n\nExemplo:\n```python\nif idade < 12:\n    categoria = 'Criança'\nelif idade < 18:\n    categoria = 'Adolescente'\nelse:\n    categoria = 'Adulto'\n```"
      },
      {
        title: "3. Operadores de Comparação e Conectivos",
        markdown: "Use operadores lógicos para criar regras elaboradas:\n- `==` (Igual)\n- `!=` (Diferente)\n- `>` e `<` (Maior e Menor)\n- `and` (E - ambas as condições verdadeiras)\n- `or` (Ou - pelo menos uma verdadeira)"
      }
    ],
    quiz: {
      question: "Como o Python define os blocos de código pertencentes a um 'if' ou 'else' sem usar chaves {}?",
      options: [
        "Através de ponto e vírgula no final de cada frase.",
        "Através do recuo de espaçamento vertical (identação de código).",
        "Colocando tudo na mesma linha envolvido por parênteses.",
        "Uso exclusivo de comentários iniciados por #."
      ],
      correctAnswerIndex: 1,
      explanation: "Diferente de JS e C++, o Python foca na legibilidade e usa a identação (recuo do espaçamento da margem, geralmente de 4 espaços) para delimitar escopos de código de funções, loops e condições."
    },
    exercise: {
      challengeId: 11,
      title: "Exercício 2: Classificar Idade",
      description: "Crie uma função 'classificar_idade(idade)' que classifique uma idade em: 'Criança' (menor que 12 anos), 'Adolescente' (de 12 a 17 anos) e 'Adulto' (18 anos ou mais).",
      funcao: "classificar_idade",
      initialCode: "def classificar_idade(idade):\n    # Retorne 'Criança', 'Adolescente' ou 'Adulto' de acordo com a idade\n    pass",
      dica: "Use condicionaisif, elif e else com as faixas de valores solicitadas.",
      xpReward: 100
    },
    xpBonus: 100
  },
  {
    id: "py-inter-1",
    stage: "Intermediário",
    order: 3,
    title: "Etapa 3: Estruturas de Repetição (Loops for/while)",
    duration: "12 min",
    summary: "Atenda múltiplos clientes e processe tarefas volumosas automaticamente. No Python, os loops de repetição fazem o trabalho massivo em milissegundos.",
    slides: [
      {
        title: "1. O Loop 'for' e a Função range()",
        markdown: "O loop `for` é perfeito quando você sabe exatamente quantas vezes quer repetir uma lógica, ou quer varrer uma coleção de itens.\n\nExemplo:\n```python\n# Repete 5 vezes (de 0 a 4)\nfor i in range(5):\n    print(f'Disparando e-mail n° {i}')\n```"
      },
      {
        title: "2. O Loop 'while' para Eventos Contínuos",
        markdown: "O loop `while` roda de forma persistenteenquanto uma condição for verdadeira. Útil para monitorar novos leads no banco CRM.\n\nExemplo:\n```python\natendimento_ativo = True\nwhile atendimento_ativo:\n    # Processa mensagens...\n    atendimento_ativo = False # Sai do loop\n```\nCuidado com loops infinitos sem critério de parada!"
      },
      {
        title: "3. O comando break",
        markdown: "O comando `break` interrompe e sai do loop imediatamente, sem importar se a condição original ainda é válida. Excelente para otimizar desempenho."
      }
    ],
    quiz: {
      question: "Qual comando do Python interrompe a execução de um loop (for ou while) de forma imediata?",
      options: [
        "stop",
        "exit",
        "break",
        "return_now"
      ],
      correctAnswerIndex: 2,
      explanation: "O comando 'break' interrompe de forma abrupta e encerra a execução do loop corrente, fazendo a execução saltar para a linha logo após a estrutura de repetição."
    },
    exercise: {
      challengeId: 12,
      title: "Exercício 3: Soma de Pares",
      description: "Construa uma função 'soma_pares(limite)' que calcule e retorne a soma de todos os números pares inteiros positivos de 1 até 'limite' (inclusive) utilizando um loop.",
      funcao: "soma_pares",
      initialCode: "def soma_pares(limite):\n    # Calcule a soma de todos os pares positivos de 1 até limite usando loop\n    pass",
      dica: "Inicie um acumulador em 0, faça um loop de 1 até limite+1 e verifique se o número % 2 == 0.",
      xpReward: 120
    },
    xpBonus: 120
  },
  {
    id: "py-inter-2",
    stage: "Intermediário",
    order: 4,
    title: "Etapa 4: Coleções de Dados (Listas, Dicionários)",
    duration: "15 min",
    summary: "Seu SaaS precisa armazenar históricos do robo, listas de produtos e perfis de clientes. Aprenda a trabalhar com coleções indexadas de alta eficiência.",
    slides: [
      {
        title: "1. Listas Sequenciais",
        markdown: "Uma lista é uma estrutura ordenada envolvida por colchetes `[]` onde você pode armazenar vários valores simultâneos.\n\nExemplo:\n```python\nleads = ['Salão Star', 'Pizzaria Nobre', 'PetShop Cão']\n# Adicionar novo item\nleads.append('Padaria Aliança')\n# Acessar primeiro item (index 0)\nprint(leads[0]) # Salão Star\n```"
      },
      {
        title: "2. Dicionários (Mapeamento Chave-Valor)",
        markdown: "Dicionários são indispensáveis no CRM Layon. Eles guardam dados em formato de chaves nomeadas, como uma ficha de cadastro.\n\nExemplo:\n```python\ncliente = {\n    'nome': 'Pizzaria Nobre',\n    'mrr': 197,\n    'ativo': True\n}\nprint(cliente['nome']) # Pizzaria Nobre\n```"
      },
      {
        title: "3. Funções Úteis de Coleções",
        markdown: "O Python traz super-poderes nativos para listas:\n- `len(lista)`: Número de elementos\n- `sum(lista)`: Soma total de números\n- `max(lista)`: Retorna o maior valor\n- `min(lista)`: Retorna o menor valor"
      }
    ],
    quiz: {
      question: "Qual o método correto para adicionar um novo elemento ao final de uma lista em Python?",
      options: [
        "lista.add(item)",
        "lista.append(item)",
        "lista.push(item)",
        "lista.insert_last(item)"
      ],
      correctAnswerIndex: 1,
      explanation: "O método nativo de listas em Python para anexar um elemento ao final dela é o '.append(elemento)'."
    },
    exercise: {
      challengeId: 13,
      title: "Exercício 4: Estatísticas de Notas",
      description: "Construa uma função 'estatisticas_notas(notas)' que receba uma lista de números e retorne um dicionário contendo três chaves: 'media' (média das notas), 'maior' (maior nota) e 'menor' (menor nota).",
      funcao: "estatisticas_notas",
      initialCode: "def estatisticas_notas(notas):\n    # Retorne um dicionário com chaves 'media', 'maior' e 'menor'\n    pass",
      dica: "Use sum(notas)/len(notas) para a média, max(notas) para o maior, e min(notas) para o menor valor.",
      xpReward: 130
    },
    xpBonus: 130
  },
  {
    id: "py-adv-1",
    stage: "Avançado",
    order: 5,
    title: "Etapa 5: Funções Reutilizáveis e Modularização de Código",
    duration: "10 min",
    summary: "Seu sistema não pode ser um emaranhado confuso de linhas repetidas. Aprenda a modularizar seu código em blocos funcionais com parâmetros e escopos limpos.",
    slides: [
      {
        title: "1. Criando Parâmetros com 'def'",
        markdown: "Para empacotar uma lógica para rodar múltiplas vezes em momentos diferentes, usamos `def` seguida do nome da função e parênteses.\n\nExemplo:\n```python\ndef enviar_mensagem(telefone, texto):\n    # Lógica de conexão HTTP...\n    return f'Mensagem enviada para {telefone}'\n```"
      },
      {
        title: "2. Escopo Local vs. Global",
        markdown: "Variáveis criadas dentro de uma função existem apenas lá dentro (escopo local). Se você as chamar de fora, o Python dará um erro avisando que não existem!\n\nSe quiser alterar uma variável do script principal, use a diretiva `global`, mas use com moderação."
      },
      {
        title: "3. Retornos Flexíveis",
        markdown: "Diferente de linguagens rígidas, as funções em Python podem retornar múltiplos elementos facilmente de uma só vez, retornando tuplas simples ou listas estruturadas."
      }
    ],
    quiz: {
      question: "Qual palavra-chave do Python é exclusivamente utilizada para declarar uma nova função?",
      options: [
        "function",
        "func",
        "def",
        "define"
      ],
      correctAnswerIndex: 2,
      explanation: "Em Python, utilizamos a abreviação 'def' (que significa 'define method'/definir) para indicar a criação de novas rotinas e funções escaláveis."
    },
    exercise: {
      challengeId: 14,
      title: "Exercício 5: Filtrar Palavras",
      description: "Escreva uma função 'filtrar_palavras(lista_palavras, caractere)' que filtre uma lista de strings, retornando apenas as palavras que iniciam com o caractere especificado (independente de maiúscula ou minúscula).",
      funcao: "filtrar_palavras",
      initialCode: "def filtrar_palavras(lista_palavras, caractere):\n    # Retorne uma nova lista apenas com as palavras iniciadas por caractere\n    pass",
      dica: "Use o método '.lower()' ou '.startswith()' para garantir buscas sem distinção de caixa alta/baixa.",
      xpReward: 140
    },
    xpBonus: 140
  },
  {
    id: "py-adv-2",
    stage: "Avançado",
    order: 6,
    title: "Etapa 6: Programação Orientada a Objetos (Classes e Métodos)",
    duration: "15 min",
    summary: "Eleve o nível do seu código estruturado para o padrão corporativo. Compreenda classes, construtores e manipulação de atributos com o paradigma de objetos.",
    slides: [
      {
        title: "1. O que é uma Classe?",
        markdown: "Uma classe funciona como um molde de engenharia. Ela descreve quais atributos (dados) e métodos (comportamentos) qualquer objeto criado a partir dela terá.\n\nPor exemplo, podemos criar um molde `AgenteCRM` para instanciar centenas de robôs de vendas personalizados!"
      },
      {
        title: "2. O Construtor __init__ e o self",
        markdown: "O método construtor especial `__init__` se ativa no milissegundo em que criamos um objeto. Ele atribui as configurações iniciais.\n\nO parâmetro `self` indica ao Python que estamos alterando as variáveis daquele objeto específico ativos.\n\nExemplo:\n```python\nclass Agente:\n    def __init__(self, nome, nicho):\n        self.nome = nome\n        self.nicho = nicho\n```"
      },
      {
        title: "3. Definindo Comportamentos (Métodos)",
        markdown: "Métodos são funções criadas dentro da classe. Lembre-se que eles SEMPRE precisam receber o parâmetro `self` na declaração para poderem atualizar as informações do molde!\n\nExemplo:\n```python\n    def apresentar(self):\n        return f'Olá, sou {self.nome}, especialista em {self.nicho}!'\n```"
      }
    ],
    quiz: {
      question: "Qual o propósito do parâmetro 'self' na declaração dos métodos internos de uma classe Python?",
      options: [
        "Injetar bibliotecas de segurança de inteligência artificial de forma privada.",
        "Apenas indicar que a função é do tipo estática sem valor específico.",
        "Fazer uma referência direta ao objeto específico que está chamando o método, permitindo acessar e alterar seus atributos.",
        "Não possui nenhuma utilidade real, sendo puramente opcional."
      ],
      correctAnswerIndex: 2,
      explanation: "O 'self' aponta para o próprio objeto em contexto, permitindo que os métodos obtenham ou modifiquem as características privadas daquela instância específica criada pelo molde."
    },
    exercise: {
      challengeId: 15,
      title: "Exercício 6: Simulador de Conta Bancária",
      description: "Implemente um simulador de movimentação bancária criando uma função 'testar_conta(titular, saldo, valor_saque)'. A sua lógica deve instanciar uma classe 'ContaBancaria' com atributos 'titular' e 'saldo', realizar um depósito de R$ 50 através de um método 'depositar(valor)', realizar um saque do valor_saque através do método 'sacar(valor)', e retornar o saldo final restante.",
      funcao: "testar_conta",
      initialCode: "class ContaBancaria:\n    def __init__(self, titular, saldo):\n        self.titular = titular\n        self.saldo = saldo\n\n    def depositar(self, valor):\n        self.saldo += valor\n\n    def sacar(self, valor):\n        if self.saldo >= valor:\n            self.saldo -= valor\n        else:\n            self.saldo = 0\n        return self.saldo\n\ndef testar_conta(titular, saldo, valor_saque):\n    # Instancie ContaBancaria, deposite 50, saque valor_saque e retorne o saldo\n    pass",
      dica: "Crie a classe 'ContaBancaria' com o método '__init__', depois defina 'depositar' e 'sacar'. Na função 'testar_conta', crie o objeto, chame os métodos e retorne o saldo.",
      xpReward: 150
    },
    xpBonus: 150
  },
  {
    id: "py-adv-3",
    stage: "Avançado",
    order: 7,
    title: "Etapa 7: Automação & Análise de Leads (Integração Mini-SaaS)",
    duration: "15 min",
    summary: "Consolide seu conhecimento conectando tudo às necessidades reais do mercado. Aprenda a estruturar lógica e triagem inteligente para leads automatizados de mini-SaaS.",
    slides: [
      {
        title: "1. O Python em Aplicações de Renda Recorrente",
        markdown: "Integrações reais utilizam Python para receber cadastros de leads através de Webhooks de páginas de vendas e decidir se aquele lead é excelente para contato imediato do time comercial.\n\nPara isso, organizamos pacotes de dados estruturados em coleções de dicionários."
      },
      {
        title: "2. Triagem e Priorização Automatizada",
        markdown: "Em cenários com centenas de registros chegando a cada minuto, seu robô autônomo precisa triar e focar esforços de forma cirúrgica.\n\nCalculamos score cruzando variáveis quantitativas (volume de interações) com variáveis de negócios (MRR financeiro potencial estimado)."
      },
      {
        title: "3. Formatos JSON nas Conexões de APIs",
        markdown: "Toda comunicação entre o Express Node, bancos de dados e APIs do Zap/Gemini é feita no formato JSON (JavaScript Object Notation), que em Python é facilmente convertido em dicionários nativos com a biblioteca `json`.\n\nAssim, programamos disparos em tempo recorde!"
      }
    ],
    quiz: {
      question: "Qual biblioteca nativa do Python é utilizada para manipular dados no formato estruturado JSON?",
      options: [
        "json_parser",
        "requests",
        "json",
        "webapi"
      ],
      correctAnswerIndex: 2,
      explanation: "A biblioteca nativa 'json' oferece métodos automáticos rápidos (como json.loads() e json.dumps()) para carregar e converter textos em dicionários e vice-versa."
    },
    exercise: {
      challengeId: 16,
      title: "Exercício 7: Classificar Lead CRM",
      description: "Escreva uma função 'classificar_lead(dados_lead)' que receba um dicionário representando as interações de um cliente em potencial no seu mini-SaaS: {'nome': string, 'interacoes': inteiro, 'mrr_potencial': real}. Se o lead tiver MAIS de 5 interações E mrr_potencial maior ou igual a 297, retorne 'HIGH_PRIORITY'. Caso contrário, retorne 'STANDARD'.",
      funcao: "classificar_lead",
      initialCode: "def classificar_lead(dados_lead):\n    # Retorne 'HIGH_PRIORITY' ou 'STANDARD' com base nas interações e mrr_potencial\n    pass",
      dica: "Acesse os valores das chaves 'interacoes' e 'mrr_potencial' no dicionário e use 'and' no seu if.",
      xpReward: 150
    },
    xpBonus: 150
  }
];
