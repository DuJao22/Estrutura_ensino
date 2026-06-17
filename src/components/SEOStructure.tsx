import React from "react";
import { motion } from "motion/react";
import { 
  Sparkles, Terminal, ArrowRight, Bot, ChevronRight, 
  GraduationCap, ShieldCheck, Mail, Globe, Play, Trophy, Cpu
} from "lucide-react";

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
          className="w-full lg:max-w-md shrink-0 bg-zinc-900/90 border border-zinc-805/85 rounded-2xl shadow-2xl overflow-hidden relative"
        >
          <div className="bg-zinc-950 border-b border-zinc-900/80 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/50" />
              <span className="text-[10px] text-zinc-550 font-mono ml-2">layon_solver.py • Ativo</span>
            </div>
            <div className="text-[9px] bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-1.5 py-0.5 rounded font-mono font-bold">
              Python v3
            </div>
          </div>

          <div className="p-5 font-mono text-xs leading-relaxed text-left text-zinc-300 overflow-x-auto min-h-[190px]">
            <span className="text-zinc-550"># Layon AI - Mecanismo de Teste</span><br />
            <span className="text-purple-400">def</span> <span className="text-blue-400">testar_logica_desafio</span>(estudante):<br />
            <span className="text-zinc-500">&nbsp;&nbsp;&nbsp;&nbsp;</span>arena = CodexArena.get_instancia()<br />
            <span className="text-zinc-500">&nbsp;&nbsp;&nbsp;&nbsp;</span><span className="text-purple-400">for</span> desafio <span className="text-purple-400">in</span> arena.get_desafios():<br />
            <span className="text-zinc-505">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>resultado = estudante.resolver(desafio)<br />
            <span className="text-zinc-505">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span><span className="text-purple-400">if</span> resultado.aprovado_pelo_juiz:<br />
            <span className="text-zinc-505">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>estudante.recompensar_xp({"desafio.xp_bonus"})<br />
            <span className="text-zinc-505">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>print(<span className="text-emerald-400">f"✓ {"{desafio.titulo}"} Resolvido!"</span>)<br />
            <span className="text-zinc-550">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span><span className="text-purple-400">else</span>:<br />
            <span className="text-zinc-500">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>print(<span className="text-rose-400">f"× Erro de Asserção!"</span>)<br />
            <span className="text-zinc-550">&nbsp;&nbsp;&nbsp;&nbsp;</span><span className="text-purple-400">return</span> estudante.xp
          </div>

          <div className="bg-zinc-950/80 border-t border-zinc-900/60 p-3 px-4 font-mono text-[10px] text-zinc-500 flex justify-between items-center">
            <span>Linhas: 11 • Codificação: UTF-8</span>
            <span className="text-emerald-400 flex items-center gap-1 font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> COMPILAÇÃO OK
            </span>
          </div>
        </motion.div>
      </div>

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
