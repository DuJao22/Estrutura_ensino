import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Sparkles, Terminal, ArrowRight, Bot, ChevronRight, 
  GraduationCap, ShieldCheck, Mail, Globe, Play, Trophy, Cpu,
  AlertTriangle, Send, Smartphone, MessageSquare, Check, CheckCheck, 
  DollarSign, ExternalLink, Lock, Plus, Search, Users
} from "lucide-react";
// @ts-ignore
import introAsset from "../assets/images/coding_academy_intro_1781666610320.jpg";

export const LayonBrandLogo: React.FC<{ className?: string }> = ({ className = "h-9 w-9" }) => {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="layon-purple-blue-brand" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" /> {/* purple-500 */}
          <stop offset="100%" stopColor="#3b82f6" /> {/* blue-500 */}
        </linearGradient>
      </defs>
      {/* Hexagonal outline with a gap in the upper right leg */}
      <path
        d="M 60 12 
           L 95 32 
           M 103 48
           L 103 88 
           L 60 113 
           L 17 88 
           L 17 38 
           L 60 12"
        stroke="url(#layon-purple-blue-brand)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Dot at upper right area */}
      <circle cx="102" cy="33" r="8" fill="#3b82f6" />
      
      {/* Code brackets </ > inside back in white */}
      <path
        d="M 45 48 L 33 60 L 45 72"
        stroke="white"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 75 48 L 87 60 L 75 72"
        stroke="white"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 65 44 L 55 76"
        stroke="white"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
};

interface LandingHeroViewProps {
  onStartCoding: () => void;
  onViewChallenges: () => void;
}

export const LandingHeroView: React.FC<LandingHeroViewProps> = ({ onStartCoding, onViewChallenges }) => {
  return (
    <div className="flex flex-col gap-12 w-full">
      {/* Hero Header Area */}
      <div className="relative overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950 px-6 py-16 md:py-24 md:px-12 flex flex-col lg:flex-row items-center gap-12 shadow-2xl">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 h-96 w-96 bg-purple-500/15 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 h-96 w-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3" />

        {/* Text Block LHS */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-grow max-w-xl text-left flex flex-col gap-6 relative z-10"
        >
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 text-xs text-purple-400 font-semibold tracking-wider uppercase font-mono max-w-fit">
            <Sparkles size={13} className="text-purple-400 animate-spin" />
            <span>Sistemas Autônomos de Ensino</span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-3xl font-extrabold tracking-tight text-white leading-tight">
            Aprenda programação <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-500 bg-clip-text text-transparent font-black">
              resolvendo desafios reais
            </span>
          </h2>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            Escreva código, resolva problemas de algoritmos estruturados e evolua todos os dias utilizando nossa infraestrutura de feedback e simulação automática de testes com o método do Layon AI Systems.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              onClick={onStartCoding}
              className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold px-8 py-4 rounded-xl transition duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 text-sm"
              id="hero-cta-comecar"
            >
              🚀 Começar gratuitamente <ChevronRight size={16} />
            </button>
            <button
              onClick={onViewChallenges}
              className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white font-semibold px-6 py-4 rounded-xl transition duration-200 border border-zinc-800 flex items-center justify-center gap-2 text-sm"
              id="hero-cta-desafios"
            >
              💻 Ver desafios
            </button>
          </div>
        </motion.div>

        {/* Code Block Illustration RHS */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full lg:max-w-md shrink-0 bg-zinc-900/90 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden relative group"
        >
          <div className="bg-zinc-950 border-b border-zinc-900 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/50" />
              <span className="text-[10px] text-zinc-400 font-mono ml-2">layon_arena_v2_intro.jpg</span>
            </div>
            <div className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono font-bold animate-pulse">
              ● ATIVO
            </div>
          </div>

          <div className="relative aspect-video w-full overflow-hidden">
            <img 
              src={introAsset} 
              alt="Layon AI Systems Coding Academy Intro" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none" />
          </div>

          <div className="bg-zinc-950 p-4 border-t border-zinc-900/60 font-mono text-[10px] text-zinc-400 flex justify-between items-center">
            <span>Visão Tática de Engenharia de Software</span>
            <span className="text-emerald-400 flex items-center gap-1 font-semibold font-mono">
              SISTEMA HOMOLOGADO
            </span>
          </div>
        </motion.div>
      </div>

      {/* PROMOTIONAL FREE Freelancer com IA PANEL */}
      <FreelancerIAPromoSection />

      {/* Dynamic Showcases & Metrics */}
      <section className="bg-zinc-900/40 border border-zinc-900/70 p-6 md:p-8 rounded-2xl text-left backdrop-blur-sm shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-900">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-emerald-500/10 border border-emerald-400/20 rounded-xl flex items-center justify-center text-lg text-emerald-400">
              <Bot size={18} />
            </div>
            <div>
              <h3 className="text-zinc-200 font-bold text-base">Instâncias de Micro-SaaS & Robôs Ativos</h3>
              <p className="text-zinc-400 text-xs">Simulação de telemetria geral de sistemas autônomos integrados</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] rounded-full font-bold font-mono">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            TELEMETRIA EM TEMPO REAL
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-zinc-950/80 p-4 border border-zinc-850 rounded-xl flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <span className="text-[10px] tracking-wider text-zinc-400 uppercase font-mono font-semibold">Agente Whatsapp CRM</span>
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 text-[8px] px-1.5 py-0.5 rounded font-mono uppercase font-bold">Estável</span>
            </div>
            <div>
              <div className="text-lg font-bold text-zinc-100">9.450 disparos executados</div>
              <p className="text-[10px] text-zinc-500 font-sans mt-1">Busca proativa de leads pelo Vercel</p>
            </div>
          </div>

          <div className="bg-zinc-950/80 p-4 border border-zinc-850 rounded-xl flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <span className="text-[10px] tracking-wider text-zinc-400 uppercase font-mono font-semibold">Restaurant Bot Mini-SaaS</span>
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 text-[8px] px-1.5 py-0.5 rounded font-mono uppercase font-bold">Rendimento</span>
            </div>
            <div>
              <div className="text-lg font-bold text-zinc-100">MRR R$ 14.800,00</div>
              <p className="text-[10px] text-zinc-500 font-sans mt-1">Sistemas geradores de receita sob IA</p>
            </div>
          </div>

          <div className="bg-zinc-950/80 p-4 border border-zinc-850 rounded-xl flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <span className="text-[10px] tracking-wider text-zinc-400 uppercase font-mono font-semibold">Plataforma Codex Arena</span>
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 text-[8px] px-1.5 py-0.5 rounded font-mono uppercase font-bold">Disponível</span>
            </div>
            <div>
              <div className="text-lg font-bold text-zinc-100">10 Desafios Livres</div>
              <p className="text-[10px] text-zinc-500 font-sans mt-1 font-mono">Consumindo SQLite em tempo real</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-900 mt-6 flex items-center justify-between flex-wrap gap-4 text-xs select-none">
          <span className="text-zinc-500">Alunos inscritos que codaram hoje: <strong className="text-zinc-300">1.450+</strong></span>
          <span className="text-zinc-500 font-mono text-[10px]">Layon AI Systems • Engenharia Focada</span>
        </div>
      </section>
    </div>
  );
};


interface AboutViewProps {
  onBackToHome: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onBackToHome }) => {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 text-left py-4">
      {/* Editorial Header */}
      <div className="flex flex-col gap-3 relative pb-6 border-b border-zinc-900">
        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono px-3 py-1 rounded-full uppercase font-bold max-w-fit">
          📖 SOBRE A LAYON AI SYSTEMS
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-white font-sans">
          Educação Baseada em Desafios Lógicos & Alta Performance
        </h2>
        <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
          Nossa plataforma foi concebida por especialistas em SEO técnico, arquitetura de sistemas com alta taxa de acerto lógicos e interfaces minimalistas focadas no aprendizado ágil.
        </p>
      </div>

      {/* Grid of Structural Elements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="bg-zinc-900/40 border border-zinc-905/70 p-5 rounded-2xl flex flex-col gap-3">
          <div className="h-8 w-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-sm font-bold text-emerald-400">
            ⚡
          </div>
          <h4 className="text-zinc-200 font-bold text-sm">Alta Performance e Otimização</h4>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Nossos templates são minificados nativamente, distribuídos por CDN de alta velocidade, e utilizam lazy loading de imagens, garantindo pontuações máximas no Google Lighthouse.
          </p>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-905/70 p-5 rounded-2xl flex flex-col gap-3">
          <div className="h-8 w-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-sm font-bold text-blue-400">
            🔍
          </div>
          <h4 className="text-zinc-200 font-bold text-sm">SEO Técnico Avançado</h4>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Inclusão nativa de marcações JSON-LD Google Schema (EducationalOrganization), tags canônicas precisas, tags dinâmicas de Open Graph, sitemap.xml estruturado e diretrizes de robôs atualizadas.
          </p>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-905/70 p-5 rounded-2xl flex flex-col gap-3">
          <div className="h-8 w-8 rounded-lg bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-sm font-bold text-yellow-500">
            🐍
          </div>
          <h4 className="text-zinc-200 font-bold text-sm">Motor Python para Iniciantes</h4>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Juiz virtual seguro em JavaScript/Python capaz de compilar localmente e em containeres suas submissões de código, oferecendo asserts precisos sobre as condições do problema.
          </p>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-905/70 p-5 rounded-2xl flex flex-col gap-3">
          <div className="h-8 w-8 rounded-lg bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-sm font-bold text-violet-400">
            🤖
          </div>
          <h4 className="text-zinc-200 font-bold text-sm">Instâncias de Inteligência Artificial</h4>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Automações inteligentes construídas sobre as melhores APIs do Google Gemini no backend, isoladas das interfaces clientes por privacidade e alto aproveitamento.
          </p>
        </div>
      </div>

      {/* Final Callout block */}
      <div className="bg-gradient-to-tr from-zinc-950 to-zinc-900/80 border border-zinc-900 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 mt-4">
        <div>
          <h4 className="text-zinc-200 font-bold text-sm font-sans">Pronto para codificar hoje mesmo?</h4>
          <p className="text-zinc-400 text-xs font-sans mt-0.5">Resolva seus primeiros desafios de loop, condicionais e recursões.</p>
        </div>
        <button
          onClick={onBackToHome}
          className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-6 py-3 rounded-lg text-xs transition duration-200"
        >
          Iniciar na Prática Agora
        </button>
      </div>
    </div>
  );
};


interface GuestLockViewProps {
  onGuestLogin: () => void;
  onSignUp: () => void;
  onLogIn: () => void;
}

export const GuestLockView: React.FC<GuestLockViewProps> = ({ onGuestLogin, onSignUp, onLogIn }) => {
  return (
    <div className="max-w-2xl mx-auto bg-zinc-950 border border-zinc-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl mt-12">
      {/* Decorative backing glow */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-emerald-500/10 to-transparent blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-2xl shadow-xl">
          🔒
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-emerald-400 tracking-wider uppercase font-mono">Modo de Avaliação</div>
          <h3 className="text-2xl font-bold text-white tracking-tight">Inscreva-se ou Entre como Convidado</h3>
          <p className="text-zinc-400 text-xs md:text-sm max-w-md leading-relaxed mx-auto">
            Para testar lógica, digitar funções, e rodar seus scripts no interpretador com análise estática em tempo real, você precisa estar logado na sua carteira de estudante.
          </p>
        </div>

        {/* Action Buttons Matrix */}
        <div className="w-full max-w-sm flex flex-col gap-3 pt-3">
          <button
            onClick={onGuestLogin}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-3.5 px-6 rounded-xl transition duration-150 transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 text-xs"
          >
            ⚡ Acessar como Convidado (Rápido - 1 Clique)
          </button>

          <div className="grid grid-cols-2 gap-3 mt-1">
            <button
              onClick={onSignUp}
              className="bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white font-semibold py-2.5 px-4 rounded-xl transition duration-150 border border-zinc-800 text-xs"
            >
              Criar Conta Grátis
            </button>
            <button
              onClick={onLogIn}
              className="bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white font-semibold py-2.5 px-4 rounded-xl transition duration-150 border border-zinc-800 text-xs"
            >
              Fazer Login
            </button>
          </div>
        </div>

        <span className="text-[10px] text-zinc-650 font-mono">Layon AI Systems • Protegido por criptografia local</span>
      </div>
    </div>
  );
};

// ==========================================
// CLIENT CHAT SIMULATOR & SUCCESS TOASTS
// ==========================================

export interface ChatMessage {
  id: string;
  sender: "client" | "freelancer";
  text: string;
  time: string;
  isAI?: boolean;
  isPix?: boolean;
}

export interface ClientChat {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: "online" | "offline" | "typing";
  unread?: boolean;
  service: string;
  price: string;
  messages: ChatMessage[];
  aiPrompt?: string;
  aiResponse?: string;
}

const MOCK_CHATS: ClientChat[] = [
  {
    id: "1",
    name: "Clara Azevedo (Agência Bold)",
    role: "Proprietária / Agência Digital",
    avatar: "👩‍💼",
    status: "online",
    unread: true,
    service: "Artigo SEO sobre IA nos Negócios",
    price: "R$ 80,00",
    aiPrompt: "Aja como redator SEO. Escreva um artigo impactante com subtítulos sobre 'Como Inteligência Artificial está transformando a gestão de pequenas agências em 2026', focado na palavra-chave 'IA em pequenas agências'.",
    aiResponse: "## O Futuro Agora: Como a IA está multiplicando lucros...\n\nO mercado de agências digitais em 2026 atingiu um ponto de inflexão. Aquelas que usam prompts inteligentes para gerar copies, relatórios e planejamentos estratégicos conseguem realizar entregas em minutos ao invés de semanas...",
    messages: [
      { id: "m1", sender: "client", text: "Oi! Preciso de um artigo urgente sobre Inteligência Artificial nos negócios de agência. Consegue me entregar ainda hoje? Máximo 1000 palavras.", time: "14:15" },
      { id: "m2", sender: "freelancer", text: "Oi Clara, consigo sim! Vou estruturar o SEO e te mando em alguns minutos.", time: "14:17" },
      { id: "m3", sender: "freelancer", text: "💡 PROCESSO IA: ChatGPT gerou o artigo em 15 segundos usando minha biblioteca de prompts secretos.", time: "14:21", isAI: true },
      { id: "m4", sender: "client", text: "Nossa, que rapidez incrível! Deixa eu abrir aqui para aprovação...", time: "14:23" },
      { id: "m5", sender: "client", text: "Ficou semplicemente fantástico! Gramática impecável e a leitura está super fluida. Valeu muito o investimento.", time: "14:25" },
      { id: "m6", sender: "client", text: "💵 COMPROVANTE DE TRANSFERÊNCIA PIX\nValor: R$ 80,00\nDestinatário: Você\nInstituição: Banco Digital\nSituação: EFETUADO COM SUCESSO", time: "14:26", isPix: true },
      { id: "m7", sender: "freelancer", text: "Perfeito, Clara! Fico feliz que gostou. Havendo mais demandas assim, é só mandar!", time: "14:28" }
    ]
  },
  {
    id: "2",
    name: "Marcos Silveira (E-comm)",
    role: "Gestor de Tráfego & E-commerce",
    avatar: "👨‍💻",
    status: "online",
    unread: false,
    service: "Copywriting de Página de Vendas",
    price: "R$ 120,00",
    aiPrompt: "Crie uma copy curta de vendas (landing page format) para um Smartwatch Pro. Use estrutura AIDA. Foco em alta produtividade, executivos, e durabilidade da bateria.",
    aiResponse: "🔥 ATENÇÃO: O Smartwatch que pensa por você...\n\nSua rotina exige alta performance. Pare de recarregar seu relógio todos os dias. Bateria de 14 dias de duração, monitoramento integrado por IA de nível militar...",
    messages: [
      { id: "m2-1", sender: "client", text: "Fala meu caro! Tem espaço na agenda? Preciso de uma copy de vendas de alta conversão para o nosso novo smartwatch hoje.", time: "10:02" },
      { id: "m2-2", sender: "freelancer", text: "Com certeza, Marcos. Qual o público-alvo principal e o diferencial?", time: "10:04" },
      { id: "m2-3", sender: "client", text: "Público executivo, focado em alta produtividade e bateria duradoura.", time: "10:05" },
      { id: "m2-4", sender: "freelancer", text: "💡 PROCESSO IA: Colei o prompt estratégico no ChatGPT e a copy foi gerada instantaneamente.", time: "10:08", isAI: true },
      { id: "m2-5", sender: "client", text: "Caramba, os gatilhos mentais ficaram brutais! Dá vontade de comprar até eu olhando ela.", time: "10:12" },
      { id: "m2-6", sender: "client", text: "💵 COMPROVANTE DE TRANSFERÊNCIA PIX\nValor: R$ 120,00\nDestinatário: Você\nSituação: ENVIADO VIA PIX", time: "10:13", isPix: true },
      { id: "m2-7", sender: "freelancer", text: "Pix recebido, valeu Marcos! Já deixei sua vaga garantida para os próximos da semana útil.", time: "10:15" }
    ]
  },
  {
    id: "3",
    name: "Dra. Sandra Ramos",
    role: "Nutricionista Clínica",
    avatar: "👩‍⚕️",
    status: "online",
    unread: false,
    service: "Roteiros de Vídeos Curtos (Tiktok / Reels)",
    price: "R$ 150,00",
    aiPrompt: "Aja como consultor de marketing. Escreva 5 roteiros curtos de reels de 30 segundos sobre hábitos saudáveis práticos para quem não tem tempo.",
    aiResponse: "### Vídeo 1: O mito da água quente...\n[MÚSICA ATRAENTE PRINCIPAL]\nGancho de 3 segundos: 'Se você bebe água com limão em jejum achando que emagrece, pare agora!'\nDesenvolvimento: Explicação científica expressa de 15 segundos...",
    messages: [
      { id: "m3-1", sender: "client", text: "Olá! Gostaria de encomendar 5 roteiros rápidos de vídeos curtos sobre hábitos saudáveis para meu consultório. Você faz?", time: "11:40" },
      { id: "m3-2", sender: "freelancer", text: "Olá Dra. Sandra! Faço sim. Todos estruturados com ganchos fortes nos primeiros 3 segundos para reter a atenção e legenda para postar.", time: "11:41" },
      { id: "m3-3", sender: "freelancer", text: "💡 PROCESSO IA: ChatGPT elaborou 5 roteiros criativos em segundos utilizando minhas fórmulas prontas.", time: "11:45", isAI: true },
      { id: "m3-4", sender: "client", text: "Adorei a criatividade! Os ganchos são sensacionais, vou gravar hoje mesmo.", time: "11:52" },
      { id: "m3-5", sender: "client", text: "💵 COMPROVANTE DE TRANSFERÊNCIA PIX\nValor: R$ 150,00\nDestinatário: Você\nInstituição: Banco Central / PIX", time: "11:55", isPix: true },
      { id: "m3-6", sender: "freelancer", text: "Muito obrigado, Dra. Sandra! Sucesso nas gravações e qualquer nova ideia estou aqui.", time: "11:57" }
    ]
  }
];

const STUDENT_TOASTS = [
  { id: 1, name: "Lucas Eduardo S.", city: "Belo Horizonte, MG", text: "Comprou o guia ontem e já faturou R$ 80 fazendo roteiros de IA!", icon: "💰" },
  { id: 2, name: "Juliana Medeiros", city: "São Paulo, SP", text: "Acabou de fechar uma copy de R$ 120 e recebeu pelo PIX na hora!", icon: "🔥" },
  { id: 3, name: "Mateus Ribeiro", city: "Porto Alegre, RS", text: "Abordou 5 empresas hoje de tarde e já fechou 1 artigo de R$ 80!", icon: "🚀" },
  { id: 4, name: "Dr. Amanda P.", city: "Rio de Janeiro, RJ", text: "Já faturou R$ 450 esta semana vendendo posts com ChatGPT!", icon: "⭐" },
  { id: 5, name: "Thiago Mendes", city: "Curitiba, PR", text: "Nenhuma experiência antes, mas copiou os scripts e ganhou R$ 100 hoje!", icon: "⚡" }
];

export const ClientChatSimulator: React.FC = () => {
  const [selectedId, setSelectedId] = useState("1");
  const [activeTab, setActiveTab] = useState<"chat" | "prompt">("chat");
  const selectedChat = MOCK_CHATS.find((c) => c.id === selectedId) || MOCK_CHATS[0];
  const salesLink = "https://landing-page-freelancer-com-i-a.vercel.app/";

  return (
    <div className="bg-zinc-900/60 border border-zinc-900 rounded-3xl overflow-hidden backdrop-blur-sm shadow-2xl flex flex-col w-full" id="client-chat-simulator">
      {/* Header Panel */}
      <div className="bg-zinc-950 border-b border-zinc-900 p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <MessageSquare size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-zinc-100 font-bold text-sm md:text-base font-sans leading-none">
                Painel do Freelancer IA
              </h4>
              <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-[9px] font-mono px-1.5 py-0.5 rounded font-black uppercase">
                Em Tempo Real
              </span>
            </div>
            <p className="text-zinc-400 text-xs mt-0.5">
              Simulador real de prospecção e faturamento usando nossa metodologia de IA.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right hidden md:block">
            <span className="text-[10px] block font-mono text-zinc-500">Saldo Pendente PIX</span>
            <span className="text-emerald-400 font-bold font-mono text-sm">R$ {MOCK_CHATS.reduce((prev, cur) => prev + Number(cur.price.replace("R$ ", "").replace(",00", "")), 0)},00</span>
          </div>
          <span className="text-xs bg-zinc-900 border border-zinc-800 px-2.5 py-1.5 rounded-lg font-mono text-zinc-300 font-bold shrink-0">
            💬 3 Clientes Ganhando
          </span>
        </div>
      </div>

      {/* Main Simulator Working Area */}
      <div className="grid grid-cols-1 md:grid-cols-12 md:h-[480px]">
        
        {/* Chat List Column (md:span-4) */}
        <div className="md:col-span-4 border-r border-zinc-900 bg-zinc-950/40 flex flex-col pointer-events-auto">
          <div className="p-3 border-b border-zinc-900">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 text-zinc-500 h-3.5 w-3.5" />
              <input 
                type="text" 
                placeholder="Pesquisar conversas..." 
                className="w-full bg-zinc-900/60 border border-zinc-800 rounded-lg py-1.5 pl-8 pr-3 text-xs text-zinc-300 placeholder-zinc-500 font-sans focus:outline-none focus:border-zinc-700"
                disabled
              />
            </div>
          </div>

          <div className="flex flex-col overflow-y-auto divide-y divide-zinc-900/40 max-h-[160px] md:max-h-none">
            {MOCK_CHATS.map((chat) => {
              const isSelected = chat.id === selectedId;
              const lastMessage = chat.messages[chat.messages.length - 1];
              return (
                <button
                  key={chat.id}
                  onClick={() => setSelectedId(chat.id)}
                  className={`w-full text-left p-3.5 flex items-start gap-3 transition ${
                    isSelected ? "bg-zinc-900/80 border-l-3 border-emerald-500" : "hover:bg-zinc-900/30"
                  }`}
                >
                  <span className="text-2xl shrink-0 select-none bg-zinc-900/80 h-9 w-9 rounded-xl flex items-center justify-center border border-zinc-800 shadow-inner">
                    {chat.avatar}
                  </span>
                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-bold text-zinc-300 truncate">{chat.name}</h5>
                      <span className="text-[9px] font-mono text-zinc-650">{chat.price}</span>
                    </div>
                    <p className="text-[10px] text-zinc-500 truncate leading-snug">
                      {chat.service}
                    </p>
                    <div className="flex items-center justify-between pt-0.5">
                      <span className="text-[9px] text-zinc-500 font-mono tracking-tight shrink-0 uppercase">{chat.role}</span>
                      {chat.unread && (
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Messaging Box Column (md:span-8) */}
        <div className="md:col-span-8 flex flex-col bg-zinc-900/20 h-full justify-between">
          
          {/* Header of Active Chat */}
          <div className="bg-zinc-950/80 border-b border-zinc-900 p-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-2xl select-none">{selectedChat.avatar}</span>
              <div>
                <h5 className="text-xs font-bold text-zinc-200">{selectedChat.name}</h5>
                <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                  <span>{selectedChat.service} • Pago via Pix</span>
                </span>
              </div>
            </div>
            
            {/* View Switching Tab Button */}
            <div className="flex gap-1 bg-zinc-900 p-0.5 rounded-lg border border-zinc-800">
              <button
                onClick={() => setActiveTab("chat")}
                className={`px-2.5 py-1 rounded text-[10px] font-bold font-sans transition ${
                  activeTab === "chat" ? "bg-emerald-500 text-zinc-950" : "text-zinc-400 hover:text-white"
                }`}
              >
                Conversa Clinte
              </button>
              <button
                onClick={() => setActiveTab("prompt")}
                className={`px-2.5 py-1 rounded text-[10px] font-bold font-sans transition ${
                  activeTab === "prompt" ? "bg-purple-500 text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                Prompt Usado ({selectedChat.id === "1" ? "Redator" : selectedChat.id === "2" ? "Copy" : "Roteiro"})
              </button>
            </div>
          </div>

          {/* Active Messages Sandbox */}
          {activeTab === "chat" ? (
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 flex flex-col max-h-[280px] md:max-h-none">
              <div className="text-zinc-650 text-[10px] text-center font-mono py-1 border-b border-zinc-900/30">
                🔒 CONVERSA OFICIAL CRIPTOGRAFADA • PÚBLICO E ANÔNIMO
              </div>
              
              {selectedChat.messages.map((m) => {
                const isFreelancer = m.sender === "freelancer";
                return (
                  <div
                    key={m.id}
                    className={`flex flex-col max-w-[85%] ${
                      isFreelancer ? "self-end items-end" : "self-start items-start"
                    }`}
                  >
                    <div
                      className={`rounded-2xl p-3 text-xs leading-relaxed ${
                        m.isAI
                          ? "bg-purple-950/20 border border-purple-500/20 text-purple-300 font-mono shadow-inner text-[11px]"
                          : m.isPix
                          ? "bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 font-mono text-[11px] font-medium"
                          : isFreelancer
                          ? "bg-emerald-500 text-zinc-950 font-medium"
                          : "bg-zinc-950 border border-zinc-900 text-zinc-300"
                      }`}
                    >
                      {m.isAI && <span className="text-purple-400 font-black block mb-1">🤖 AUTOMAÇÃO DE INTELIGÊNCIA ARTIFICIAL:</span>}
                      {m.isPix && <span className="text-emerald-400 font-black block mb-1">💸 COMPROVADO E LIQUIDADO:</span>}
                      
                      <p className="whitespace-pre-line">{m.text}</p>
                    </div>
                    <span className="text-[9px] text-zinc-500 mt-1 font-mono flex items-center gap-1">
                      <span>{m.time}</span>
                      {isFreelancer && <CheckCheck size={11} className={m.isAI ? "text-purple-400" : "text-emerald-400"} />}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[280px] md:max-h-none text-left">
              <div className="space-y-1.5 bg-zinc-950/60 p-3 rounded-2xl border border-zinc-900">
                <span className="text-[9px] font-bold text-purple-400 font-mono tracking-wider uppercase">
                  ⚡ PROMPT COPIADO DO GUIA (ENTRADA DO FREELANCER):
                </span>
                <p className="text-[11px] text-zinc-300 font-mono italic leading-relaxed">
                  "{selectedChat.aiPrompt}"
                </p>
              </div>

              <div className="space-y-1.5 bg-purple-950/5 p-3 rounded-2xl border border-purple-900/20">
                <span className="text-[9px] font-bold text-emerald-400 font-mono tracking-wider uppercase">
                  🤖 ENTREGA DA INTELIGÊNCIA ARTIFICIAL (RETORNO IMEDIATO):
                </span>
                <p className="text-[10px] text-zinc-400 font-mono leading-relaxed max-h-[160px] overflow-y-auto whitespace-pre-line bg-zinc-950/30 p-2.5 rounded-xl border border-zinc-900">
                  {selectedChat.aiResponse}
                </p>
                <div className="text-[9px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded inline-block font-mono font-bold mt-1">
                  ✓ Gerado em menos de 10 segundos
                </div>
              </div>
            </div>
          )}

          {/* Action Call to Action Card in chat sandbox bottom footer */}
          <div className="border-t border-zinc-900 bg-zinc-950/40 p-4 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3.5">
            <div className="space-y-0.5 text-left w-full sm:w-auto">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-emerald-400">ABORDAGENS QUE FECHAM PROPOSTAS NA HORA</span>
              </div>
              <p className="text-[10px] text-zinc-400 leading-normal max-w-sm">
                Copie nossos exatos scripts prontos de venda e fórmulas de prompts do ChatGPT para colocar dinheiro no seu bolso hoje!
              </p>
            </div>
            
            <a
              href={salesLink}
              target="_blank"
              style={{ textDecoration: 'none' }}
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-black text-center px-5 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-500/10 transition group uppercase"
              id="cta-simulated-chat"
            >
              <span>Copiar Método Completo</span>
              <ArrowRight size={13} className="text-zinc-950 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

        </div>

      </div>

    </div>
  );
};

export const LiveSuccessToasts: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Stage 1: show toast after 3s
    const initialDelay = setTimeout(() => {
      setVisible(true);
    }, 4000);

    // Dynamic rotation cycle
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % STUDENT_TOASTS.length);
        setVisible(true);
      }, 800); // fade out then back in with new
    }, 11000);

    return () => {
      clearTimeout(initialDelay);
      clearInterval(interval);
    };
  }, []);

  const currentToast = STUDENT_TOASTS[currentIndex];
  const salesLink = "https://landing-page-freelancer-com-i-a.vercel.app/";

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 50, y: 0 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className="fixed bottom-6 right-6 z-50 max-w-sm bg-zinc-950/95 border border-emerald-500/30 p-4 rounded-2xl shadow-2xl backdrop-blur-md flex gap-3 text-left shadow-emerald-500/5 select-none"
    >
      <div className="h-9 w-9 shrink-0 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-lg shadow-inner">
        {currentToast.icon}
      </div>
      <div className="space-y-1 min-w-0">
        <div className="flex justify-between items-baseline gap-2">
          <span className="text-[10px] text-zinc-300 font-bold font-sans truncate">{currentToast.name}</span>
          <span className="text-[8px] text-emerald-400 font-mono font-bold shrink-0 bg-emerald-500/10 border border-emerald-500/15 px-1 py-0.2 rounded uppercase">Aluno</span>
        </div>
        <p className="text-[11px] text-zinc-400 leading-snug">
          {currentToast.text}
        </p>
        <div className="flex justify-between items-center pt-1 border-t border-zinc-900 mt-1">
          <span className="text-[9px] text-zinc-500 font-mono">{currentToast.city}</span>
          <a
            href={salesLink}
            target="_blank"
            style={{ textDecoration: 'none' }}
            rel="noopener noreferrer"
            className="text-[9px] text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-0.5 transition uppercase"
          >
            <span>Quero Fazer Igual</span>
            <ExternalLink size={8} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export const FreelancerIAPromoSection: React.FC = () => {
  // Timer Countdown state (10:53 initial = 653 seconds)
  const [secondsLeft, setSecondsLeft] = useState(653);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) return 653; // reset to loop nicely in preview
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // Simulator state
  const [price, setPrice] = useState(50);
  const [deliveries, setDeliveries] = useState(5);

  const weeklyEarnings = price * deliveries;
  const monthlyEarnings = Math.round(price * deliveries * 4.3);
  const dailyAverageBase = Number((weeklyEarnings / 7).toFixed(2));

  // Determine helper text based on price
  const getPriceHelper = (p: number) => {
    if (p < 30) return "Posters / Textos / Redações básicas";
    if (p < 80) return "Artigos SEO / E-mails de vendas";
    if (p < 120) return "Roteiros de vídeo / Landing pages simples";
    return "Landing pages profissionais / Packs premium";
  };

  const getDeliveriesHelper = (d: number) => {
    if (d <= 2) return "Ritmo super leve (Algumas horas)";
    if (d <= 5) return "1 entrega por dia útil (Consistente)";
    if (d <= 10) return "Focado (Trabalho consistente nas horas vagas)";
    return "Múltiplos clientes ativos";
  };

  const salesLink = "https://landing-page-freelancer-com-i-a.vercel.app/";

  return (
    <div className="flex flex-col gap-8 w-full text-left" id="freelancer-ia-promo-section">
      
      {/* Floating real-time success toasts in the corner */}
      <LiveSuccessToasts />
      
      {/* Dynamic CTA Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-emerald-950/20 p-6 md:p-8 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl"
      >
        <div className="absolute top-0 right-0 h-48 w-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-start gap-4 z-10">
          <div className="h-12 w-12 shrink-0 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl flex items-center justify-center text-xl text-emerald-400">
            🔥
          </div>
          <div className="space-y-1">
            <span className="bg-emerald-500/10 text-emerald-400 font-mono text-[9px] px-2 py-0.5 rounded border border-emerald-500/20 font-bold uppercase tracking-wider">
              Vagas com Desconto Limitadas — 2026
            </span>
            <h3 className="text-zinc-100 font-bold text-lg md:text-xl font-sans tracking-tight">
              Ganhe até R$100 por dia usando Inteligência Artificial
            </h3>
            <p className="text-zinc-400 text-xs md:text-sm max-w-xl leading-relaxed">
              Aprenda a prestar serviços simples de altíssima busca no mercado com o ChatGPT e comece a faturar ainda hoje de forma 100% remota.
            </p>
          </div>
        </div>
        <a 
          href={salesLink}
          target="_blank"
          style={{ textDecoration: 'none' }}
          rel="noopener noreferrer"
          className="shrink-0 w-full md:w-auto bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-black px-8 py-4 rounded-xl text-xs md:text-sm tracking-wide text-center shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 group transition duration-200 z-10"
          id="cta-mini-banner"
        >
          <span>QUERO COMEÇAR HOJE</span>
          <ChevronRight size={16} className="text-zinc-950 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </motion.div>

      {/* Main Beautiful Sales Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (Content and Core Selling Points) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Card: Hard Reality & Solution */}
          <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 md:p-8 flex flex-col gap-6 backdrop-blur-sm">
            <div className="space-y-1">
              <div className="text-xs font-bold text-rose-400 font-mono tracking-wider uppercase flex items-center gap-1.5">
                <AlertTriangle size={12} className="text-rose-400 animate-pulse" />
                Um Alerta Importante
              </div>
              <h4 className="text-zinc-200 font-bold text-lg md:text-xl tracking-tight">
                Você está deixando dinheiro na mesa…
              </h4>
            </div>

            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              Enquanto você perde tempo tentando descobrir formas complexas ou milagrosas de ganhar dinheiro online, outras pessoas estão usando a Inteligência Artificial para realizar serviços simples e sendo pagas todos os dias via PIX.
            </p>

            {/* Quick Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl flex items-start gap-3">
                <div className="h-6 w-6 rounded-md bg-emerald-500/10 flex items-center justify-center text-xs text-emerald-400 shrink-0">✓</div>
                <div>
                  <h5 className="text-zinc-200 text-[11px] font-bold">Sem Barreiras</h5>
                  <p className="text-zinc-500 text-[10px] mt-0.5 leading-tight">Sem faculdade ou diplomas caros para escrever ou criar.</p>
                </div>
              </div>
              <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl flex items-start gap-3">
                <div className="h-6 w-6 rounded-md bg-emerald-500/10 flex items-center justify-center text-xs text-emerald-400 shrink-0">✓</div>
                <div>
                  <h5 className="text-zinc-200 text-[11px] font-bold">Fácil Início</h5>
                  <p className="text-zinc-500 text-[10px] mt-0.5 leading-tight">A IA cuida da complexidade gramatical e criativa.</p>
                </div>
              </div>
              <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl flex items-start gap-3">
                <div className="h-6 w-6 rounded-md bg-emerald-500/10 flex items-center justify-center text-xs text-emerald-400 shrink-0">✓</div>
                <div>
                  <h5 className="text-zinc-200 text-[11px] font-bold">Zero Risco</h5>
                  <p className="text-zinc-500 text-[10px] mt-0.5 leading-tight">Sem criar vídeos, sem aparecer e sem investir estoque.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card: Process Distribution (IA vs Us) */}
          <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 md:p-8 flex flex-col gap-6 backdrop-blur-sm">
            <h4 className="text-zinc-100 font-bold text-base md:text-lg tracking-tight flex items-center gap-2">
              <span>PRODUÇÃO DE CONTEÚDO OTIMIZADA</span>
            </h4>
            <p className="text-zinc-400 text-xs md:text-sm">
              "Mas eu não sei nada e nunca trabalhei com internet..." 
              <span className="text-emerald-400 font-bold block mt-1">E você não precisa saber! A Inteligência Artificial faz todo o trabalho duro e técnico por você.</span>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
              {/* IA Work */}
              <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-2xl flex flex-col gap-3">
                <span className="text-[10px] font-bold text-zinc-300 font-mono tracking-wider border-b border-zinc-900 pb-1.5 block">
                  TRABALHO DA IA <span className="text-purple-400 font-black">(95% do Processo)</span>
                </span>
                <div className="space-y-2 text-zinc-400 text-[11px]">
                  <div className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold shrink-0">•</span>
                    <span>Escreve textos com gramática irretocável</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold shrink-0">•</span>
                    <span>Cria copies de vendas de alta conversão</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold shrink-0">•</span>
                    <span>Gera roteiros estratégicos estruturados de vídeo</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold shrink-0">•</span>
                    <span>Corrige erros ortográficos e adapta tom de voz</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold shrink-0">•</span>
                    <span>Traduz e revisa artigos com fluidez profissional</span>
                  </div>
                  <div className="pt-2 font-mono text-[9px] text-emerald-400 font-bold">
                    ✓ Automatizado instantaneamente
                  </div>
                </div>
              </div>

              {/* Your Work */}
              <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-2xl flex flex-col gap-3 justify-between">
                <div>
                  <span className="text-[10px] font-bold text-zinc-300 font-mono tracking-wider border-b border-zinc-900 pb-1.5 block">
                    SEU ÚNICO TRABALHO <span className="text-emerald-400 font-black">(Apenas 5%)</span>
                  </span>
                  <div className="space-y-2 text-zinc-400 text-[11px] mt-2">
                    <div className="flex items-start gap-2">
                      <span className="h-4 w-4 bg-emerald-500/10 rounded-full flex items-center justify-center font-mono font-bold text-[9px] text-emerald-400 shrink-0">1</span>
                      <div>
                        <strong className="text-zinc-200">Copiar o resultado:</strong> Basta copiar o texto gerado instantaneamente no painel da IA.
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="h-4 w-4 bg-emerald-500/10 rounded-full flex items-center justify-center font-mono font-bold text-[9px] text-emerald-400 shrink-0">2</span>
                      <div>
                        <strong className="text-zinc-200">Adaptar poucos detalhes:</strong> Revisar levemente conforme solicitado pelo cliente.
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="h-4 w-4 bg-emerald-500/10 rounded-full flex items-center justify-center font-mono font-bold text-[9px] text-emerald-400 shrink-0">3</span>
                      <div>
                        <strong className="text-zinc-200">Entregar e receber:</strong> Faturar o pagamento acertado via Pix diretamente.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-1.5 font-mono text-[9px] text-yellow-400 font-bold border-t border-zinc-900 flex items-center gap-1">
                  <span>⭐ Nenhuma linha de código exigida</span>
                </div>
              </div>
            </div>
            
            {/* Fluxo Simplificado de 3 Passos */}
            <div className="bg-zinc-950 p-5 border border-zinc-900 rounded-2xl">
              <span className="text-xs font-bold text-zinc-300 font-mono tracking-wider block mb-4 border-b border-zinc-900 pb-2">
                🔄 FLUXO SIMPLIFICADO: COMO FUNCIONA NA PRÁTICA?
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <div className="text-emerald-400 font-mono font-extrabold text-sm opacity-90">PASSO 01</div>
                  <h6 className="text-zinc-200 text-xs font-bold">Use IA para gerar o conteúdo</h6>
                  <p className="text-zinc-500 text-[10px] leading-relaxed">Com nossos prompts prontos, você digita poucas palavras e o ChatGPT cria textos, posts ou roteiros em segundos.</p>
                </div>
                <div className="space-y-1">
                  <div className="text-emerald-400 font-mono font-extrabold text-sm opacity-90">PASSO 02</div>
                  <h6 className="text-zinc-200 text-xs font-bold">Ofereça para clientes</h6>
                  <p className="text-zinc-500 text-[10px] leading-relaxed">Copie o nosso script de abordagem premiado e ofereça para agências e negócios locais que precisam desesperadamente desse trabalho.</p>
                </div>
                <div className="space-y-1">
                  <div className="text-emerald-400 font-mono font-extrabold text-sm opacity-90">PASSO 03</div>
                  <h6 className="text-zinc-200 text-xs font-bold">Recebe o pagamento</h6>
                  <p className="text-zinc-500 text-[10px] leading-relaxed">O cliente aprova o material gerado pela IA, transfere o valor combinado via PIX e você lucra sem limite de escala.</p>
                </div>
              </div>
            </div>
          </div>

          {/* REAL TIME CONVERSATIONS SIMULATOR CARD */}
          <ClientChatSimulator />

          {/* Interactive Simulation Panel */}
          <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 md:p-8 flex flex-col gap-5 backdrop-blur-sm">
            <div className="flex justify-between items-center">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-emerald-400 font-mono tracking-wider uppercase">Simulador Financeiro</span>
                <h4 className="text-zinc-200 font-bold text-base md:text-lg tracking-tight">
                  Simule Seu Faturamento Próprio
                </h4>
              </div>
              <span className="text-lg">📊</span>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed">
              Veja o impacto de poucas entregas por semana nos seus ganhos. Não é sobre sorte, é pura execução matemática simples.
            </p>

            <div className="flex flex-col gap-6 bg-zinc-950 p-4 rounded-2xl border border-zinc-900">
              <div className="space-y-4">
                {/* Price Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-300 font-medium">Preço cobrado por entrega:</span>
                    <span className="text-emerald-400 font-mono font-bold text-xs bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      R$ {price}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="150"
                    step="5"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
                    <span>R$ 15 (Mais barato)</span>
                    <span className="text-zinc-400 font-semibold">{getPriceHelper(price)}</span>
                    <span>R$ 150 (Premium)</span>
                  </div>
                </div>

                {/* Count Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-300 font-medium">Entregas que realiza por semana:</span>
                    <span className="text-emerald-400 font-mono font-bold text-xs bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      {deliveries} entregas
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="14"
                    step="1"
                    value={deliveries}
                    onChange={(e) => setDeliveries(Number(e.target.value))}
                    className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[9px] text-zinc-500 font-mono">
                    <span>1 por semana (Mínimo)</span>
                    <span className="text-zinc-400 font-semibold">{getDeliveriesHelper(deliveries)}</span>
                    <span>14 por semana (Focado)</span>
                  </div>
                </div>
              </div>

              {/* Simulation Result Displays */}
              <div className="pt-3.5 border-t border-zinc-900 grid grid-cols-3 gap-2.5 items-center justify-between text-left">
                <div>
                  <span className="text-[9px] text-zinc-500 block uppercase font-mono tracking-wider">Faturamento Semanal</span>
                  <span className="text-zinc-100 font-bold text-sm font-mono block leading-none mt-1">
                    R$ {weeklyEarnings.toLocaleString("pt-BR")},00
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-zinc-500 block uppercase font-mono tracking-wider">Média Diária</span>
                  <span className="text-zinc-100 font-bold text-sm font-mono block leading-none mt-1">
                    R$ {dailyAverageBase.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="bg-emerald-500/5 border border-emerald-500/20 p-2 rounded-xl text-right">
                  <span className="text-[8px] text-emerald-400 block uppercase font-mono tracking-wider font-extrabold leading-none">PROJEÇÃO MENSAL</span>
                  <span className="text-emerald-400 font-mono font-extrabold text-base block mt-1 leading-none">
                    R$ {monthlyEarnings.toLocaleString("pt-BR")},00
                  </span>
                </div>
              </div>

              <div className="bg-zinc-900/40 p-3 rounded-lg text-[10px] text-zinc-400 border-l border-emerald-500 leading-relaxed font-sans">
                💡 <strong className="text-emerald-400">Escala de Ganhos:</strong> Com apenas 1 cliente recorrente simples por dia, você facilmente atinge mais de <strong className="text-white">R$ 100/dia</strong> com serviços rápidos assistidos por IA de forma 100% anônima e remota.
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (Modules, Bonuses and Checkout Offer) */}
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6">
          
          {/* Card: What You Will Learn (Modules) */}
          <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 backdrop-blur-sm">
            <h4 className="text-zinc-100 font-bold text-xs tracking-widest font-mono uppercase pb-3 border-b border-zinc-900 mb-4 flex items-center justify-between">
              <span>📘 CONTEÚDO DETALHADO DO GUIA</span>
              <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-mono font-bold">ACESSO VITALÍCIO</span>
            </h4>
            <div className="space-y-2.5">
              {[
                { tag: "MÓDULO 1", title: "Como ganhar dinheiro com IA", desc: "Como as ferramentas generativas se transformam em geradoras de riqueza no mercado digital de forma prática." },
                { tag: "MÓDULO 2", title: "Serviços simples que vendem rápido", desc: "Conheça os nichos mais quentes: redação de posts, tradução de materiais, transcrições e criação de prompts." },
                { tag: "MÓDULO 3", title: "Encontrar clientes todos os dias", desc: "Método prático para captar clientes em plataformas como Workana, 99Freelas, Fiverr e redes sociais." },
                { tag: "MÓDULO 4", title: "Scripts prontos de abordagem", desc: "Copie e cole nossas mensagens validadas que fazem as empresas fecharem serviços com você logo no início." },
                { tag: "MÓDULO 5", title: "Como entregar em minutos", desc: "Segredos da automação e fluxo de trabalho rápido para realizar entregas perfeitas em tempo recorde." },
              ].map((m, i) => (
                <div key={i} className="bg-zinc-950 p-3 rounded-xl border border-zinc-900 flex gap-3 items-start hover:border-zinc-800 transition">
                  <span className="h-5 w-5 bg-emerald-500/10 border border-emerald-500/20 rounded-md font-mono text-[10px] text-emerald-400 font-black flex items-center justify-center shrink-0">
                    {i+1}
                  </span>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] text-zinc-500 font-mono font-bold">{m.tag}</span>
                      <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1 py-0 rounded border border-emerald-500/20 font-bold uppercase font-mono">Incluso</span>
                    </div>
                    <h5 className="text-xs font-bold text-zinc-200">{m.title}</h5>
                    <p className="text-[10px] text-zinc-400 leading-normal">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card: Promotional Special Offer Checkout */}
          <div className="bg-gradient-to-tr from-zinc-950 to-zinc-900 border border-emerald-500/30 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
            {/* Glowing Accent */}
            <div className="absolute top-0 right-0 h-36 w-36 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/3" />
            
            <div className="flex justify-between items-start">
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-mono px-2 py-0.5 rounded font-black animate-pulse">
                90% DE DESCONTO EXCLUSIVO
              </span>
              <div className="flex items-center gap-1 text-[10px] text-zinc-400 font-mono bg-zinc-950 border border-zinc-900 px-2 py-0.5 rounded shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
                <span>ÚLTIMAS VAGAS 2026</span>
              </div>
            </div>

            <div className="mt-4 space-y-1 z-10 relative">
              <h4 className="text-white text-base md:text-lg font-bold tracking-tight">
                Freelancer com IA (Guia Oficial Vitalício)
              </h4>
              <p className="text-zinc-400 text-xs leading-relaxed font-sans">
                Acesso imediato de download a todo o material principal e acessórios estratégicos de bônus desenvolvidos para acelerar seus resultados.
              </p>
            </div>

            {/* Countdown timer */}
            <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-3 mt-4 flex items-center justify-between z-10 relative">
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-zinc-400 flex items-center gap-1 font-mono">
                  <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping shrink-0" /> Oferta expira em:
                </span>
                <span className="text-rose-400 font-mono font-black text-sm">
                  {formatTime(secondsLeft)}
                </span>
              </div>
              <span className="text-[9px] font-mono font-bold text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded">
                +1.840 Alunos Ativos
              </span>
            </div>

            {/* Bonus Details Grid inside Checkout */}
            <div className="mt-4 border-t border-zinc-900 pt-4 space-y-3 text-xs">
              <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-wider font-bold block">
                🎁 SUPER BÔNUS EXCLUSIVOS INCLUSOS:
              </span>
              <div className="space-y-1.5">
                <div className="flex justify-between items-center gap-2 bg-zinc-950/80 p-2.5 border border-zinc-900 rounded-lg">
                  <span className="text-zinc-300 text-[10px] leading-tight flex items-center gap-1.5">
                    <span>✔️</span> Pack de Prompts Completos de Alta Performance
                  </span>
                  <span className="text-emerald-400 font-mono font-bold text-[8px] shrink-0 bg-emerald-500/10 border border-emerald-500/20 px-1 py-0.5 rounded">GRÁTIS</span>
                </div>
                <div className="flex justify-between items-center gap-2 bg-zinc-950/80 p-2.5 border border-zinc-900 rounded-lg">
                  <span className="text-zinc-300 text-[10px] leading-tight flex items-center gap-1.5">
                    <span>✔️</span> Scripts Rápidos de Prospecção & Abordagem
                  </span>
                  <span className="text-emerald-400 font-mono font-bold text-[8px] shrink-0 bg-emerald-500/10 border border-emerald-500/20 px-1 py-0.5 rounded">GRÁTIS</span>
                </div>
                <div className="flex justify-between items-center gap-2 bg-zinc-950/80 p-2.5 border border-zinc-900 rounded-lg">
                  <span className="text-zinc-300 text-[10px] leading-tight flex items-center gap-1.5">
                    <span>✔️</span> Estratégia Definitiva de Escala Sem Aparecer
                  </span>
                  <span className="text-emerald-400 font-mono font-bold text-[8px] shrink-0 bg-emerald-500/10 border border-emerald-500/20 px-1 py-0.5 rounded">GRÁTIS</span>
                </div>
              </div>
              <div className="text-[10px] text-zinc-400 bg-emerald-500/5 p-2 rounded-lg text-center border border-emerald-500/10 leading-relaxed font-mono">
                Preserve <strong className="text-emerald-400 font-black">R$ 114,00</strong> em materiais refinados inclusos de graça na compra do guia hoje!
              </div>
            </div>

            {/* Price Display */}
            <div className="mt-4 flex items-baseline justify-between border-t border-zinc-900 pt-4 font-mono">
              <div>
                <span className="text-[9px] text-zinc-500 block uppercase font-mono tracking-wider font-bold">Investimento Único</span>
                <span className="text-zinc-500 text-xs line-through block leading-none">
                  R$ 157,90
                </span>
                <span className="text-white text-2xl font-extrabold tracking-tight mt-1 block">
                  R$ <span className="text-emerald-400 font-black">15,97</span>
                </span>
              </div>
              <span className="text-[8px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/25 px-2 py-1 rounded">
                TAXAS INCLUSAS • TAXA ÚNICA
              </span>
            </div>

            {/* Main Go to Checkout Link */}
            <a 
              href={salesLink}
              target="_blank"
              style={{ textDecoration: 'none' }}
              rel="noopener noreferrer"
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-black text-center py-3.5 rounded-xl shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 text-xs md:text-sm tracking-wide transform hover:scale-[1.01] active:scale-[0.99] transition duration-200 mt-4 uppercase font-bold"
              id="cta-main-checkout"
            >
              <span>Quero Garantir Meu Acesso Agora</span>
              <ArrowRight size={16} />
            </a>

            {/* Guarantee and security details */}
            <div className="mt-4 space-y-2 border-t border-zinc-900 pt-4">
              <div className="flex items-start gap-2 text-[10px] text-zinc-400 leading-relaxed">
                <span className="text-sm">🛡️</span>
                <span>
                  <strong>Garantia Blindada de 7 Dias Sob Risco Zero!</strong> Se você achar que as informações não são para você, devolvemos 100% de cada centavo sem complicações ou ressentimentos.
                </span>
              </div>
              <div className="text-[9px] text-zinc-500 text-center font-mono pt-1 select-none flex items-center justify-center gap-1">
                <span>🔐 Conexão blindada e garantida pela Kiwify (SSL 256-bit)</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
