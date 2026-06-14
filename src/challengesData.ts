import { Challenge, Badge } from "./types";

export const AVAILABLE_CHALLENGES: Challenge[] = [
  {
    id: "portugol-multiplicacao-5x5",
    title: "Multiplicação com Variáveis (5 x 5)",
    description: "Crie um algoritmo simples em Português (ou JavaScript) para multiplicar dois valores numéricos básicos.\n\nEscreva as variáveis, multiplique-as e envie o resultado utilizando a instrução Pronto().\n\nExemplo:\nVariável = 5\nVariável2 = 5\n\nSoma = Variável . Variável2 \nPronto(Soma)",
    difficulty: "easy",
    language: "portugol",
    category: "Nível 0 — Fundamentos",
    xpReward: 50,
    initialCode: "Variável = 5\nVariável2 = 5\n\nSoma = Variável . Variável2\n\nPronto(Soma)",
    testCases: [
      { input: "Variáveis definidas como 5", output: "25" }
    ]
  },
  {
    id: "portugol-media-notas",
    title: "Divisão Inteligente (Média de Notas)",
    description: "Crie um script em Português para calcular a média aritmética de duas notas.\n\nAtribua o valor 8 para a primeira nota e 10 para a segunda nota. Some ambas, divida por 2 e retorne o resultado utilizando Pronto().\n\nExemplo:\nnota1 = 8\nnota2 = 10\n\nmedia = (nota1 + nota2) / 2\nPronto(media)",
    difficulty: "easy",
    language: "portugol",
    category: "Nível 0 — Fundamentos",
    xpReward: 50,
    initialCode: "nota1 = 8\nnota2 = 10\n\nmedia = (nota1 + nota2) / 2\n\nPronto(media)",
    testCases: [
      { input: "Notas 8 e 10", output: "9" }
    ]
  },
  {
    id: "bot-whatsapp-capture",
    title: "Bot de Atendimento Automático WhatsApp",
    description: "Escreva uma função em JavaScript que receba a mensagem recebida de um cliente e retorne a resposta automática ideal baseada em palavras-chave. Se a mensagem contiver 'preco' ou 'valor', retorne informações de planos de R$47. Se contiver 'suporte', direcione para o chat humano. Caso contrário, envie a saudação inicial do mini-SaaS convidando o usuário para testar a ferramenta gratuita de 10 minutos.",
    difficulty: "easy",
    language: "javascript",
    category: "Nível 1 — Gratuito",
    xpReward: 100,
    initialCode: `function responderLead(mensagem) {\n  // Converta para minúsculo e trate palavras-chave\n  const msg = mensagem.toLowerCase();\n  \n  if (msg.includes("preco") || msg.includes("valor")) {\n    return "O plano básico de automação custa apenas R$ 47 mensais!";\n  }\n  \n  // Escreva o restante da lógica de triagem aqui\n  return "Olá! Bem-vindo ao Layon AI Systems. Escreva 'preco' ou 'suporte' para iniciarmos.";\n}`,
    testCases: [
      { input: "'Quero saber o valor'", output: "'O plano básico de automação custa apenas R$ 47 mensais!'" },
      { input: "'Preciso de suporte técnico urgente'", output: "'Entrando em contato com nossa equipe de suporte manual...'" }
    ]
  },
  {
    id: "bot-restaurant-pizzaria",
    title: "Triador Inteligente de Pedidos (Pizza Bot)",
    description: "Escreva uma função em Python 'process_pizza_order(items_list, coupon_code)' que processa uma lista de itens de pedido de pizzaria e calcula o valor total. Cada pizza custa R$ 50 fixa. Se o cupom for 'PREMIUM20', aplique 20% de desconto integral no pedido. Caso contrário, adicione taxa de entrega fixa de R$ 7. Retorne o valor final formatado de forma limpa.",
    difficulty: "easy",
    language: "python",
    category: "Nível 2 — Produto de Entrada",
    xpReward: 120,
    initialCode: `def process_pizza_order(items_list, coupon_code):\n    # Sabendo que cada item custa 50, calcule o total e aplique desconto se o cupom for PREMIUM20\n    total_items = len(items_list) * 50\n    \n    # Escreva o cálculo aqui:\n    total_pago = total_items\n    return total_pago`,
    testCases: [
      { input: "['Calabresa', 'Mussarela'], 'PREMIUM20'", output: "80.0" },
      { input: "['Margherita'], 'NENHUM'", output: "57.0" }
    ]
  },
  {
    id: "saas-client-scheduler",
    title: "Agendador de Horários Evitando Conflitos",
    description: "Para um SaaS de agendamento automático de prestadores de serviços, crie uma função que receba um array de horários já reservados (ex: ['14:00', '15:00', '16:30']) e um horário desejado. Retorne true se o horário estiver perfeitamente disponível (mínimo 30 minutos de margem de qualquer reserva existente), ou false se causar colisão.",
    difficulty: "medium",
    language: "javascript",
    category: "Nível 2 — Produto de Entrada",
    xpReward: 180,
    initialCode: `function verificarDisponibilidade(horariosExistentes, horarioDesejado) {\n  // horarioDesejado formato HH:MM\n  // Dica: sinta-se livre para converter para minutos totais do dia para comparar distâncias\n  return true;\n}`,
    testCases: [
      { input: "['14:00', '15:00'], '14:15'", output: "false" },
      { input: "['14:00', '15:00'], '15:40'", output: "true" }
    ]
  },
  {
    id: "ia-prompt-sales",
    title: "Prompt Constructor de Vendas Inteligente",
    description: "SaaS Builders precisam estruturar variáveis dinâmicas de leads nas chamadas de IA. Escreva uma função TypeScript que receba o nome do lead, o nicho de trabalho (ex: 'Pizzaria', 'Clínica') e o faturamento atual estimado. O código deve retornar um Prompt estruturado para ser enviado ao Gemini gerando um discurso de vendas de automação irresistível focando em como bots salvam tempo e aumentam sua receita.",
    difficulty: "medium",
    language: "typescript",
    category: "Nível 3 — Produto Principal",
    xpReward: 200,
    initialCode: `function buildSalesPrompt(leadName: string, niche: string, revenue: number): string {\n  // Retorne uma mensagem rica e estruturada para a IA de conversão\n  return "";\n}`,
    testCases: [
      { input: "'Carlos', 'Pizzaria', 15000", output: "'Prompt direcionado ao Carlos no setor de Pizzaria com foco em automação de vendas'" }
    ]
  },
  {
    id: "saas-landing-page",
    title: "Conversor de Leads (Landing Page Base)",
    description: "Crie a estrutura CSS/HTML imersiva para a seção hero da Landing Page do seu bot. Ela deve ter uma chamada atraente de venda em display bold ('Sistemas que vendem por você'), um subtexto elegante descrevendo a automação de R$ 47 mensais, e um botão de ação com ícones de clique destacado em verde brilhante. Use classes utilitárias modernas do Tailwind.",
    difficulty: "medium",
    language: "html-css",
    category: "Nível 3 — Produto Principal",
    xpReward: 180,
    initialCode: `<div class="bg-zinc-900 border border-zinc-800 text-white rounded-3xl p-8 max-w-xl mx-auto shadow-2xl">\n  <!-- Títulos impactantes, descrição do SaaS e botões pulsantes -->\n</div>`,
    testCases: [
      { input: "Contém texto 'Preço' ou 'Automação'", output: "Válido" },
      { input: "Ação de CTA com classes de hover", output: "Válido" }
    ]
  },
  {
    id: "mini-crm-automation",
    title: "Automação de Lead Pipeline CRM (Clasificador)",
    description: "Crie uma função em Python 'classify_leads_by_level(leads_dict)' que recebe um dicionário de leads contendo nome e número de interações efetuadas. Leads com mais de 5 conversas na automação são classificados como 'Quente' (oportunidade de upgrade imediata para plano Premium), leads com 2 a 4 interações 'Morno' e menor que 2 'Frio'. Retorne a listagem organizada por categoria.",
    difficulty: "hard",
    language: "python",
    category: "Nível 3 — Produto Principal",
    xpReward: 260,
    initialCode: `def classify_leads_by_level(leads_dict):\n    # leads_dict formato {"João": 6, "Maria": 1}\n    # Retorne um dicionário classificado por nivel de compra\n    return {"Quente": [], "Morno": [], "Frio": []}`,
    testCases: [
      { input: "{'Felipe': 7, 'Ana': 3, 'Lucas': 1}", output: "{'Quente': ['Felipe'], 'Morno': ['Ana'], 'Frio': ['Lucas']}" }
    ]
  },
  {
    id: "premium-saas-metrics",
    title: "Cálculo Estatístico de Receita (MRR & Churn)",
    description: "A alma de um Mini-SaaS de sucesso é medir as métricas recorrentes corretas. Crie uma função em TypeScript que receba uma lista de assinaturas ativas com seus respectivos planos de valores e uma lista de cancelamento do mês corrente. Calcule e retorne o MRR (Monthly Recurring Revenue - Receita Mensal Recorrente) e a respectiva porcentagem estimada de cancelamentos (Churn rate).",
    difficulty: "hard",
    language: "typescript",
    category: "Nível 4 — Premium",
    xpReward: 320,
    initialCode: `interface Subscription { id: string; val: number; active: boolean; }\n\nfunction calculateSaaSMetrics(subs: Subscription[], canceledCount: number): { mrr: number; churnRate: number } {\n  // Escreva a lógica financeira aqui\n  return { mrr: 0, churnRate: 0 };\n}`,
    testCases: [
      { input: "[{id: '1', val: 97, active: true}, {id: '2', val: 47, active: true}], 1", output: "{mrr: 144, churnRate: 50.0}" }
    ]
  }
];

export const AVAILABLE_BADGES: Badge[] = [
  {
    id: "first_challenge",
    title: "Primeiro Robô Ativo",
    description: "Completou o seu primeiro bot de atendimento funcional nos desafios práticos.",
    icon: "Award",
    criteria: "Completar qualquer desafio de automação."
  },
  {
    id: "multi_lingual",
    title: "Engenheiro Poliglota de Bots",
    description: "Desenvolveu e integrou lógicas de automatizadores usando múltiplas tecnologias complementares.",
    icon: "Globe",
    criteria: "Resolver desafios em 3 ou mais linguagens."
  },
  {
    id: "ai_guided",
    title: "Mentor de Prompt",
    description: "Consumiu conselhos de IA para calibrar a lógica de conversão e estruturação de automações.",
    icon: "Bot",
    criteria: "Pedir dicas ao Mentor de IA."
  },
  {
    id: "master_coder",
    title: "Especialista em Mini-SaaS",
    description: "Mostrou total maestria na esteira de automações acumulando mais de 1000 pontos de XP de Renda.",
    icon: "Flame",
    criteria: "Acumular 1000+ pontos de XP total."
  },
  {
    id: "high_score",
    title: "Código Inabalável",
    description: "Seu sistema de vendas passou com nota excepcional acima de 90 pelo validador autônomo.",
    icon: "Zap",
    criteria: "Alcançar nota 90+ em uma submissão de automação."
  },
  {
    id: "portfolio_builder",
    title: "Arquiteto de Portfólio",
    description: "Formatou todo o seu portfólio de micro-SaaS e chatbots prontos para captação de clientes.",
    icon: "FileCode",
    criteria: "Visualizar ou exportar o código em Markdown."
  },
  {
    id: "github_synced",
    title: "Forjador de Código",
    description: "Sincronizou com êxito os dados públicos do seu GitHub na Codex Arena.",
    icon: "Github",
    criteria: "Sincronizar conta do GitHub."
  }
];

export const INITIAL_LEADERBOARD = [
  { id: "lead-1", name: "Layon AI Systems", xp: 1950, level: 6, avatar: "🤖", badgesCount: 6 },
  { id: "lead-2", name: "Gabriel DevRenda", xp: 1400, level: 5, avatar: "💰", badgesCount: 4 },
  { id: "lead-3", name: "Mariana BotSales", xp: 1100, level: 4, avatar: "🚀", badgesCount: 4 },
  { id: "lead-4", name: "Lucas AutoSaaS", xp: 950, level: 4, avatar: "🌐", badgesCount: 3 },
  { id: "lead-5", name: "Ana CRM-Expert", xp: 820, level: 3, avatar: "📊", badgesCount: 3 },
  { id: "lead-6", name: "TuringAutomation", xp: 580, level: 2, avatar: "⚙️", badgesCount: 2 },
  { id: "lead-7", name: "Foguete Sem Ré", xp: 350, level: 2, avatar: "🔥", badgesCount: 1 }
];
