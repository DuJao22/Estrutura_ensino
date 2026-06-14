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
