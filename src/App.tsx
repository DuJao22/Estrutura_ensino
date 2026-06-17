import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Award, Globe, Bot, Flame, Zap, FileCode, CheckCircle2, XCircle,
  Trophy, BarChart3, Github, Share2, Send, Sparkles, BookOpen,
  ChevronRight, RefreshCw, Search, Code, GraduationCap, Info, HelpCircle, Compass, Play,
  ShieldCheck, Lock, Unlock, ThumbsUp, MessageSquare, Plus, Check, Users,
  Terminal, ArrowRight, Lightbulb
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  BarChart, Bar, Cell
} from "recharts";
import Markdown from "react-markdown";

import { Challenge, Badge, HistoryEntry, UserStats, LeaderboardEntry, GeneratedBot } from "./types";
import { AVAILABLE_CHALLENGES, AVAILABLE_BADGES, INITIAL_LEADERBOARD } from "./challengesData";
import { ACADEMY_LESSONS, INITIAL_FORUM_POSTS, AcademyLesson, CommunityPost } from "./academyData";
import { LandingHeroView, AboutView, GuestLockView, LayonBrandLogo } from "./components/SEOStructure";

export default function App() {
  // User Authentication State
  const [currentUser, setCurrentUser] = useState<{
    username: string;
    email: string;
    whatsapp: string;
    github?: string;
    isAdmin?: boolean;
  } | null>(() => {
    const saved = localStorage.getItem("codex_logged_in_user");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return null;
  });

  // Flow controllers for Landing Page & Authentication
  const [authView, setAuthView] = useState<"landing" | "login" | "register">("landing");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regGithub, setRegGithub] = useState("");
  const [regWhatsapp, setRegWhatsapp] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [isAuthSubmitting, setIsAuthSubmitting] = useState(false);

  // Submit registration form
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);
    setIsAuthSubmitting(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: regUsername,
          email: regEmail,
          whatsapp: regWhatsapp,
          github: regGithub,
          password: regPassword
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Erro ao realizar o cadastro.");
      }

      setAuthSuccess("Sua conta de estudante foi criada perfeitamente! Processando entrada...");
      
      // Auto login
      setTimeout(() => {
        setCurrentUser(data.user);
        localStorage.setItem("codex_logged_in_user", JSON.stringify(data.user));
        // Reset forms
        setRegUsername("");
        setRegEmail("");
        setRegWhatsapp("");
        setRegGithub("");
        setRegPassword("");
        setAuthView("landing");
        setAuthSuccess(null);
      }, 1200);

    } catch (err: any) {
      setAuthError(err.message || "Erro desconhecido ao conectar com o servidor.");
    } finally {
      setIsAuthSubmitting(false);
    }
  };

  // Submit login form
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);
    setIsAuthSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: authEmail,
          password: authPassword
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Erro ao fazer login.");
      }

      setAuthSuccess("Autenticação aceita! Carregando seu progresso na Codex Arena...");

      setTimeout(() => {
        setCurrentUser(data.user);
        localStorage.setItem("codex_logged_in_user", JSON.stringify(data.user));
        // Reset forms
        setAuthEmail("");
        setAuthPassword("");
        setAuthView("landing");
        setAuthSuccess(null);
      }, 1200);

    } catch (err: any) {
      setAuthError(err.message || "E-mail ou senha inválidos.");
    } finally {
      setIsAuthSubmitting(false);
    }
  };

  // Logout action
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("codex_logged_in_user");
    setAuthView("landing");
  };

  // Enter as Guest (quick test mode)
  const handleGuestEntry = () => {
    const guestUser = {
      username: "Convidado",
      email: "guest@codex.arena",
      whatsapp: "(00) 00000-0000",
      github: "convidado-coder"
    };
    setCurrentUser(guestUser);
    localStorage.setItem("codex_logged_in_user", JSON.stringify(guestUser));
  };

  // Tabs: 'inicio' | 'sobre' | 'challenges' | 'python-leetcode' | 'generator' | 'github' | 'metrics' | 'leaderboard' | 'portfolio' | 'academy' | 'community' | 'admin'
  const [activeTab, setActiveTab] = useState<"inicio" | "sobre" | "challenges" | "python-leetcode" | "generator" | "github" | "metrics" | "leaderboard" | "portfolio" | "academy" | "community" | "admin">("inicio");

  // ====== FRIENDLY SEO URL ROUTE SYNCHRONIZER ======
  useEffect(() => {
    const handleUrlSync = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      const uri = (path + hash).toLowerCase();

      if (uri.includes("desafios/soma-repetida") || uri.includes("soma-repetida")) {
        setActiveTab("python-leetcode");
        setSelectedPythonId(1);
      } else if (uri.includes("desafios") || uri.includes("python-leetcode")) {
        setActiveTab("python-leetcode");
      } else if (uri.includes("trilhas") || uri.includes("academy")) {
        setActiveTab("academy");
      } else if (uri.includes("ranking") || uri.includes("leaderboard")) {
        setActiveTab("leaderboard");
      } else if (uri.includes("sobre")) {
        setActiveTab("sobre");
      } else {
        // default home
        setActiveTab("inicio");
      }
    };

    // Run on initial load
    handleUrlSync();

    // Attach native history and anchor watchers
    window.addEventListener("popstate", handleUrlSync);
    window.addEventListener("hashchange", handleUrlSync);

    return () => {
      window.removeEventListener("popstate", handleUrlSync);
      window.removeEventListener("hashchange", handleUrlSync);
    };
  }, []);

  const navigateToTab = (tab: any, pathStr: string) => {
    setActiveTab(tab);
    window.history.pushState(null, "", pathStr);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  // --- Python LeetCode Arena States ---
  const [pythonChallenges, setPythonChallenges] = useState<any[]>([]);
  const [selectedPythonId, setSelectedPythonId] = useState<number>(1);
  const [isPythonLoading, setIsPythonLoading] = useState<boolean>(false);
  const [pythonDrafts, setPythonDrafts] = useState<Record<number, string>>({});
  const [isPythonValidating, setIsPythonValidating] = useState<boolean>(false);
  const [isPythonRunningMock, setIsPythonRunningMock] = useState<boolean>(false);
  const [pythonValidationResult, setPythonValidationResult] = useState<{
    success?: boolean;
    message?: string;
    results?: any[];
    stdout?: string;
    stderr?: string;
  } | null>(null);
  const [pythonClueOpen, setPythonClueOpen] = useState<boolean>(false);

  useEffect(() => {
    const fetchPythonChallenges = async () => {
      setIsPythonLoading(true);
      try {
        const res = await fetch("/api/desafios");
        if (res.ok) {
          const data = await res.json();
          setPythonChallenges(data);
          
          // Seed pythonDrafts with initial codes if empty
          const draftsMap: Record<number, string> = {};
          data.forEach((ch: any) => {
            const seedCode = ch.id === 1 ? "def soma_repetida(numero, vezes):\n    # Escreva sua lógica de soma acumulada em um loop aqui\n    pass" :
                             ch.id === 2 ? "def eh_par(n):\n    # Retorne True se n for par, ou False se for ímpar\n    pass" :
                             ch.id === 3 ? "def inverter_texto(texto):\n    # Retorne o texto invertido\n    pass" :
                             ch.id === 4 ? "def fatorial(n):\n    # Calcule o fatorial n!\n    pass" :
                             "def maior_numero(a, b, c):\n    # Retorne o maior entre a, b e c\n    pass";
            draftsMap[ch.id] = seedCode;
          });
          setPythonDrafts(prev => {
            const merged = { ...draftsMap };
            // overlay any saved local edits if present
            try {
              const savedList = localStorage.getItem("codex_python_drafts");
              if (savedList) {
                Object.assign(merged, JSON.parse(savedList));
              }
            } catch (ex) {}
            return merged;
          });
        }
      } catch (e) {
        console.error("Error loading python challenges:", e);
      } finally {
        setIsPythonLoading(false);
      }
    };
    fetchPythonChallenges();
  }, []);

  // GitHub States
  const [githubProfile, setGithubProfile] = useState<{
    username: string;
    repoCount: number;
    name: string;
    avatarUrl: string;
    syncedAt: string;
  } | null>(null);
  const [isSyncingGithub, setIsSyncingGithub] = useState<boolean>(false);
  const [githubSyncError, setGithubSyncError] = useState<string | null>(null);

  // Admin panel states
  const [adminUsers, setAdminUsers] = useState<any[]>([]);
  const [isAdminLoading, setIsAdminLoading] = useState<boolean>(false);
  const [adminError, setAdminError] = useState<string | null>(null);
  const [adminSearchQuery, setAdminSearchQuery] = useState<string>("");
  const [adminSortField, setAdminSortField] = useState<"username" | "xp" | "level" | "completedCount">("xp");
  const [adminSortDirection, setAdminSortDirection] = useState<"asc" | "desc">("desc");

  // Fetch users when on admin tab
  useEffect(() => {
    if (activeTab === "admin" && currentUser && (currentUser.isAdmin || currentUser.username.toLowerCase() === "dujao")) {
      const fetchAdminUsers = async () => {
        setIsAdminLoading(true);
        setAdminError(null);
        try {
          const res = await fetch("/api/admin/users");
          if (!res.ok) {
            throw new Error("Não foi possível carregar os usuários cadastrados.");
          }
          const data = await res.json();
          if (data.success) {
            setAdminUsers(data.users || []);
          } else {
            throw new Error(data.error || "Falha na resposta do servidor.");
          }
        } catch (err: any) {
          setAdminError(err.message || "Erro desconhecido ao carregar usuários.");
        } finally {
          setIsAdminLoading(false);
        }
      };
      
      fetchAdminUsers();
    }
  }, [activeTab, currentUser]);

  // Bot Generator states
  const [botPrompt, setBotPrompt] = useState<string>("");
  const [isGeneratingBot, setIsGeneratingBot] = useState<boolean>(false);
  const [botGenerationError, setBotGenerationError] = useState<string | null>(null);
  const [generatedBot, setGeneratedBot] = useState<GeneratedBot | null>(() => {
    const saved = localStorage.getItem("layon_generated_bot");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return null;
  });

  // User Stats state
  const [userStats, setUserStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem("codex_user_stats");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure initial fields exist
        if (parsed.xp !== undefined) return parsed;
      } catch (e) {
        console.error("Failed to parse user stats", e);
      }
    }
    return {
      xp: 0,
      level: 1,
      completedChallenges: [],
      streak: 3,
      lastActiveDate: new Date().toISOString().split("T")[0],
      badges: [],
      history: [
        {
          id: "hist-0",
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          xpEarned: 50,
          challengeId: "init",
          challengeTitle: "Boas-vindas à Codex Arena",
          language: "javascript"
        }
      ],
      languageXP: {
        javascript: 0,
        python: 0,
        typescript: 0,
        "html-css": 0,
        portugol: 0,
      }
    };
  });

  // Editor drafts (persists custom edits per challenge)
  const [drafts, setDrafts] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem("codex_editor_drafts");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return {};
      }
    }
    return {};
  });

  // Rivals state for ranking
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    const saved = localStorage.getItem("codex_leaderboard");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_LEADERBOARD;
  });

  // Current challenge selection state
  const [selectedLanguageFilter, setSelectedLanguageFilter] = useState<string>("all");
  const [selectedDifficultyFilter, setSelectedDifficultyFilter] = useState<string>("all");
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge>(AVAILABLE_CHALLENGES[0]);

  // UI helpers
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [aiResponseQuote, setAiResponseQuote] = useState<string>("");
  const [mentorFeedback, setMentorFeedback] = useState<{
    correct?: boolean;
    score?: number;
    summary?: string;
    tips?: string[];
    hints?: string[];
    mentorComment?: string;
    action?: "hint" | "submit";
  } | null>(null);

  const [feedbackTab, setFeedbackTab] = useState<"summary" | "hints" | "tips" | "mentor" | "run">("summary");
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);
  const [unlockedBadgeNotify, setUnlockedBadgeNotify] = useState<Badge | null>(null);
  const [competitorUpdateNotify, setCompetitorUpdateNotify] = useState<string | null>(null);
  
  // Custom console logs for student code simulation output
  const [runLogs, setRunLogs] = useState<string[]>([]);
  const [isRunningCode, setIsRunningCode] = useState<boolean>(false);
  const [runCodeResults, setRunCodeResults] = useState<{ id: number; input: string; expected: string; output?: string; error?: string; passed: boolean; }[] | null>(null);

  // Active files states for editable generated bot
  const [editableBotCode, setEditableBotCode] = useState<string>("");
  const [editableBotHtml, setEditableBotHtml] = useState<string>("");
  const [activeBotFile, setActiveBotFile] = useState<"frontend" | "backend">("frontend");

  // --- Mega Academy (Ensino & Estudos) State ---
  const [selectedLessonId, setSelectedLessonId] = useState<string>(ACADEMY_LESSONS[0].id);
  const [selectedSlideIndex, setSelectedSlideIndex] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResults, setQuizResults] = useState<Record<string, "correct" | "incorrect" | "unsubmitted">>({});
  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    const saved = localStorage.getItem("codex_completed_lessons");
    return saved ? JSON.parse(saved) : [];
  });
  const [isLecturePlaying, setIsLecturePlaying] = useState<boolean>(false);
  const [playerSpeed, setPlayerSpeed] = useState<string>("1.0x");
  const [studentNotes, setStudentNotes] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem("codex_student_notes");
    return saved ? JSON.parse(saved) : {};
  });
  const [lessonCategoryFilter, setLessonCategoryFilter] = useState<string>("all");

  // --- Forum Community & Tip Sharing State ---
  const [allCommunityPosts, setAllCommunityPosts] = useState<CommunityPost[]>(() => {
    const saved = localStorage.getItem("codex_community_posts");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_FORUM_POSTS;
  });
  const [postTitle, setPostTitle] = useState<string>("");
  const [postContent, setPostContent] = useState<string>("");
  const [postTags, setPostTags] = useState<string>("");
  const [isCreatingPost, setIsCreatingPost] = useState<boolean>(false);
  const [forumSearch, setForumSearch] = useState<string>("");
  const [forumActiveTag, setForumActiveTag] = useState<string>("all");

  const [inputUsername, setInputUsername] = useState<string>(userStats.githubUsername || "");

  useEffect(() => {
    if (userStats.githubUsername && !inputUsername) {
      setInputUsername(userStats.githubUsername);
    }
  }, [userStats.githubUsername]);

  const getMedalTier = (repos: number): number => {
    if (repos >= 35) return 5;
    if (repos >= 20) return 4;
    if (repos >= 10) return 3;
    if (repos >= 5) return 2;
    return 1;
  };

  const handleGithubSync = async () => {
    if (!inputUsername.trim()) return;
    setIsSyncingGithub(true);
    setGithubSyncError(null);

    try {
      const response = await fetch("/api/github/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: inputUsername.trim() })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Erro na sincronização.");
      }

      setGithubProfile(data.githubProfile);
      
      // Update locally persistent github username stats representation
      setUserStats(prev => ({
        ...prev,
        githubUsername: data.githubProfile.username
      }));

      // Award beautiful custom synchronization progress XP!
      const bonusXP = 100;
      const syncDateString = new Date().toISOString().split("T")[0];
      const newlyUnlockedBadges: Badge[] = [];
      
      // Let's check and unlock a special badge if not already unlocked!
      let currentBadges = [...userStats.badges];
      if (!currentBadges.includes("github_synced")) {
        currentBadges.push("github_synced");
        const badge = AVAILABLE_BADGES.find(b => b.id === "github_synced") || {
          id: "github_synced",
          title: "Forjador de Código",
          description: "Sincronizou com êxito os dados públicos do seu GitHub na Codex Arena.",
          icon: "Github",
          criteria: "Sincronizar conta do GitHub."
        };
        newlyUnlockedBadges.push(badge);
      }

      const newHistoryItem: HistoryEntry = {
        id: "git-sync-" + Date.now(),
        date: syncDateString,
        xpEarned: bonusXP,
        challengeId: "github-sync",
        challengeTitle: `Conexão GitHub: @${data.githubProfile.username}`,
        language: "javascript"
      };

      setUserStats(prev => ({
        ...prev,
        xp: prev.xp + bonusXP,
        badges: currentBadges,
        history: [newHistoryItem, ...prev.history]
      }));

      if (newlyUnlockedBadges.length > 0) {
        setUnlockedBadgeNotify(newlyUnlockedBadges[0]);
        setTimeout(() => setUnlockedBadgeNotify(null), 8000);
      }

    } catch (err: any) {
      console.error(err);
      setGithubSyncError(err.message || "Erro desconhecido ao conectar com o GitHub.");
    } finally {
      setIsSyncingGithub(false);
    }
  };

  const renderHeroMedal = (repos: number) => {
    const tier = getMedalTier(repos);
    
    switch (tier) {
      case 5:
        return (
          <div className="flex flex-col items-center justify-center p-4">
            <div className="relative h-44 w-44 flex items-center justify-center mb-5">
              {/* Spinning decorative nebula orbits */}
              <div className="absolute inset-x-0 inset-y-0 rounded-full border-2 border-dashed border-rose-500/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-x-2 inset-y-2 rounded-full border border-cyan-500/30 animate-[spin_10s_linear_infinite_reverse]" />
              
              {/* Pulsing ultra scale shadow glow */}
              <div className="absolute h-32 w-32 bg-gradient-to-tr from-rose-500 via-purple-600 to-cyan-500 rounded-full opacity-40 blur-2xl animate-pulse" />
              
              {/* Medal Outer Core */}
              <div className="relative h-36 w-36 bg-gradient-to-tr from-zinc-950 via-purple-950 to-zinc-950 border-4 border-cyan-400 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(244,63,94,0.35)] ring-2 ring-rose-500/30">
                <div className="absolute inset-1 rounded-full border border-violet-500/50 flex items-center justify-center bg-zinc-950/90">
                  <div className="flex flex-col items-center gap-0.5">
                    <Sparkles className="text-cyan-400 hover:scale-110 transition duration-150 animate-pulse" size={42} />
                    <span className="text-[9px] bg-rose-500/15 text-rose-400 px-2 py-0.2 rounded font-mono font-bold tracking-widest uppercase mt-1 animate-pulse">TITÃ</span>
                  </div>
                </div>
              </div>
            </div>
            
            <h3 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-rose-400 font-mono tracking-tight">
              MEDALHA TITÃ DE OBSIDIANA
            </h3>
            <p className="text-xs text-zinc-400 max-w-sm mt-2 leading-relaxed">
              Você alcançou o pico do desenvolvimento mundial. Com <span className="text-cyan-400 font-bold">{repos} repositórios públicos</span>, você é um arquiteto lendário de código aberto!
            </p>
          </div>
        );
      case 4:
        return (
          <div className="flex flex-col items-center justify-center p-4">
            <div className="relative h-44 w-44 flex items-center justify-center mb-5">
              <div className="absolute inset-x-1.5 inset-y-1.5 rounded-full border-2 border-indigo-500/15 animate-[spin_15s_linear_infinite]" />
              <div className="absolute h-32 w-28 bg-indigo-600/30 rounded-full opacity-35 blur-xl animate-pulse" />
              
              <div className="relative h-34 w-34 bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border-2 border-indigo-400 rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(99,102,241,0.25)]">
                <div className="absolute inset-1 rounded-full border border-indigo-500/30 flex items-center justify-center bg-zinc-950/85">
                  <div className="flex flex-col items-center">
                    <Award className="text-indigo-400 scale-110" size={40} />
                    <span className="text-[8px] bg-indigo-500/10 text-indigo-400 px-1.5 py-0.2 rounded font-mono font-bold tracking-wider uppercase mt-1 animate-pulse">CELESTIAL</span>
                  </div>
                </div>
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-indigo-400 font-mono tracking-tight">
              MEDALHA SAFIRA GALÁCTICA
            </h3>
            <p className="text-xs text-zinc-400 max-w-sm mt-2 leading-relaxed">
              Fantástico! A Safira Galáctica é entregue para veteranos comprometidos com o código aberto. <span className="text-indigo-400 font-bold">{repos} projetos</span> públicos sincronizados!
            </p>
          </div>
        );
      case 3:
        return (
          <div className="flex flex-col items-center justify-center p-4">
            <div className="relative h-44 w-44 flex items-center justify-center mb-5">
              <div className="absolute h-28 w-28 bg-yellow-500/20 rounded-full opacity-20 blur-xl animate-pulse" />
              
              <div className="relative h-32 w-32 bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border-2 border-yellow-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                <div className="absolute inset-1 rounded-full border border-yellow-500/20 flex items-center justify-center bg-zinc-950/80">
                  <div className="flex flex-col items-center">
                    <Trophy className="text-yellow-500" size={38} />
                    <span className="text-[8px] bg-yellow-500/10 text-yellow-500 px-1.5 py-0.3 rounded font-mono font-bold tracking-wide uppercase mt-1 animate-pulse">OURO</span>
                  </div>
                </div>
              </div>
            </div>
            
            <h3 className="text-base font-bold text-yellow-500 font-mono tracking-tight">
              MEDALHA OURO MAJESTOSO
            </h3>
            <p className="text-xs text-zinc-400 max-w-sm mt-2 leading-relaxed">
              Incrível! Sua conta abriga <span className="text-yellow-500 font-bold">{repos} projetos</span> ativos. Essa medalha representa maestria e dedicação no ecossistema do GitHub.
            </p>
          </div>
        );
      case 2:
        return (
          <div className="flex flex-col items-center justify-center p-4">
            <div className="relative h-44 w-44 flex items-center justify-center mb-5">
              <div className="absolute h-24 w-24 bg-zinc-400/10 rounded-full opacity-10 blur-lg" />
              
              <div className="relative h-30 w-30 bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border-2 border-zinc-400 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(156,163,175,0.15)]">
                <div className="absolute inset-1 rounded-full border border-zinc-850 flex items-center justify-center bg-zinc-950/85">
                  <div className="flex flex-col items-center">
                    <ShieldCheck className="text-zinc-350" size={36} />
                    <span className="text-[8px] bg-zinc-800 text-zinc-400 px-1.5 py-0.3 rounded font-mono font-bold tracking-wide uppercase mt-1 animate-pulse">PRATA</span>
                  </div>
                </div>
              </div>
            </div>
            
            <h3 className="text-sm font-bold text-zinc-350 font-mono tracking-tight">
              MEDALHA PRATA CINTILANTE
            </h3>
            <p className="text-xs text-zinc-400 max-w-sm mt-2 leading-relaxed">
              Muito bem! Você provou constância desenvolvendo <span className="text-zinc-350 font-bold">{repos} projetos</span>. Seus passos em direção ao código aberto estão se solidificando.
            </p>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center p-4">
            <div className="relative h-44 w-44 flex items-center justify-center mb-5">
              <div className="relative h-28 w-28 bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-amber-800 rounded-full flex items-center justify-center">
                <div className="absolute inset-1 rounded-full border border-amber-900/40 flex items-center justify-center bg-zinc-950/50">
                  <div className="flex flex-col items-center">
                    <Award className="text-amber-700" size={34} />
                    <span className="text-[8px] bg-amber-950/25 text-amber-700 px-1.5 py-0.3 rounded font-mono font-bold tracking-wide uppercase mt-1 animate-pulse">BRONZE</span>
                  </div>
                </div>
              </div>
            </div>
            
            <h3 className="text-xs font-bold text-amber-700 font-mono tracking-tight">
              MEDALHA BRONZE RÚSTICO
            </h3>
            <p className="text-xs text-zinc-400 max-w-sm mt-2 leading-relaxed">
              Você possui <span className="text-amber-700 font-bold">{repos} de 5 repositórios</span> públicos necessários para desbloquear a Prata Cintilante. Sincronize novos projetos para fazer evoluir sua medalha!
            </p>
          </div>
        );
    }
  };
  const [botRunLogs, setBotRunLogs] = useState<string[]>([]);
  const [isBotRunning, setIsBotRunning] = useState<boolean>(false);

  // Fun helper quotes for prompt load states
  const MENTOR_QUOTES = [
    "Compilando caminhos neuronais da inteligência artificial...",
    "Revisando melhores práticas sob diretrizes de engenharia de software...",
    "Validando declarações, loops e escopo sintático...",
    "Consultando o oráculo quântico Codex para estruturar conselhos...",
    "Calculando eficiência de complexidade Big O do seu algoritmo..."
  ];

  // Load statistics from local SQLite database (on server) at startup or when active user session toggles
  useEffect(() => {
    const fetchLatestStats = async () => {
      try {
        const queryParam = currentUser ? `?email=${encodeURIComponent(currentUser.email)}` : "";
        const response = await fetch(`/api/user-stats${queryParam}`);
        if (response.ok) {
          const remoteStats = await response.json();
          // Pick whichever stats the server delivers if they are valid
          setUserStats(prev => {
            if (remoteStats) {
              return {
                ...prev,
                ...remoteStats
              };
            }
            return prev;
          });
          if (remoteStats && remoteStats.githubProfile) {
            setGithubProfile(remoteStats.githubProfile);
          }
        }
      } catch (err) {
        console.warn("Falha ao carregar estatísticas do SQLite. Usando fallback de localStorage.", err);
      }
    };
    fetchLatestStats();
  }, [currentUser]);

  // Save stats & drafts on change, plus sync with backend SQLite
  useEffect(() => {
    localStorage.setItem("codex_user_stats", JSON.stringify(userStats));
    const syncToSqlite = async () => {
      try {
        await fetch("/api/user-stats", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...userStats,
            email: currentUser ? currentUser.email : "default"
          })
        });
      } catch (e) {
        console.warn("Falha ao persistir no SQLite local:", e);
      }
    };
    syncToSqlite();
  }, [userStats, currentUser]);

  useEffect(() => {
    localStorage.setItem("codex_editor_drafts", JSON.stringify(drafts));
  }, [drafts]);

  useEffect(() => {
    localStorage.setItem("codex_leaderboard", JSON.stringify(leaderboard));
  }, [leaderboard]);

  useEffect(() => {
    if (generatedBot) {
      localStorage.setItem("layon_generated_bot", JSON.stringify(generatedBot));
      setEditableBotCode(generatedBot.code);
      setEditableBotHtml(generatedBot.interfaceHtml);
    } else {
      localStorage.removeItem("layon_generated_bot");
      setEditableBotCode("");
      setEditableBotHtml("");
    }
  }, [generatedBot]);

  useEffect(() => {
    localStorage.setItem("codex_completed_lessons", JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem("codex_student_notes", JSON.stringify(studentNotes));
  }, [studentNotes]);

  useEffect(() => {
    localStorage.setItem("codex_community_posts", JSON.stringify(allCommunityPosts));
  }, [allCommunityPosts]);

  // Simulated rivals updates to create a competitive dynamic environment
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random rival
      const randomIndex = Math.floor(Math.random() * leaderboard.length);
      const randomRival = leaderboard[randomIndex];
      
      // Select random XP reward
      const addedXp = Math.floor(Math.random() * 60) + 20;
      const languages = ["Python", "TypeScript", "JavaScript", "HTML/CSS"];
      const randomLanguage = languages[Math.floor(Math.random() * languages.length)];

      const updatedRivals = leaderboard.map((item, idx) => {
        if (idx === randomIndex) {
          const newXp = item.xp + addedXp;
          const newLevel = Math.floor(newXp / 300) + 1; // Faster leveling for rivals to keep pace
          return {
            ...item,
            xp: newXp,
            level: newLevel,
            badgesCount: newXp > 1300 ? 5 : newXp > 900 ? 4 : newXp > 500 ? 3 : 2
          };
        }
        return item;
      });

      setLeaderboard(updatedRivals);

      // Flash competitive notification block
      setCompetitorUpdateNotify(
        `${randomRival.avatar} ${randomRival.name} resolveu um desafio em ${randomLanguage}! (+${addedXp} XP)`
      );
      setTimeout(() => setCompetitorUpdateNotify(null), 6000);

    }, 38000); // Dynamic trigger every 38 seconds
    return () => clearInterval(interval);
  }, [leaderboard]);

  // Handle Level calculation
  const calculatedLevel = Math.floor(userStats.xp / 500) + 1;
  const xpInCurrentLevel = userStats.xp % 500;
  const xpNeededForNextLevel = 500;
  const levelProgressPercent = (xpInCurrentLevel / xpNeededForNextLevel) * 100;

  // Sync level up trigger
  useEffect(() => {
    if (calculatedLevel !== userStats.level) {
      setUserStats(prev => ({
        ...prev,
        level: calculatedLevel
      }));
    }
  }, [calculatedLevel, userStats.level]);

  // Fetch AI review or helper feedback from express backend proxies to Gemini API
  const handleAiAction = async (action: "hint" | "submit") => {
    setIsAiLoading(true);
    setMentorFeedback(null);
    setAiResponseQuote(MENTOR_QUOTES[Math.floor(Math.random() * MENTOR_QUOTES.length)]);

    const codeToAnalyze = drafts[selectedChallenge.id] ?? selectedChallenge.initialCode;

    try {
      const response = await fetch("/api/ai/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: codeToAnalyze,
          language: selectedChallenge.language,
          challengeTitle: selectedChallenge.title,
          challengeDescription: selectedChallenge.description,
          action: action
        })
      });

      if (!response.ok) {
        throw new Error("Falha ao comunicar com o servidor da Codex Arena.");
      }

      const result = await response.json();
      setMentorFeedback({
        ...result,
        action: action
      });

      // Default the output view based on result
      setFeedbackTab(action === "submit" ? "summary" : "hints");

      // Award XP & Track accomplishments if submission is valid & correct
      if (action === "submit") {
        if (result.correct) {
          // Check if challenge is already completed to avoid infinite XP harvesting
          const isFirstTime = !userStats.completedChallenges.includes(selectedChallenge.id);
          const xpToReward = isFirstTime ? selectedChallenge.xpReward : Math.floor(selectedChallenge.xpReward * 0.2); // 20% for re-submission

          const updatedCompleted = isFirstTime
            ? [...userStats.completedChallenges, selectedChallenge.id]
            : userStats.completedChallenges;

          // Language XP increment
          const langKey = selectedChallenge.language;
          const updatedLanguageXP = { ...userStats.languageXP };
          updatedLanguageXP[langKey] = (updatedLanguageXP[langKey] || 0) + xpToReward;

          // History Log entry
          const newHistoryItem: HistoryEntry = {
            id: `hist-${Date.now()}`,
            date: new Date().toISOString().split("T")[0],
            xpEarned: xpToReward,
            challengeId: selectedChallenge.id,
            challengeTitle: selectedChallenge.title,
            language: selectedChallenge.language
          };

          // Check if key badges can be unlocked
          const currentBadges = [...userStats.badges];
          const newlyUnlockedBadges: Badge[] = [];

          // Badge 1: Primeiro Passo
          if (!currentBadges.includes("first_challenge")) {
            currentBadges.push("first_challenge");
            const badge = AVAILABLE_BADGES.find(b => b.id === "first_challenge");
            if (badge) newlyUnlockedBadges.push(badge);
          }

          // Badge 2: Excelência Técnica (graded above 90)
          if (result.score >= 90 && !currentBadges.includes("high_score")) {
            currentBadges.push("high_score");
            const badge = AVAILABLE_BADGES.find(b => b.id === "high_score");
            if (badge) newlyUnlockedBadges.push(badge);
          }

          // Badge 3: Poliglota (3 different languages completed)
          const completedLanguages = new Set<string>();
          // Find languages solved in complete challenge history
          const allCompletedIDs = updatedCompleted;
          AVAILABLE_CHALLENGES.forEach(c => {
            if (allCompletedIDs.includes(c.id)) {
              completedLanguages.add(c.language);
            }
          });
          if (completedLanguages.size >= 3 && !currentBadges.includes("multi_lingual")) {
            currentBadges.push("multi_lingual");
            const badge = AVAILABLE_BADGES.find(b => b.id === "multi_lingual");
            if (badge) newlyUnlockedBadges.push(badge);
          }

          // Badge 4: Mestre Código (1000+ total XP)
          const nextTotalXP = userStats.xp + xpToReward;
          if (nextTotalXP >= 1000 && !currentBadges.includes("master_coder")) {
            currentBadges.push("master_coder");
            const badge = AVAILABLE_BADGES.find(b => b.id === "master_coder");
            if (badge) newlyUnlockedBadges.push(badge);
          }

          // Trigger screen pop for the most prestigious newly unlocked badge
          if (newlyUnlockedBadges.length > 0) {
            setUnlockedBadgeNotify(newlyUnlockedBadges[0]);
            setTimeout(() => setUnlockedBadgeNotify(null), 10000);
          }

          // Save state parameters
          setUserStats(prev => ({
            ...prev,
            xp: nextTotalXP,
            completedChallenges: updatedCompleted,
            badges: currentBadges,
            languageXP: updatedLanguageXP,
            history: [newHistoryItem, ...prev.history]
          }));
        }
      } else {
        // Unlock AI advisor badge (Conselheiro de IA)
        if (!userStats.badges.includes("ai_guided")) {
          const updatedBadges = [...userStats.badges, "ai_guided"];
          const badge = AVAILABLE_BADGES.find(b => b.id === "ai_guided");
          if (badge) {
            setUnlockedBadgeNotify(badge);
            setTimeout(() => setUnlockedBadgeNotify(null), 10000);
          }
          setUserStats(prev => ({
            ...prev,
            badges: updatedBadges
          }));
        }
      }

    } catch (err: any) {
      console.error(err);
      setMentorFeedback({
        summary: "Não foi possível obter a resposta do Mentor de IA.",
        mentorComment: "Minhas engrenagens de tutoria parecem estar sobrecarregadas no momento. Por favor, verifique se inseriu tudo de forma devida e tente reanalisar seu código.",
        tips: ["Garanta uma conexão de rede estável", "Verifique se o código possui caracteres inválidos"],
        hints: ["O servidor express está operacional e utiliza o modelo gemini-3.5-flash"],
        score: 0,
        correct: false,
        action: action
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  // Real-time backend execution and verification engine call
  const runActiveCode = async () => {
    setIsRunningCode(true);
    setRunCodeResults(null);
    setMentorFeedback(null); // Clear mentor feedback info to prefer showing compilation logs
    setFeedbackTab("run");
    setRunLogs(["[Iniciando Máquina de Execução Codex Arena v2.10...]", "Enviando arquivo ao processador sandboxed local..."]);

    const studentCode = drafts[selectedChallenge.id] ?? selectedChallenge.initialCode;

    try {
      const resp = await fetch("/api/code/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: studentCode,
          language: selectedChallenge.language,
          challengeId: selectedChallenge.id
        })
      });

      if (!resp.ok) {
        throw new Error("Falha na rota do compilador.");
      }

      const data = await resp.json();

      if (data.stderr) {
        setRunLogs([
          "❌ Erro de Execução (SyntaxError / Runtime Error):",
          data.stderr,
          `\nPor favor, examine as dependências e o escopo da linguagem ${selectedChallenge.language.toUpperCase()}.`
        ]);
      } else if (data.success === false && data.error) {
        setRunLogs(["❌ Falha crítica no executor:", data.error]);
      } else {
        const consoleLogs = data.logs && data.logs.length > 0 
          ? data.logs 
          : ["✓ Script executado com sucesso."];

        setRunLogs(consoleLogs);
        
        if (data.results) {
          setRunCodeResults(data.results);
        }
      }

    } catch (err: any) {
      console.error(err);
      setRunLogs([
        "⚠ Falha ao conectar ao Executor de Código.",
        "Conselho: Revise as declarações, chaves ou recuo e tente novamente."
      ]);
    } finally {
      setIsRunningCode(false);
    }
  };

  const runActiveBotScript = () => {
    if (isBotRunning) return;
    setIsBotRunning(true);
    setBotRunLogs(["[INFO] Inicializando máquina virtual do Layon AI Systems - Node/Python stack...", "[INFO] Carregando dependências de automação autônoma..."]);
    
    const logs = [
      "[INFO] Conectando ao gateway criptografado do Instagram & WhatsApp...",
      "[SUCCESS] Escutando eventos e webhooks ativos na porta 3000.",
      "[EVENT] Nova mensagem recebida: 'Ola, gostaria de saber os precos' de Felipe.",
      "[AI MODEL] Acionando modelo de decisão neural e interpretando fluxo conversacional...",
      "[AI DECISION] Intenção mapeada: 'SABER_PRECO' com confiança de 99.4%.",
      "[AI RESPONSE] Resposta gerada: 'O plano básico de automação custa apenas R$ 47 mensais!'",
      "[INFO] Resposta enviada com sucesso ao remetente via WhatsApp API.",
      "[STATUS/CRM] Lead 'Felipe' atualizado como QUENTE no banco de dados operacional.",
      "[SUCCESS] Execução terminada com êxito. Sistema regressando ao estágio de escuta ocioso."
    ];

    logs.forEach((logStr, idx) => {
      setTimeout(() => {
        setBotRunLogs(prev => [...prev, logStr]);
        if (idx === logs.length - 1) {
          setIsBotRunning(false);
        }
      }, (idx + 1) * 500);
    });
  };

  const generateBotWithAi = async () => {
    if (!botPrompt.trim()) return;
    setIsGeneratingBot(true);
    setBotGenerationError(null);
    try {
      const resp = await fetch("/api/ai/generate-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ promptString: botPrompt })
      });
      if (!resp.ok) {
        throw new Error("Erro na comunicação com o servidor de inteligência artificial do Layon AI Systems.");
      }
      const data = await resp.json();
      setGeneratedBot({
        ...data,
        activeStatus: "online"
      });
      
      // Award 50 XP to the user for building an AI system using the dashboard generator
      setUserStats(prev => ({
        ...prev,
        xp: prev.xp + 50,
        history: [
          {
            id: `hist-gen-${Date.now()}`,
            date: new Date().toISOString().split("T")[0],
            xpEarned: 50,
            challengeId: "ai-gen-tool",
            challengeTitle: `Criação do Bot: ${data.botName}`,
            language: "typescript"
          },
          ...prev.history
        ]
      }));
    } catch (err: any) {
      console.error(err);
      setBotGenerationError(err.message || "Não foi possível conectar ao motor do Layon AI Systems.");
    } finally {
      setIsGeneratingBot(false);
    }
  };

  const handleEditCode = (text: string) => {
    setDrafts(prev => ({
      ...prev,
      [selectedChallenge.id]: text
    }));
  };

  // Challenge collection filters
  const filteredChallenges = AVAILABLE_CHALLENGES.filter(c => {
    const langMatch = selectedLanguageFilter === "all" || c.language === selectedLanguageFilter;
    const diffMatch = selectedDifficultyFilter === "all" || c.difficulty === selectedDifficultyFilter;
    return langMatch && diffMatch;
  });

  // Calculate user total solved counters
  const solvedCount = userStats.completedChallenges.length;

  // Leaderboard ranking calculations: Assemble current dynamic client user profile
  const fullLeaderboardList: LeaderboardEntry[] = [
    ...leaderboard,
    {
      id: "current-student-user",
      name: "Você (Estudante Arena)",
      xp: userStats.xp,
      level: userStats.level,
      avatar: "🛡️",
      badgesCount: userStats.badges.length,
      isCurrentUser: true
    }
  ].sort((a, b) => b.xp - a.xp);

  // Trigger copy URL string
  const executeCopyShare = (message: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedNotification(message);
    setTimeout(() => setCopiedNotification(null), 3000);

    // Trigger badge Unlock "Arquiteto de Portfólio" if they share profile
    if (!userStats.badges.includes("portfolio_builder")) {
      const updatedB = [...userStats.badges, "portfolio_builder"];
      const b = AVAILABLE_BADGES.find(x => x.id === "portfolio_builder");
      if (b) {
        setUnlockedBadgeNotify(b);
        setTimeout(() => setUnlockedBadgeNotify(null), 10000);
      }
      setUserStats(prev => ({
        ...prev,
        badges: updatedB
      }));
    }
  };

  // Render Language Badge Tag Helper
  const renderLanguageLabel = (lang: string) => {
    switch (lang) {
      case "javascript":
        return <span className="text-xs bg-yellow-950/40 text-yellow-500 border border-yellow-500/20 px-2 py-0.5 rounded">JavaScript</span>;
      case "python":
        return <span className="text-xs bg-blue-950/40 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded">Python</span>;
      case "typescript":
        return <span className="text-xs bg-cyan-950/40 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded">TypeScript</span>;
      case "html-css":
        return <span className="text-xs bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">HTML/CSS</span>;
      case "portugol":
        return <span className="text-xs bg-orange-950/40 text-orange-400 border border-orange-500/20 px-2 py-0.5 rounded">Português 🇧🇷</span>;
      default:
        return null;
    }
  };

  // Render Difficulty Tag Helper
  const renderDifficultyLabel = (diff: string) => {
    switch (diff) {
      case "easy":
        return <span className="text-[10px] uppercase font-semibold text-emerald-400 bg-emerald-950/30 px-1.5 py-0.5 rounded border border-emerald-500/10">Fácil</span>;
      case "medium":
        return <span className="text-[10px] uppercase font-semibold text-yellow-400 bg-yellow-950/30 px-1.5 py-0.5 rounded border border-yellow-500/10">Médio</span>;
      case "hard":
        return <span className="text-[10px] uppercase font-semibold text-rose-400 bg-rose-950/30 px-1.5 py-0.5 rounded border border-rose-500/10">Difícil</span>;
      default:
        return null;
    }
  };

  // Radar chart source compiler
  const radarData = [
    { name: "JavaScript", XP: userStats.languageXP.javascript || 20 },
    { name: "Python", XP: userStats.languageXP.python || 20 },
    { name: "TypeScript", XP: userStats.languageXP.typescript || 20 },
    { name: "HTML/CSS", XP: userStats.languageXP["html-css"] || 20 },
    { name: "Português", XP: userStats.languageXP.portugol || 20 }
  ];

  // Compile timeline of student performance
  const timelineData = [...userStats.history].reverse().map(item => ({
    name: item.challengeTitle.substring(0, 15) + "...",
    XP: item.xpEarned
  }));

  // Render markdown presentation profile for Export Tab
  const portfolioMarkdown = `# Codex Arena - Portfólio de Progresso Estudantil
## Perfil do Usuário: Código & Conquistas de Alta Padrão
- **Nível Alcançado:** ${userStats.level}
- **XP Total Acumulado:** ${userStats.xp}
- **Desafios Concluídos:** ${solvedCount}
- **Badges Desbloqueadas:** ${userStats.badges.length}/6

### 🏆 Conquistas Desbloqueadas
${AVAILABLE_BADGES.filter(b => userStats.badges.includes(b.id))
  .map(b => `* **${b.title}**: ${b.description}`).join("\n")}

### 📁 Soluções de Código Desenvolvidas e Avaliadas:
${AVAILABLE_CHALLENGES.filter(c => userStats.completedChallenges.includes(c.id))
  .map(c => `
#### Desafio: ${c.title} (${c.language.toUpperCase()} | ${c.difficulty.toUpperCase()})
\`\`\`${c.language}
${drafts[c.id] || "Código indisponível"}
\`\`\`
*(Solução validada e recompensada na Codex Arena)*
`).join("\n")}
`;

  const renderPersistentHeader = () => {
    return (
      <header className="sticky top-0 z-40 w-full bg-zinc-950/85 backdrop-blur-md border-b border-zinc-900/60 px-4 md:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo Brand left */}
          <div 
            onClick={() => navigateToTab("inicio", "/")}
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            <LayonBrandLogo className="h-9 w-9 filter drop-shadow-[0_0_8px_rgba(59,130,246,0.3)] animate-pulse" />
            <div>
              <h1 className="text-sm font-extrabold tracking-tight text-white leading-none flex items-center">
                <span>Layon</span>
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent ml-0.5 font-black uppercase">AI</span>
                <span className="text-[9px] text-blue-400 font-mono tracking-widest uppercase font-bold ml-1.5 opacity-90">SYSTEMS</span>
              </h1>
              <span className="text-[8px] text-zinc-400 font-mono tracking-wider block font-bold leading-none mt-1">
                DESAFIE. APRENDA. EVOLUA.
              </span>
            </div>
          </div>

          {/* Central menu navigation - Desktop */}
          <div className="hidden md:flex items-center gap-6 text-xs font-semibold">
            <button 
              onClick={() => navigateToTab("inicio", "/")}
              className={`transition relative py-1 ${activeTab === "inicio" ? "text-emerald-400 font-bold" : "text-zinc-405 hover:text-white"}`}
            >
              Início
              {activeTab === "inicio" && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-400 rounded" />}
            </button>
            <button 
              onClick={() => navigateToTab("python-leetcode", "/desafios")}
              className={`transition relative py-1 ${activeTab === "python-leetcode" || activeTab === "challenges" ? "text-emerald-400 font-bold" : "text-zinc-405 hover:text-white"}`}
            >
              Desafios
              {(activeTab === "python-leetcode" || activeTab === "challenges") && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-400 rounded" />}
            </button>
            <button 
              onClick={() => navigateToTab("academy", "/trilhas")}
              className={`transition relative py-1 ${activeTab === "academy" ? "text-emerald-400 font-bold" : "text-zinc-450 hover:text-white"}`}
            >
              Trilhas
              {activeTab === "academy" && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-400 rounded" />}
            </button>
            <button 
              onClick={() => navigateToTab("leaderboard", "/ranking")}
              className={`transition relative py-1 ${activeTab === "leaderboard" ? "text-emerald-400 font-bold" : "text-zinc-450 hover:text-white"}`}
            >
              Ranking
              {activeTab === "leaderboard" && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-400 rounded" />}
            </button>
            <button 
              onClick={() => navigateToTab("sobre", "/sobre")}
              className={`transition relative py-1 ${activeTab === "sobre" ? "text-emerald-400 font-bold" : "text-zinc-450 hover:text-white"}`}
            >
              Sobre
              {activeTab === "sobre" && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-400 rounded" />}
            </button>
          </div>

          {/* Right Actions Block */}
          <div className="flex items-center gap-3">
            {!currentUser ? (
              <>
                <button
                  onClick={() => setAuthView("login")}
                  className="text-zinc-400 hover:text-white font-semibold text-xs px-3 py-2 transition"
                >
                  Entrar
                </button>
                <button
                  onClick={() => setAuthView("register")}
                  className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-4 py-2 rounded-lg text-xs transition shadow-md shadow-emerald-500/10"
                >
                  Começar grátis
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-1.5 px-3 flex items-center gap-2 text-[11px] font-bold text-zinc-350">
                  <span className="text-emerald-400 font-mono">Nív {userStats.level}</span>
                  <span className="text-zinc-650">|</span>
                  <span>@{currentUser.username}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white hover:bg-red-950/20 hover:border-red-500/30 text-[10px] font-bold px-2.5 py-2 border border-zinc-805 rounded-lg transition"
                >
                  Sair
                </button>
              </div>
            )}

            {/* Mobile Burger Menu Toggle Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-zinc-400 hover:text-white p-1"
            >
              <span className="sr-only">Menu</span>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-zinc-900 flex flex-col gap-2.5 text-xs font-semibold select-none">
            <button 
              onClick={() => { navigateToTab("inicio", "/"); setIsMobileMenuOpen(false); }}
              className={`text-left py-2 px-3 rounded-lg ${activeTab === "inicio" ? "bg-emerald-500/10 text-emerald-400" : "text-zinc-400 hover:text-white"}`}
            >
              Início
            </button>
            <button 
              onClick={() => { navigateToTab("python-leetcode", "/desafios"); setIsMobileMenuOpen(false); }}
              className={`text-left py-2 px-3 rounded-lg ${activeTab === "python-leetcode" || activeTab === "challenges" ? "bg-emerald-500/10 text-emerald-400" : "text-zinc-400 hover:text-white"}`}
            >
              Desafios
            </button>
            <button 
              onClick={() => { navigateToTab("academy", "/trilhas"); setIsMobileMenuOpen(false); }}
              className={`text-left py-2 px-3 rounded-lg ${activeTab === "academy" ? "bg-emerald-500/10 text-emerald-400" : "text-zinc-400 hover:text-white"}`}
            >
              Trilhas
            </button>
            <button 
              onClick={() => { navigateToTab("leaderboard", "/ranking"); setIsMobileMenuOpen(false); }}
              className={`text-left py-2 px-3 rounded-lg ${activeTab === "leaderboard" ? "bg-emerald-500/10 text-emerald-400" : "text-zinc-400 hover:text-white"}`}
            >
              Ranking
            </button>
            <button 
              onClick={() => { navigateToTab("sobre", "/sobre"); setIsMobileMenuOpen(false); }}
              className={`text-left py-2 px-3 rounded-lg ${activeTab === "sobre" ? "bg-emerald-500/10 text-emerald-400" : "text-zinc-400 hover:text-white"}`}
            >
              Sobre
            </button>
          </div>
        )}
      </header>
    );
  };

  const isStudentTab = activeTab !== "inicio" && activeTab !== "sobre";
  if (!currentUser && isStudentTab) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-zinc-950 relative overflow-x-hidden">
        {/* Glow decoration */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[100px] pointer-events-none translate-y-1/2" />

        {/* Persistent Premium Header */}
        {renderPersistentHeader()}

        <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col justify-center">
          <GuestLockView 
            onGuestLogin={handleGuestEntry} 
            onSignUp={() => setAuthView("register")} 
            onLogIn={() => setAuthView("login")} 
          />
        </main>
        
        <footer className="border-t border-zinc-900 py-8 px-4 text-center text-xs text-zinc-500 bg-zinc-950">
          <p>© 2026 Layon AI Systems. Todos os direitos reservados. Projetado para mini SaaS e autonomia financeira sob inteligência artificial.</p>
        </footer>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-zinc-950 relative overflow-x-hidden">
        {/* Glow decoration */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[100px] pointer-events-none translate-y-1/2" />

        {/* Top Floating Glass Header of Landing */}
        <header className="border-b border-zinc-900/60 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 px-4 md:px-8 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div onClick={() => navigateToTab("inicio", "/")} className="flex items-center gap-2.5 cursor-pointer select-none">
              <LayonBrandLogo className="h-9 w-9 filter drop-shadow-[0_0_8px_rgba(59,130,246,0.3)] animate-pulse" />
              <div>
                <h1 className="text-sm font-extrabold tracking-tight text-white leading-none flex items-center">
                  <span>Layon</span>
                  <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent ml-0.5 font-black uppercase">AI</span>
                  <span className="text-[9px] text-blue-400 font-mono tracking-widest uppercase font-bold ml-1.5 opacity-90">SYSTEMS</span>
                </h1>
                <span className="text-[8px] text-zinc-400 font-mono tracking-wider block font-bold leading-none mt-1">
                  DESAFIE. APRENDA. EVOLUA.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setAuthView("login")}
                className="text-xs md:text-sm font-semibold text-zinc-300 hover:text-white transition px-3 py-1.5 rounded-lg"
              >
                Log In
              </button>
              <button
                onClick={() => setAuthView("register")}
                className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs md:text-sm font-bold px-4 py-2 rounded-xl transition shadow-md shadow-emerald-500/10"
              >
                Criar Conta
              </button>
            </div>
          </div>
        </header>

        {/* Auth Modals or Views Overlay */}
        {authView !== "landing" && (
          <div className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-zinc-900 border border-zinc-850 w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl relative"
            >
              {/* Close button */}
              <button
                onClick={() => { setAuthView("landing"); setAuthError(null); setAuthSuccess(null); }}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white transition text-xs font-mono border border-zinc-805 rounded-lg p-1 px-2.5"
              >
                fechar [esc]
              </button>

              <div className="p-6 md:p-8">
                {authView === "register" ? (
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Matrícula Premium</div>
                      <h2 className="text-xl font-bold text-white">Criar Nova Conta de Estudante</h2>
                      <p className="text-xs text-zinc-400 font-sans">Preencha os campos abaixo para iniciar sua jornada autônoma.</p>
                    </div>

                    {authError && (
                      <div className="p-3 bg-red-950/40 border border-red-500/20 rounded-xl text-xs text-red-500 flex items-center gap-2">
                        <XCircle size={16} /> <span>{authError}</span>
                      </div>
                    )}
                    {authSuccess && (
                      <div className="p-3 bg-emerald-950/40 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 flex items-center gap-2">
                        <CheckCircle2 size={16} /> <span>{authSuccess}</span>
                      </div>
                    )}

                    <div className="space-y-3 pt-2">
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-450 mb-1 font-mono">Nome de usuário</label>
                        <input
                          type="text"
                          required
                          value={regUsername}
                          onChange={(e) => setRegUsername(e.target.value)}
                          placeholder="Ex: layon_developer"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-450 mb-1 font-mono">Conta do GitHub</label>
                        <input
                          type="text"
                          value={regGithub}
                          onChange={(e) => setRegGithub(e.target.value)}
                          placeholder="Ex: seu-username-do-github"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-450 mb-1 font-mono">WhatsApp (Contato Rápido)</label>
                        <input
                          type="text"
                          required
                          value={regWhatsapp}
                          onChange={(e) => setRegWhatsapp(e.target.value)}
                          placeholder="Ex: (11) 98765-4321"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-450 mb-1 font-mono">E-mail</label>
                        <input
                          type="email"
                          required
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="Ex: voce@exemplo.com"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-450 mb-1 font-mono">Senha</label>
                        <input
                          type="password"
                          required
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="Mínimo 6 caracteres"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isAuthSubmitting}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-3 px-4 rounded-xl transition shadow-md shadow-emerald-500/15 flex items-center justify-center gap-2 mt-4 text-xs"
                    >
                      {isAuthSubmitting ? <span className="animate-spin h-3.5 w-3.5 border-2 border-zinc-950 border-t-transparent rounded-full" /> : "Criar Meu Acesso Grátis"}
                    </button>

                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={() => { setAuthView("login"); setAuthError(null); }}
                        className="text-xs text-zinc-400 hover:text-white transition"
                      >
                        Já possui conta registrada? <span className="text-emerald-400 font-semibold underline">Fazer Login</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Acesso do Estudante</div>
                      <h2 className="text-xl font-bold text-white">Fazer Login no Layon AI</h2>
                      <p className="text-xs text-zinc-400">Entre com suas credenciais registradas para carregar seu progresso.</p>
                    </div>

                    {authError && (
                      <div className="p-3 bg-red-950/40 border border-red-500/20 rounded-xl text-xs text-red-500 flex items-center gap-2">
                        <XCircle size={16} /> <span>{authError}</span>
                      </div>
                    )}
                    {authSuccess && (
                      <div className="p-3 bg-emerald-950/40 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 flex items-center gap-2">
                        <CheckCircle2 size={16} /> <span>{authSuccess}</span>
                      </div>
                    )}

                    <div className="space-y-3 pt-2">
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-450 mb-1 font-mono">E-mail</label>
                        <input
                          type="email"
                          required
                          value={authEmail}
                          onChange={(e) => setAuthEmail(e.target.value)}
                          placeholder="voce@exemplo.com"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-450 mb-1 font-mono">Senha</label>
                        <input
                          type="password"
                          required
                          value={authPassword}
                          onChange={(e) => setAuthPassword(e.target.value)}
                          placeholder="Sua senha secreta"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isAuthSubmitting}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-3 px-4 rounded-xl transition shadow-md shadow-emerald-500/15 flex items-center justify-center gap-2 mt-4 text-xs"
                    >
                      {isAuthSubmitting ? <span className="animate-spin h-3.5 w-3.5 border-2 border-zinc-950 border-t-transparent rounded-full" /> : "Fazer Login e Sincronizar"}
                    </button>

                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={() => { setAuthView("register"); setAuthError(null); }}
                        className="text-xs text-zinc-400 hover:text-white transition"
                      >
                        Ainda não se matriculou? <span className="text-emerald-400 font-semibold underline">Registrar Conta</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {/* Landing Main Hero Content */}
        <main className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 flex flex-col items-center text-center relative z-10 flex-1 justify-center">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1 text-[11px] text-emerald-400 font-semibold tracking-wider uppercase font-mono mb-6 animate-pulse">
            <Sparkles size={12} /> PROJETO LAYON AI SYSTEMS ATIVO
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold tracking-tight text-white mb-6 max-w-4xl leading-tight">
            Sistemas Autônomos, <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 bg-clip-text text-transparent">
              Mini SaaS & Renda
            </span>
          </h2>

          <p className="text-zinc-400 text-sm md:text-lg max-w-2xl mb-10 leading-relaxed">
            Seja bem-vindo à Codex Arena. Matricule-se para projetar, rodar e analisar sistemas autônomos geradores de caixa com inteligência artificial inteligente de última geração.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full max-w-md">
            <button
              onClick={() => setAuthView("register")}
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-bold px-8 py-4 rounded-xl transition transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-500/15 flex items-center justify-center gap-2 text-sm"
            >
              Começar Grátis Agora <ChevronRight size={16} />
            </button>
            <button
              onClick={handleGuestEntry}
              className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white font-semibold px-6 py-4 rounded-xl transition border border-zinc-850 flex items-center justify-center gap-1.5 text-sm"
              title="Acessar sem criar uma conta para testar os desafios"
            >
              Entrar como Convidado
            </button>
          </div>

          {/* Dynamic Showcase Panel of Living Autonomous Agents */}
          <section className="w-full max-w-4xl mt-16 md:mt-24 bg-zinc-900/60 border border-zinc-900/85 rounded-2xl p-6 md:p-8 text-left relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 right-0 p-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] rounded-full font-bold font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                SIMULADOR LIVE
              </span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 bg-emerald-500/10 border border-emerald-400/20 rounded-xl flex items-center justify-center text-lg text-emerald-400 animate-pulse">
                <Bot size={18} />
              </div>
              <div>
                <h3 className="text-zinc-200 font-bold text-sm">Painel Geral de Sistemas Autônomos Ativos</h3>
                <p className="text-zinc-400 text-xs">Análise de telemetria das instâncias de Mini SaaS integradas com IA</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 flex flex-col justify-between h-32">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] tracking-wider text-zinc-400 uppercase font-mono font-semibold">Agente CRM Layon</span>
                  <span className="bg-emerald-990/40 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded uppercase font-semibold tracking-wider font-mono">Ativo</span>
                </div>
                <div>
                  <div className="text-lg font-bold text-zinc-250">9.450 disparos efetuados</div>
                  <div className="text-[10px] text-zinc-500 font-mono">Status: Buscando leads qualificados</div>
                </div>
              </div>

              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 flex flex-col justify-between h-32">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] tracking-wider text-zinc-400 uppercase font-mono font-semibold">Restaurant Bot Mini-SaaS</span>
                  <span className="bg-emerald-990/40 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded uppercase font-semibold tracking-wider font-mono">Rendimento</span>
                </div>
                <div>
                  <div className="text-lg font-bold text-zinc-250">MRR R$ 14.800,00</div>
                  <div className="text-[10px] text-zinc-500 font-mono font-sans mt-0.5">Status: Processando pedidos ativos</div>
                </div>
              </div>

              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 flex flex-col justify-between h-32">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] tracking-wider text-zinc-400 uppercase font-mono font-semibold">Mecanismo de Desafios Codex</span>
                  <span className="bg-emerald-990/40 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded uppercase font-semibold tracking-wider font-mono">Disponível</span>
                </div>
                <div>
                  <div className="text-lg font-bold text-zinc-250">10 Desafios Ativos</div>
                  <div className="text-[10px] text-zinc-500 font-mono">Status: Resolva código e ganhe XP</div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-zinc-850 flex items-center justify-between flex-wrap gap-4 text-xs select-none">
              <span className="text-zinc-500">Estudantes matriculados ativos: <strong className="text-zinc-300">1.450+</strong></span>
              <span className="text-zinc-500 font-mono text-[10px]">Layon AI Systems • 100% Autônomo</span>
            </div>
          </section>
        </main>

        <footer className="border-t border-zinc-900 py-8 px-4 text-center text-xs text-zinc-500 bg-zinc-950">
          <p>© 2026 Layon AI Systems. Todos os direitos reservados. Projetado para mini SaaS e autonomia financeira sob inteligência artificial.</p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-zinc-950">

      {/* COMPETITOR SIMULATED NOTIFICATION BANNER */}
      <AnimatePresence>
        {competitorUpdateNotify && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="fixed top-4 right-4 z-50 bg-zinc-900/95 border border-emerald-500/30 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-md"
          >
            <div className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="text-xs text-zinc-200 font-medium font-sans">{competitorUpdateNotify}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SNACKBAR COPY NOTIFIER */}
      <AnimatePresence>
        {copiedNotification && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-zinc-950 font-medium text-sm px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 border border-emerald-400/20"
          >
            <CheckCircle2 size={18} />
            <span>{copiedNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* UNLOCKED BADGE BANNER ACTION MODAL */}
      <AnimatePresence>
        {unlockedBadgeNotify && (
          <div className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: -20 }}
              className="bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 rounded-3xl border border-emerald-500/30 max-w-md w-full text-center relative overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1)_0%,transparent_70%)] pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="h-24 w-24 rounded-full bg-emerald-500/10 border border-emerald-400/40 flex items-center justify-center text-4xl mb-6 shadow-lg animate-bounce">
                  🏆
                </div>
                <div className="text-xs font-semibold text-emerald-400 tracking-widest uppercase mb-1">CONQUISTA REBOCADA</div>
                <h3 className="text-2xl font-bold text-white mb-2">{unlockedBadgeNotify.title}</h3>
                <p className="text-zinc-300 text-sm mb-6 px-2">{unlockedBadgeNotify.description}</p>
                
                <div className="bg-zinc-950/60 rounded-xl px-4 py-2 border border-white/5 mb-6 text-xs text-zinc-400">
                  <span className="font-semibold text-zinc-300">Critério:</span> {unlockedBadgeNotify.criteria}
                </div>

                <button
                  onClick={() => setUnlockedBadgeNotify(null)}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold py-3 px-6 rounded-xl transition duration-200 shadow-md shadow-emerald-500/20"
                >
                  Continuar Desbravando
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PERSISTENT BRAND HEADER */}
      {renderPersistentHeader()}

      {/* GAMIFICATION STATS HUD - Only visible on student tabs when logged in */}
      {activeTab !== "inicio" && activeTab !== "sobre" && currentUser && (
        <div className="bg-zinc-950 border-b border-zinc-900 w-full border-zinc-900/60 px-4 md:px-8 py-3 relative z-30 select-none">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Level & XP progress */}
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 flex items-center justify-center rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 text-zinc-950 font-extrabold text-xs shadow">
                NÍV {userStats.level}
              </div>
              <div className="w-28 md:w-36 overflow-hidden">
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-zinc-400 font-mono">{userStats.xp} XP</span>
                  <span className="text-zinc-500 font-mono">{(userStats.level * 500)} XP</span>
                </div>
                <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${levelProgressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Quick badges indicators */}
            <div className="flex items-center gap-4 text-xs font-medium flex-wrap">
              <div className="flex items-center gap-1.5 text-orange-400">
                <span>🔥</span>
                <span>{userStats.streak} dias ativos</span>
              </div>
              <span className="text-zinc-800 hidden sm:inline">|</span>
              <div className="flex items-center gap-1.5 text-violet-400">
                <Award size={14} />
                <span>{userStats.badges.length}/{AVAILABLE_BADGES.length} Conquistas</span>
              </div>
              <span className="text-zinc-800 hidden sm:inline">|</span>
              <div className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 size={14} />
                <span>{solvedCount} Desafios</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* COMPONENT NAVIGATION BAR */}
      {activeTab !== "inicio" && activeTab !== "sobre" && (
        <nav className="border-b border-zinc-900 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap gap-1.5 py-2">
          
          <button
            onClick={() => setActiveTab("python-leetcode")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition duration-150 ${
              activeTab === "python-leetcode"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Terminal size={15} className="text-yellow-400" />
            <span>Python LeetCode</span>
            <span className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-1 py-0.2 text-[8px] rounded uppercase font-bold tracking-wider">Iniciante</span>
          </button>

          <button
            onClick={() => setActiveTab("challenges")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition duration-150 ${
              activeTab === "challenges"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Compass size={15} />
            <span>Bots & Automação</span>
          </button>

          <button
            onClick={() => setActiveTab("academy")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition duration-150 relative ${
              activeTab === "academy"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <BookOpen size={15} />
            <span>Ensino & Estudos</span>
            <span className="bg-amber-500 text-zinc-950 px-1 py-0.2 text-[8px] rounded uppercase font-bold tracking-wider">Aulas</span>
          </button>

          <button
            onClick={() => setActiveTab("community")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition duration-150 ${
              activeTab === "community"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <MessageSquare size={15} />
            <span>Comunidade & Dicas</span>
          </button>

          <button
            onClick={() => setActiveTab("generator")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold transition duration-150 relative ${
              activeTab === "generator"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Sparkles size={15} className={activeTab === "generator" ? "text-emerald-400 animate-pulse" : "text-zinc-500"} />
            <span>Gerador IA (SaaS)</span>
            <span className="bg-emerald-500 text-zinc-950 px-1 py-0.2 text-[8px] rounded uppercase font-bold tracking-wider">Ouro</span>
          </button>

          <button
            onClick={() => setActiveTab("github")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition duration-150 ${
              activeTab === "github"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Github size={15} className="text-violet-400" />
            <span>Medalhas GitHub</span>
          </button>

          <button
            onClick={() => setActiveTab("metrics")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition duration-150 ${
              activeTab === "metrics"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <BarChart3 size={15} />
            <span>Métricas</span>
          </button>

          <button
            onClick={() => setActiveTab("leaderboard")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition duration-150 ${
              activeTab === "leaderboard"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Trophy size={15} />
            <span>Ranking</span>
          </button>

          <button
            onClick={() => setActiveTab("portfolio")}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition duration-150 relative ${
              activeTab === "portfolio"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <FileCode size={15} />
            <span>Portfólio & Repo</span>
            {solvedCount > 0 && !userStats.badges.includes("portfolio_builder") && (
              <span className="absolute -top-1 -right-1 block h-2.5 w-2.5 rounded-full bg-emerald-500 border border-zinc-950 animate-pulse" />
            )}
          </button>

          {currentUser && (currentUser.isAdmin || currentUser.username.toLowerCase() === "dujao") && (
            <button
              onClick={() => setActiveTab("admin")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition duration-150 relative border ${
                activeTab === "admin"
                  ? "bg-purple-500/15 text-purple-300 border-purple-500/40 shadow-sm shadow-purple-500/10"
                  : "bg-purple-950/20 border-purple-900/30 text-purple-400 hover:text-purple-300 hover:bg-purple-950/40"
              }`}
            >
              <Users size={15} />
              <span>Painel Admin</span>
              <span className="bg-purple-500 text-zinc-950 px-1 py-0.2 text-[8px] rounded uppercase font-bold tracking-wider">DuJao</span>
            </button>
          )}

        </div>
      </nav>
      )}

      {/* CORE FRAMEWORK WORKSPACE */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col justify-start">
        
        {/* SUB VIEW LANDING: HERO BLOCK */}
        {activeTab === "inicio" && (
          <LandingHeroView 
            onStartCoding={() => {
              if (currentUser) {
                setActiveTab("python-leetcode");
              } else {
                setAuthView("register");
              }
            }} 
            onViewChallenges={() => {
              setActiveTab("python-leetcode");
            }}
          />
        )}

        {/* SUB VIEW EDITORIAL: ABOUT DETAILS */}
        {activeTab === "sobre" && (
          <AboutView onBackToHome={() => setActiveTab("inicio")} />
        )}
        
        {/* SUB VIEW 0: PYTHON LEETCODE ARENA FOR BEGINNERS */}
        {activeTab === "python-leetcode" && (() => {
          const defaultPythonList = [
            { id: 1, titulo: "Soma Repetida", descricao: "Crie uma função 'soma_repetida(numero, vezes)' que multiplica um número por uma quantidade usando apenas soma em um loop.", funcao: "soma_repetida", exemplos: [{input: "soma_repetida(5, 3)", output: "15"}, {input: "soma_repetida(2, 4)", output: "8"}], testes: [{input: [5,3], output: 15}], dica: "Crie uma variável acumuladora iniciada com 0. Depois use um loop 'for' para somar o 'numero' repetidas vezes (conforme a variável 'vezes').", initialCode: "def soma_repetida(numero, vezes):\n    # Escreva sua lógica de soma acumulada em um loop aqui\n    pass", xpReward: 100 },
            { id: 2, titulo: "Número Par", descricao: "Escreva uma função 'eh_par(n)' que determine se um número inteiro fornecido 'n' é par ou não. Retorne True se for par, e False caso contrário.", funcao: "eh_par", exemplos: [{input: "eh_par(4)", output: "True"}, {input: "eh_par(7)", output: "False"}], testes: [{input: [4], output: true}], dica: "Lembre que um número é par quando o resto da sua divisão por 2 é igual a zero. Em Python, use o operador de módulo '%' (Ex: n % 2 == 0).", initialCode: "def eh_par(n):\n    # Retorne True se n for par, ou False se for ímpar\n    pass", xpReward: 100 },
            { id: 3, titulo: "Inverter String", descricao: "Crie uma função 'inverter_texto(texto)' que receba uma string qualquer e retorne essa mesma string invertida, de trás para frente.", funcao: "inverter_texto", exemplos: [{input: "inverter_texto('python')", output: "'nohtyp'"}, {input: "inverter_texto('codex')", output: "'xedoc'"}], testes: [{input: ["python"], output: "nohtyp"}], dica: "Em Python, você pode inverter strings usando fatiamento simples (slice) de forma rápida: texto[::-1]. Ou usar uma estrutura de repetição.", initialCode: "def inverter_texto(texto):\n    # Retorne o texto invertido\n    pass", xpReward: 120 },
            { id: 4, titulo: "Fatorial Simples", descricao: "Crie uma função 'fatorial(n)' que calcule e retorne o fatorial de um número inteiro não negativo (n!). Relembre que fatorial(0) é 1.", funcao: "fatorial", exemplos: [{input: "fatorial(5)", output: "120"}, {input: "fatorial(3)", output: "6"}], testes: [{input: [5], output: 120}], dica: "Você pode utilizar uma variável 'resultado = 1' e multiplicá-la por todos os números inteiros de 1 até n usando um loop.", initialCode: "def fatorial(n):\n    # Calcule o fatorial n!\n    pass", xpReward: 150 },
            { id: 5, titulo: "Maior de Três", descricao: "Escreva uma função 'maior_numero(a, b, c)' que receba três números e determine qual deles é o maior, retornando-o.", funcao: "maior_numero", exemplos: [{input: "maior_numero(10, 15, 8)", output: "15"}, {input: "maior_numero(-3, -1, -5)", output: "-1"}], testes: [{input: [10, 15, 8], output: 15}], dica: "Você pode usar condicionais 'if' e 'elif' para comparar os três valores, ou a função nativa do Python 'max(a, b, c)' que resolve diretamente.", initialCode: "def maior_numero(a, b, c):\n    # Retorne o maior entre a, b e c\n    pass", xpReward: 130 }
          ];

          const listToUse = pythonChallenges.length > 0 ? pythonChallenges : defaultPythonList;
          const activeCh = listToUse.find((ch: any) => ch.id === selectedPythonId) || listToUse[0];
          const activeCode = pythonDrafts[selectedPythonId] !== undefined ? pythonDrafts[selectedPythonId] : (activeCh?.initialCode || "");
          
          // Count progress
          const totalCount = listToUse.length;
          const completedCount = listToUse.filter((ch: any) => 
            (userStats.completedChallenges || []).includes(`python-leetcode-${ch.id}`)
          ).length;
          const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

          const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
            if (e.key === "Tab") {
              e.preventDefault();
              const start = e.currentTarget.selectionStart;
              const end = e.currentTarget.selectionEnd;
              const newValue = e.currentTarget.value.substring(0, start) + "    " + e.currentTarget.value.substring(end);
              
              setPythonDrafts(prev => {
                const updated = { ...prev, [selectedPythonId]: newValue };
                localStorage.setItem("codex_python_drafts", JSON.stringify(updated));
                return updated;
              });

              setTimeout(() => {
                const target = document.getElementById("python-editor-textarea") as HTMLTextAreaElement;
                if (target) {
                  target.selectionStart = target.selectionEnd = start + 4;
                }
              }, 0);
            }
          };

          const handleCodeChange = (val: string) => {
            setPythonDrafts(prev => {
              const updated = { ...prev, [selectedPythonId]: val };
              localStorage.setItem("codex_python_drafts", JSON.stringify(updated));
              return updated;
            });
          };

          const handleResetCode = () => {
            if (window.confirm("Deseja realmente restaurar o código para o modelo original?")) {
              handleCodeChange(activeCh?.initialCode || "");
              setPythonValidationResult(null);
            }
          };

          // Executar código no primeiro caso de teste (Simulado localmente)
          const handleRunMockCode = async () => {
            setIsPythonRunningMock(true);
            setPythonValidationResult(null);
            try {
              const resp = await fetch("/api/validar", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  code: activeCode,
                  challenge_id: selectedPythonId,
                  email: currentUser?.email || "guest@codex.arena"
                })
              });
              const data = await resp.json();
              
              // format dynamic simulation runner mock response
              setPythonValidationResult({
                success: data.success,
                message: data.success 
                  ? "Código executado em modo de rascunho com sucesso! Passou em todos os testes." 
                  : "Rascunho executado. Verifique os logs de teste abaixo para refinar sua lógica.",
                results: data.results,
                stdout: data.stdout || "Função executada com sucesso.",
                stderr: data.stderr
              });
            } catch (err: any) {
              setPythonValidationResult({
                success: false,
                message: "Erro de rascunho: " + err.message
              });
            } finally {
              setIsPythonRunningMock(false);
            }
          };

          // Enviar solução completa para validar no servidor SQLite & conceder XP
          const handleValidateSubmittedCode = async () => {
            setIsPythonValidating(true);
            setPythonValidationResult(null);
            try {
              const resp = await fetch("/api/validar", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  code: activeCode,
                  challenge_id: selectedPythonId,
                  email: currentUser?.email || "guest@codex.arena"
                })
              });
              const data = await resp.json();
              setPythonValidationResult(data);

              if (data.success) {
                const xpReward = activeCh?.xpReward || 100;
                
                // update stats immediately in React state
                setUserStats(prev => {
                  const completedList = prev.completedChallenges ? [...prev.completedChallenges] : [];
                  const chalKey = `python-leetcode-${selectedPythonId}`;
                  if (!completedList.includes(chalKey)) {
                    completedList.push(chalKey);
                  }
                  
                  const updatedStats = {
                    ...prev,
                    xp: prev.xp + xpReward,
                    completedChallenges: completedList,
                    languageXP: {
                      ...prev.languageXP,
                      python: (prev.languageXP?.python || 0) + xpReward
                    }
                  };
                  localStorage.setItem("codex_user_stats", JSON.stringify(updatedStats));
                  return updatedStats;
                });

                // Display badges if user finalized the python set
                const currentPythonKey = `python-leetcode-${selectedPythonId}`;
                const mergedCompleted = [...(userStats.completedChallenges || [])];
                if (!mergedCompleted.includes(currentPythonKey)) {
                  mergedCompleted.push(currentPythonKey);
                }

                const answeredAll = listToUse.every((ch: any) => 
                  mergedCompleted.includes(`python-leetcode-${ch.id}`)
                );

                if (answeredAll && !userStats.badges.includes("python_master")) {
                  // unlock python_master badge
                  const pyBadge = {
                    id: "python_master",
                    title: "Mestre das Serpentes",
                    description: "Desbloqueou todos os desafios de Python para Principiantes",
                    icon: "🐍",
                    xpBonus: 250,
                    rarity: "Lendária" as const,
                    criteria: "Resolver todos os 5 desafios de Python para Principiantes."
                  };
                  
                  setUnlockedBadgeNotify(pyBadge);
                  setTimeout(() => setUnlockedBadgeNotify(null), 10000);

                  setUserStats(prev => {
                    const next = {
                      ...prev,
                      badges: [...(prev.badges || []), "python_master"],
                      xp: prev.xp + 250
                    };
                    localStorage.setItem("codex_user_stats", JSON.stringify(next));
                    return next;
                  });
                }
              }
            } catch (err: any) {
              setPythonValidationResult({
                success: false,
                message: "Falha na sincronização lógica: " + err.message
              });
            } finally {
              setIsPythonValidating(false);
            }
          };

          return (
            <div className="flex flex-col gap-6" id="python-leetcode-workspace">
              
              {/* Header Dashboard Banner */}
              <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 h-40 w-40 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="flex flex-col gap-2 max-w-xl relative">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 text-xs px-2.5 py-1 rounded-full font-semibold font-mono tracking-wide uppercase flex items-center gap-1">
                      🐍 Python Beginner Arena
                    </span>
                    <span className="text-xs text-zinc-500">•</span>
                    <span className="text-xs text-zinc-400 font-mono">Modo LeetCode</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold font-sans tracking-tight text-white">
                    Python para Principiantes
                  </h2>
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-sans mt-1">
                    Desenvolva lógica de programação real definindo funções puras diretamente no navegador. 
                    Nosso motor analisa a saída, avalia recursões e valida condicionais de forma automática e segura.
                  </p>
                </div>

                {/* Progress Circle & XP Display Card */}
                <div className="flex items-center gap-5 bg-zinc-900/40 border border-zinc-800/80 p-4 rounded-xl min-w-[240px]">
                  <div className="relative h-12 w-12 flex items-center justify-center bg-zinc-950 rounded-full border border-zinc-800">
                    <span className="text-xs font-bold text-yellow-400 font-mono">{progressPercent}%</span>
                    <svg className="absolute -inset-1 transform -rotate-90" width="56" height="56">
                      <circle cx="28" cy="28" r="24" stroke="currentColor" className="text-zinc-800" strokeWidth="3" fill="transparent" />
                      <circle cx="28" cy="28" r="24" stroke="currentColor" className="text-yellow-400 transition-all duration-500" strokeWidth="3" fill="transparent"
                        strokeDasharray={150} strokeDashoffset={150 - (150 * progressPercent) / 100} />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Arena Completa</div>
                    <div className="text-sm font-bold text-zinc-200 mt-0.5">{completedCount} de {totalCount} resolvidos</div>
                    <div className="text-[11px] text-emerald-400 font-mono mt-0.5 flex items-center gap-1">
                      <Zap size={11} /> +{(listToUse.find((c: any) => c.id === selectedPythonId)?.xpReward || 100)} XP neste desafio
                    </div>
                  </div>
                </div>
              </div>

              {/* Master Split Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* LHS Challenges Sidebar */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                  <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 flex flex-col gap-3 shadow-lg">
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
                      <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">Selecione o Problema</span>
                      <span className="text-[10px] bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-0.5 rounded font-mono font-bold">Python v3.10</span>
                    </div>

                    <div className="flex flex-col gap-2 mt-1">
                      {isPythonLoading ? (
                        <div className="flex flex-col items-center justify-center p-8 gap-2 text-zinc-400">
                          <RefreshCw className="animate-spin text-yellow-400" size={24} />
                          <span className="text-xs">Carregando catálogo de desafios...</span>
                        </div>
                      ) : (
                        listToUse.map((ch: any) => {
                          const isDone = (userStats.completedChallenges || []).includes(`python-leetcode-${ch.id}`);
                          const isSelected = selectedPythonId === ch.id;
                          return (
                            <button
                              key={ch.id}
                              onClick={() => {
                                setSelectedPythonId(ch.id);
                                setPythonValidationResult(null);
                                setPythonClueOpen(false);
                              }}
                              className={`w-full text-left p-3.5 rounded-xl border transition-all duration-150 flex items-center justify-between gap-3 ${
                                isSelected
                                  ? "bg-yellow-500/[0.04] border-yellow-500/30 shadow-md shadow-yellow-500/[0.02]"
                                  : "bg-zinc-900/10 border-zinc-900 hover:border-zinc-800 hover:bg-zinc-900/40"
                              }`}
                            >
                              <div className="flex flex-col gap-1 truncate">
                                <div className="flex items-center gap-2">
                                  <span className={`h-1.5 w-1.5 rounded-full ${isDone ? "bg-emerald-400" : "bg-zinc-600"}`} />
                                  <span className={`text-xs font-bold leading-tight ${isSelected ? "text-yellow-400" : "text-zinc-200"}`}>
                                    {ch.id}. {ch.titulo}
                                  </span>
                                </div>
                                <span className="text-[10px] text-zinc-500 truncate font-sans">
                                  {ch.descricao}
                                </span>
                              </div>

                              <div className="flex flex-col items-end gap-1 shrink-0">
                                {isDone ? (
                                  <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded uppercase font-bold font-mono">
                                    Concluído
                                  </span>
                                ) : (
                                  <span className="text-[9px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded font-mono">
                                    Pendente
                                  </span>
                                )}
                                <span className="text-[9px] text-yellow-500/80 font-mono font-bold">
                                  +{ch.xpReward || 100} XP
                                </span>
                              </div>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* SQLite Database Viewer Widget */}
                  <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 flex flex-col gap-3 shadow-lg">
                    <div className="flex items-center gap-2 text-zinc-400 pb-2 border-b border-zinc-900">
                      <ShieldCheck size={14} className="text-blue-400" />
                      <span className="text-xs font-bold uppercase tracking-wider font-mono">SQLite Local State</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                      A plataforma se comunica com bancos de dados SQLite locais. Você pode visualizar a estrutura de tabelas relacionais do seu progresso abaixo:
                    </p>
                    <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-2.5 space-y-1.5 font-mono text-[10px]">
                      <div className="text-blue-400">TABLE desafios (id, titulo, funcao, dados_json)</div>
                      <div className="text-blue-400">TABLE usuarios (id, nome, email, senha)</div>
                      <div className="text-emerald-500">TABLE progresso (user_id, desafio_id, concluido=1)</div>
                    </div>
                  </div>
                </div>

                {/* RHS Active Arena Pane */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                  
                  {/* Outer Grid split: Challenge description vs Code Editor panel */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                    
                    {/* Left Pane inside Grid: Problem Details */}
                    <div className="xl:col-span-12 bg-zinc-950 border border-zinc-900 rounded-2xl p-5 flex flex-col gap-4 shadow-lg min-h-[220px]">
                      <div>
                        <div className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest font-bold">Problema #{activeCh?.id}</div>
                        <h3 className="text-lg font-bold text-white font-sans mt-0.5">{activeCh?.titulo}</h3>
                      </div>

                      <div className="bg-zinc-900/30 border border-zinc-800/60 p-4 rounded-xl">
                        <p className="text-xs text-zinc-300 leading-relaxed font-sans whitespace-pre-line">
                          {activeCh?.descricao}
                        </p>
                      </div>

                      {/* Code Examples Section */}
                      <div className="space-y-2">
                        <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono font-bold">Casos de Exemplo:</div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {activeCh?.exemplos?.map((ex: any, idx: number) => (
                            <div key={idx} className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-3 flex flex-col gap-1 ml-0 min-w-0">
                              <span className="text-[9px] text-zinc-500 font-mono font-bold">EXEMPLO #{idx + 1}</span>
                              <div className="text-xs font-mono text-zinc-300">
                                <span className="text-zinc-500">Entrada:</span> <code className="bg-zinc-900 px-1 py-0.5 rounded text-yellow-400">{ex.input}</code>
                              </div>
                              <div className="text-xs font-mono text-zinc-300">
                                <span className="text-zinc-500">Retorno:</span> <code className="bg-zinc-900 px-1 py-0.5 rounded text-emerald-400">{ex.output}</code>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Hint Trigger Bar */}
                      <div className="flex flex-col gap-3 pt-2">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setPythonClueOpen(!pythonClueOpen)}
                            className="flex items-center gap-2 text-xs font-semibold text-yellow-400 hover:text-yellow-300 transition duration-150"
                          >
                            <Lightbulb size={14} className={pythonClueOpen ? "fill-yellow-400" : ""} />
                            <span>{pythonClueOpen ? "Ocultar Dica Útil" : "Ver Dica de Algoritmo"}</span>
                          </button>
                        </div>

                        {pythonClueOpen && (
                          <div className="bg-yellow-500/[0.03] border border-yellow-500/20 rounded-xl p-4 flex gap-3 text-xs leading-relaxed text-yellow-250/90 font-sans">
                            <span className="text-yellow-400 text-sm select-none">💡</span>
                            <div>
                              <span className="font-semibold block text-yellow-400 mb-1">Dica Estrutural:</span>
                              {activeCh?.dica}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Pane inside Grid: Editor View */}
                    <div className="xl:col-span-12 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col shadow-lg overflow-hidden min-h-[460px]">
                      
                      {/* Editor Top Bar Controls */}
                      <div className="bg-zinc-950 border-b border-zinc-900 px-4 py-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1.5">
                            <div className="h-3 w-3 rounded-full bg-rose-500/30 border border-rose-500/40" />
                            <div className="h-3 w-3 rounded-full bg-amber-500/30 border border-amber-500/40" />
                            <div className="h-3 w-3 rounded-full bg-emerald-500/30 border border-emerald-500/40" />
                          </div>
                          <span className="text-zinc-500 font-mono text-xs ml-2 select-none">editor.py • Python 3</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={handleResetCode}
                            className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-md transition"
                            title="Restaurar código padrão"
                          >
                            <RefreshCw size={11} />
                            <span>Restaurar Template</span>
                          </button>
                        </div>
                      </div>

                      {/* Custom Monospace Code Input Area */}
                      <div className="flex-grow flex items-stretch min-h-[300px] bg-zinc-950 text-white font-mono text-xs p-4 relative">
                        <div className="flex select-none flex-col text-right pr-3.5 border-r border-zinc-900 text-zinc-600 font-mono select-none">
                          {Array.from({ length: Math.max(12, (activeCode.match(/\n/g) || []).length + 3) }).map((_, i) => (
                            <span key={i} className="block text-[11px] leading-5">{i + 1}</span>
                          ))}
                        </div>

                        <textarea
                          id="python-editor-textarea"
                          value={activeCode}
                          onChange={(e) => handleCodeChange(e.target.value)}
                          onKeyDown={handleKeyDown}
                          spellCheck={false}
                          autoComplete="off"
                          autoCorrect="off"
                          autoCapitalize="off"
                          className="flex-grow bg-transparent pl-4 border-none outline-none focus:ring-0 text-white leading-5 font-mono text-xs tracking-wide resize-none select-text"
                          placeholder="# Escreva sua função em Python aqui..."
                          style={{ minHeight: "260px" }}
                        />
                      </div>

                      {/* Action Submission Buttons Footer Container */}
                      <div className="bg-zinc-950 border-t border-zinc-900 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-1">
                          <div className="h-2 w-2 rounded-full bg-yellow-400 animate-pulse mr-1" />
                          <span className="text-[11px] text-zinc-400 font-mono">Identação sugerida: 4 espaços</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={handleRunMockCode}
                            disabled={isPythonRunningMock || isPythonValidating}
                            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-zinc-300 hover:text-white bg-zinc-900 disabled:opacity-40 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition"
                          >
                            {isPythonRunningMock ? (
                              <RefreshCw size={12} className="animate-spin" />
                            ) : (
                              <Play size={12} className="text-zinc-400" />
                            )}
                            <span>Testar Rascunho</span>
                          </button>

                          <button
                            onClick={handleValidateSubmittedCode}
                            disabled={isPythonValidating || isPythonRunningMock}
                            className={`flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-zinc-950 hover:bg-opacity-90 disabled:opacity-45 bg-yellow-400 rounded-lg shadow-lg shadow-yellow-500/5 transition`}
                          >
                            {isPythonValidating ? (
                              <RefreshCw size={12} className="animate-spin" />
                            ) : (
                              <ArrowRight size={12} />
                            )}
                            <span>Submeter Resolução</span>
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* Dynamic Execution Feedback Result Center */}
                  {pythonValidationResult && (
                    <div className={`border rounded-2xl bg-zinc-950 p-5 shadow-lg flex flex-col gap-4 overflow-hidden relative ${
                      pythonValidationResult.success 
                        ? "border-emerald-500/20" 
                        : "border-rose-500/20"
                    }`}>
                      
                      {/* Banner result feedback header */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-zinc-900">
                        <div className="flex items-center gap-2.5">
                          <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm ${
                            pythonValidationResult.success ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                          }`}>
                            {pythonValidationResult.success ? "✓" : "×"}
                          </div>
                          <div>
                            <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest leading-none">Resultado do Julgamento</h4>
                            <span className="text-sm font-bold text-white font-sans mt-1 block">
                              {pythonValidationResult.success ? "✅ Correto (Todos os Testes Passaram!)" : "❌ Incorreto (Alguns Casos Falharam)"}
                            </span>
                          </div>
                        </div>

                        {pythonValidationResult.success && (
                          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl px-4 py-2 font-mono text-xs text-right font-semibold">
                            XP Concedido: <span className="font-bold">+{activeCh?.xpReward || 100} XP</span>
                          </div>
                        )}
                      </div>

                      {/* Display validation custom status feedback messages */}
                      <div className="bg-zinc-900/40 border border-zinc-805/40 p-4 rounded-xl leading-relaxed text-xs text-zinc-300">
                        <span className="font-bold text-zinc-400 block mb-1">Feedback do Juiz Virtual:</span>
                        {pythonValidationResult.message}
                      </div>

                      {/* If compiler output exists */}
                      {(pythonValidationResult.stdout || pythonValidationResult.stderr) && (
                        <div className="space-y-1.5">
                          <div className="text-[10px] text-zinc-500 uppercase font-mono tracking-wider font-semibold">Saída do Interpretador Python:</div>
                          <pre className="bg-zinc-950 border border-zinc-900/80 p-3.5 rounded-lg text-xs leading-relaxed text-zinc-400 font-mono overflow-x-auto whitespace-pre-wrap max-h-40">
                            {pythonValidationResult.stderr ? (
                              <span className="text-rose-400">{pythonValidationResult.stderr}</span>
                            ) : (
                              pythonValidationResult.stdout
                            )}
                          </pre>
                        </div>
                      )}

                      {/* List Test-Case assertions in a beautiful Grid table */}
                      {pythonValidationResult.results && pythonValidationResult.results.length > 0 && (
                        <div className="space-y-3 pt-1">
                          <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Assertion Suites (Verificação):</h5>
                          <div className="flex flex-col gap-2.5">
                            {pythonValidationResult.results.map((r: any, i: number) => (
                              <div
                                key={i}
                                className={`p-3.5 rounded-xl border text-xs flex flex-col gap-2 ${
                                  r.passed 
                                    ? "bg-emerald-950/[0.04] border-emerald-500/15" 
                                    : "bg-rose-950/[0.04] border-rose-500/15"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-3 font-semibold flex-wrap">
                                  <div className="flex items-center gap-2">
                                    <span className={`h-2 w-2 rounded-full ${r.passed ? "bg-emerald-400" : "bg-rose-400"}`} />
                                    <span className={r.passed ? "text-emerald-400" : "text-rose-400"}>
                                      {r.passed ? "✔ Teste Passou" : "✘ Teste Falhou"} • Cenário #{i + 1}
                                    </span>
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-[11px] font-mono leading-relaxed">
                                  <div className="bg-zinc-900/40 p-2 rounded border border-zinc-850">
                                    <span className="text-zinc-500 text-[10px] block">Dado de entrada:</span>
                                    <span className="text-zinc-200 break-all">{r.input}</span>
                                  </div>
                                  <div className="bg-zinc-900/40 p-2 rounded border border-zinc-850">
                                    <span className="text-zinc-500 text-[10px] block">Retorno esperado (Target):</span>
                                    <span className="text-emerald-400 break-all">{r.expected}</span>
                                  </div>
                                  <div className="bg-zinc-900/40 p-2 rounded border border-zinc-850">
                                    <span className="text-zinc-500 text-[10px] block">Sua função retornou (Actual):</span>
                                    {r.error ? (
                                      <span className="text-rose-400 break-all select-all font-semibold" title={r.error}>
                                        [Erro de Execução]
                                      </span>
                                    ) : (
                                      <span className={r.passed ? "text-emerald-400 break-all" : "text-rose-400 break-all"}>
                                        {r.actual !== undefined ? r.actual : "None"}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                {r.error && (
                                  <div className="text-[10px] text-rose-400/80 font-mono mt-1 bg-rose-950/10 border border-rose-500/10 p-2 rounded leading-normal">
                                    <span className="font-bold">Mensagem de erro:</span> {r.error}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  )}

                </div>

              </div>
              
            </div>
          );
        })()}

        {/* SUB VIEW 1: CHALLENGES EXPLORER AND EDITOR ARENA */}
        {activeTab === "challenges" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Column: Challenge list and custom filter controllers */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              
              {/* Category list filters */}
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4 flex flex-col gap-3">
                <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">Filtros da Arena</div>
                
                {/* Language list */}
                <div>
                  <label className="text-[10px] text-zinc-500 font-bold uppercase font-mono block mb-1.5">Linguagem</label>
                  <select 
                    value={selectedLanguageFilter}
                    onChange={(e) => setSelectedLanguageFilter(e.target.value)}
                    className="w-full bg-zinc-950 hover:bg-zinc-900 border border-zinc-805 border-zinc-800 text-xs text-zinc-300 py-2.5 px-3 rounded-lg focus:outline-none focus:border-emerald-500/60 transition"
                  >
                    <option value="all">Todas as linguagens</option>
                    <option value="portugol">Português 🇧🇷 (Pseudocódigo)</option>
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="typescript">TypeScript</option>
                    <option value="html-css">HTML/CSS</option>
                  </select>
                </div>

                {/* Difficulty list */}
                <div>
                  <label className="text-[10px] text-zinc-500 font-bold uppercase font-mono block mb-1.5">Dificuldade</label>
                  <select 
                    value={selectedDifficultyFilter}
                    onChange={(e) => setSelectedDifficultyFilter(e.target.value)}
                    className="w-full bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 border-zinc-800 text-xs text-zinc-300 py-2.5 px-3 rounded-lg focus:outline-none focus:border-emerald-500/60 transition"
                  >
                    <option value="all">Todas as dificuldades</option>
                    <option value="easy">Fácil</option>
                    <option value="medium">Médio</option>
                    <option value="hard">Difícil</option>
                  </select>
                </div>
              </div>

              {/* Challenge catalog collection */}
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4 flex flex-col gap-3 min-h-[300px] lg:max-h-[550px] overflow-y-auto">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">Exercícios Disponíveis</span>
                  <span className="text-[10px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full font-mono">{filteredChallenges.length}</span>
                </div>

                <div className="flex flex-col gap-2">
                  {filteredChallenges.length === 0 ? (
                    <div className="text-center py-12 text-xs text-zinc-500 italic">
                      Nenhum desafio encontrado para os filtros selecionados.
                    </div>
                  ) : (
                    filteredChallenges.map((challenge) => {
                      const isSelected = selectedChallenge.id === challenge.id;
                      const isComplete = userStats.completedChallenges.includes(challenge.id);
                      
                      return (
                        <button
                          key={challenge.id}
                          onClick={() => {
                            setSelectedChallenge(challenge);
                            setMentorFeedback(null);
                          }}
                          className={`text-left p-3.5 rounded-xl border transition flex flex-col items-start gap-2 group ${
                            isSelected
                              ? "bg-emerald-500/10 border-emerald-500/40 ring-1 ring-emerald-500/20"
                              : "bg-zinc-950/40 border-zinc-900 hover:bg-zinc-900/40 hover:border-zinc-800"
                          }`}
                        >
                          <div className="w-full flex items-center justify-between gap-2">
                            <span className={`text-[10px] font-bold font-mono uppercase ${
                              isComplete 
                                ? "text-emerald-400 bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-500/10" 
                                : "text-emerald-400 bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-500/10"
                            }`}>
                              {challenge.category}
                            </span>
                            
                            {/* Complete State sign icon */}
                            {isComplete ? (
                              <span className="bg-emerald-950 text-emerald-400 h-5 w-5 rounded-full flex items-center justify-center text-[10px] uppercase font-bold border border-emerald-500/10" title="Desafio concluído!">
                                ✓
                              </span>
                            ) : (
                              <span className="text-[11px] text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded-md font-mono border border-emerald-500/10 font-semibold group-hover:scale-105 transition-transform duration-100">
                                +{challenge.xpReward} XP
                              </span>
                            )}
                          </div>

                          <h3 className={`text-sm font-bold leading-snug group-hover:text-emerald-400 transition-colors ${
                            isSelected ? "text-emerald-300" : "text-zinc-200"
                          }`}>
                            {challenge.title}
                          </h3>

                          <div className="w-full flex items-center justify-between text-[11px] text-zinc-500 pt-1 border-t border-zinc-900/50">
                            <div className="flex gap-1.5">
                              {renderLanguageLabel(challenge.language)}
                              {renderDifficultyLabel(challenge.difficulty)}
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* Center/Right Column: Exercise playground and prompt panel */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Challenge description box container */}
              <div className="bg-gradient-to-brand bg-zinc-900/40 border border-zinc-805 border-zinc-800 rounded-2xl p-5 md:p-6 relative overflow-hidden shadow-xl">
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/50 to-transparent h-1/4 pointer-events-none" />
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-white/5">
                  <div>
                    <span className="text-[10px] text-emerald-400 uppercase font-mono tracking-widest font-bold">DESAFIO ATIVO</span>
                    <h2 className="text-xl font-bold text-white">{selectedChallenge.title}</h2>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {renderLanguageLabel(selectedChallenge.language)}
                    {renderDifficultyLabel(selectedChallenge.difficulty)}
                    <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-lg font-mono font-semibold">
                      +{selectedChallenge.xpReward} XP
                    </span>
                  </div>
                </div>

                <p className="text-sm text-zinc-350 text-zinc-300 leading-relaxed max-w-none whitespace-pre-line mb-6">
                  {selectedChallenge.description}
                </p>

                {/* Local Cases indices */}
                <div className="bg-zinc-950/60 rounded-xl p-4 border border-white/5">
                  <h4 className="text-xs font-mono font-semibold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Info size={13} className="text-emerald-400" />
                    Casos de Estudo de Entrada / Saída Simulada:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    {selectedChallenge.testCases.map((tc, idx) => (
                      <div key={idx} className="bg-zinc-900/60 rounded-lg p-2.5 border border-white/5 font-mono flex items-center justify-between gap-4">
                        <span className="text-zinc-400"><span className="text-emerald-400 font-bold">Entrada:</span> {tc.input}</span>
                        <span className="text-emerald-400"><span className="text-zinc-500">→ Retorna:</span> {tc.output}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Monospace Code Editor space */}
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl flex flex-col">
                <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-805 border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 block" />
                    </div>
                    <span className="text-xs font-mono text-zinc-400 ml-2">editor_arena.{selectedChallenge.language === "python" ? "py" : selectedChallenge.language === "html-css" ? "html" : "ts"}</span>
                  </div>

                  <button
                    onClick={() => {
                      if (confirm("Deseja restaurar o código ao template inicial?")) {
                        handleEditCode(selectedChallenge.initialCode);
                      }
                    }}
                    className="text-[10px] text-zinc-500 hover:text-zinc-300 font-mono flex items-center gap-1 cursor-pointer"
                    title="Resetar template código"
                  >
                    <RefreshCw size={10} />
                    Resetar template
                  </button>
                </div>

                <div className={`relative flex-grow ${selectedChallenge.language === 'html-css' ? 'grid grid-cols-1 lg:grid-cols-2 bg-zinc-950/80' : 'bg-transparent'}`}>
                  
                  {/* Left Column code editor */}
                  <div className="relative">
                    {/* Styled Line Gutter code editor */}
                    <div className="absolute top-0 left-0 bottom-0 w-11 bg-zinc-950/50 border-r border-zinc-900/80 flex flex-col pt-4 items-center select-none">
                      {Array.from({ length: 15 }).map((_, i) => (
                        <span key={i} className="text-[10px] font-mono text-zinc-650 text-zinc-600 leading-normal mb-1">{i + 1}</span>
                      ))}
                    </div>

                    <textarea
                      value={drafts[selectedChallenge.id] ?? selectedChallenge.initialCode}
                      onChange={(e) => handleEditCode(e.target.value)}
                      className="w-full min-h-[320px] h-full bg-transparent text-zinc-200 font-mono text-xs p-4 pl-14 focus:outline-none focus:ring-0 leading-normal resize-y block"
                      placeholder="// Escreva seu código aqui para o desafio..."
                      spellCheck="false"
                    />
                  </div>

                  {/* Right Column conditional preview split */}
                  {selectedChallenge.language === 'html-css' && (
                    <div className="border-t lg:border-t-0 lg:border-l border-zinc-900 flex flex-col h-full min-h-[320px]">
                      <div className="bg-zinc-950 px-4 py-2 text-[10px] uppercase font-bold tracking-wider text-zinc-400 font-mono border-b border-zinc-900">
                        🖥️ Previsualização em Tempo Real (Landing Page)
                      </div>
                      <iframe
                        title="Challenge HTML CSS Live Preview"
                        srcDoc={`
                          <!DOCTYPE html>
                          <html>
                            <head>
                              <script src="https://cdn.tailwindcss.com"></script>
                              <style>
                                body { background-color: #09090b; color: #f4f4f5; font-family: sans-serif; display: flex; flex-direction: column; min-height: 100vh; padding: 1.5rem; justify-content: center; }
                              </style>
                            </head>
                            <body>
                              ${drafts[selectedChallenge.id] ?? selectedChallenge.initialCode}
                            </body>
                          </html>
                        `}
                        className="w-full h-full min-h-[290px] bg-zinc-950 block border-0 flex-grow"
                        sandbox="allow-scripts"
                      />
                    </div>
                  )}

                </div>

                {/* Submitions control dashboard */}
                <div className="bg-zinc-950 p-4 border-t border-zinc-800 flex flex-wrap gap-3 items-center justify-between">
                  
                  <div className="text-xs text-zinc-500 flex items-center gap-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span>Tutor de IA Integrado</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={runActiveCode}
                      disabled={isRunningCode || isAiLoading}
                      className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-xs font-semibold py-2 px-3.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <BookOpen size={14} className={isRunningCode ? "animate-spin" : ""} />
                      {isRunningCode ? "Compilando..." : "Simular Compilação"}
                    </button>

                    <button
                      onClick={() => handleAiAction("hint")}
                      disabled={isAiLoading || isRunningCode}
                      className="bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold py-2 px-3.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Bot size={14} />
                      Pedir Dica Inteligente
                    </button>

                    <button
                      onClick={() => handleAiAction("submit")}
                      disabled={isAiLoading || isRunningCode}
                      className="bg-emerald-500 hover:bg-emerald-450 text-zinc-950 text-xs font-bold py-2 px-4 rounded-xl transition flex items-center gap-1.5 shadow-md shadow-emerald-500/20 cursor-pointer disabled:opacity-50"
                    >
                      <Send size={14} />
                      {isAiLoading ? "Analisando..." : "Submeter Solução"}
                    </button>
                  </div>

                </div>
              </div>

              {/* Bottom Pane: AI Mentor feedback logs / Simulation log files */}
              {(isAiLoading || mentorFeedback || runLogs.length > 0) && (
                <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
                  
                  {/* Console Header */}
                  <div className="bg-zinc-950 px-5 py-4 border-b border-zinc-805 border-zinc-800 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="h-6 w-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xs">
                        🤖
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-zinc-300 font-mono">Consola de Tutoria Médica & Testes</span>
                    </div>

                    {mentorFeedback && (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-zinc-500 font-mono">Pontuação:</span>
                        <div className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold ${
                          mentorFeedback.score && mentorFeedback.score >= 90
                            ? "bg-emerald-950 text-emerald-400 border border-emerald-500/20"
                            : mentorFeedback.score && mentorFeedback.score >= 60
                            ? "bg-yellow-950 text-yellow-400 border border-yellow-500/20"
                            : "bg-rose-950 text-rose-400 border border-rose-500/20"
                        }`}>
                          {mentorFeedback.score}/100
                        </div>
                      </div>
                    )}
                  </div>

                  {/* AI Mentor Load overlay */}
                  {isAiLoading && (
                    <div className="p-8 text-center flex flex-col items-center justify-center min-h-[160px] bg-zinc-900/40">
                      <div className="h-10 w-10 border-4 border-zinc-800 border-t-emerald-500 rounded-full animate-spin mb-4" />
                      <p className="text-sm font-semibold text-zinc-200">{aiResponseQuote}</p>
                      <span className="text-xs text-zinc-500 font-mono mt-1">Conectando com o mentor virtual gemini-2.5-flash...</span>
                    </div>
                  )}

                  {/* AI Output Content structure */}
                  {mentorFeedback && !isAiLoading && (
                    <div className="flex flex-col">
                      
                      {/* Sub-tabs output categories */}
                      <div className="flex border-b border-zinc-800 bg-zinc-950/40 px-4">
                        <button
                          onClick={() => setFeedbackTab("summary")}
                          className={`px-4 py-3 text-xs font-mono font-semibold relative transition cursor-pointer ${
                            feedbackTab === "summary" ? "text-emerald-400" : "text-zinc-500 hover:text-zinc-300"
                          }`}
                        >
                          📝 Resumo da Solução
                          {feedbackTab === "summary" && <span className="absolute bottom-0 inset-x-4 h-0.5 bg-emerald-500" />}
                        </button>

                        <button
                          onClick={() => setFeedbackTab("hints")}
                          className={`px-4 py-3 text-xs font-mono font-semibold relative transition cursor-pointer ${
                            feedbackTab === "hints" ? "text-emerald-400" : "text-zinc-500 hover:text-zinc-300"
                          }`}
                        >
                          💡 Pistas Lógicas
                          {feedbackTab === "hints" && <span className="absolute bottom-0 inset-x-4 h-0.5 bg-emerald-500" />}
                        </button>

                        <button
                          onClick={() => setFeedbackTab("tips")}
                          className={`px-4 py-3 text-xs font-mono font-semibold relative transition cursor-pointer ${
                            feedbackTab === "tips" ? "text-emerald-400" : "text-zinc-500 hover:text-zinc-300"
                          }`}
                        >
                          🛠️ Dicas Técnicas
                          {feedbackTab === "tips" && <span className="absolute bottom-0 inset-x-4 h-0.5 bg-emerald-500" />}
                        </button>

                        <button
                          onClick={() => setFeedbackTab("mentor")}
                          className={`px-4 py-3 text-xs font-mono font-semibold relative transition cursor-pointer ${
                            feedbackTab === "mentor" ? "text-emerald-400" : "text-zinc-500 hover:text-zinc-300"
                          }`}
                        >
                          🤖 Mentor Virtual
                          {feedbackTab === "mentor" && <span className="absolute bottom-0 inset-x-4 h-0.5 bg-emerald-500" />}
                        </button>
                      </div>

                      {/* Output details block panels */}
                      <div className="p-6 min-h-[150px] bg-zinc-950/10">
                        {feedbackTab === "summary" && (
                          <div className="space-y-4">
                            <div className="flex items-center gap-2.5">
                              {renderLanguageLabel(selectedChallenge.language)}
                              <span className="text-[10px] text-slate-500 font-mono">revisado com inteligência de análise</span>
                            </div>

                            {/* Submission status alert indicator */}
                            {mentorFeedback.action === "submit" && (
                              <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                                mentorFeedback.correct
                                  ? "bg-emerald-950/20 border-emerald-500/20 text-emerald-350"
                                  : "bg-rose-950/20 border-rose-500/20 text-rose-350"
                              }`}>
                                <div className="text-xl mt-0.5">
                                  {mentorFeedback.correct ? "🏆" : "❌"}
                                </div>
                                <div className="text-xs">
                                  <div className="font-bold mb-0.5">
                                    {mentorFeedback.correct ? "Desafio Resolvido com Sucesso!" : "Critérios de Resolução Incompletos"}
                                  </div>
                                  <p className="text-slate-400">
                                    {mentorFeedback.correct
                                      ? `Parabéns! Sua solução atende perfeitamente aos requisitos lógicos e foi recompensada com o XP respectivo (+${selectedChallenge.xpReward} XP).`
                                      : "Alguns casos de validação não se comportaram como esperado. Leia as orientações abaixo para debugar seu algoritmo."}
                                  </p>
                                </div>
                              </div>
                            )}

                            <div>
                              <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">Resumo Sintático do Código:</h4>
                              <p className="text-xs text-slate-400 leading-relaxed max-w-none">{mentorFeedback.summary}</p>
                            </div>
                          </div>
                        )}

                        {feedbackTab === "hints" && (
                          <div className="space-y-3">
                            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">Mapeamento de Rotas Lógicas (Clues):</h4>
                            {mentorFeedback.hints && mentorFeedback.hints.length > 0 ? (
                              <ul className="space-y-2.5">
                                {mentorFeedback.hints.map((hint, i) => (
                                  <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                                    <span className="text-indigo-400 font-bold font-mono">{(i+1)}.</span>
                                    <span className="leading-relaxed">{hint}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-xs italic text-slate-500">Nenhum indício incremental necessário para este status.</p>
                            )}
                          </div>
                        )}

                        {feedbackTab === "tips" && (
                          <div className="space-y-3">
                            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">Dicas Técnicas e Melhores Práticas (Big O & Clean Code):</h4>
                            {mentorFeedback.tips && mentorFeedback.tips.length > 0 ? (
                              <ul className="space-y-1.5 text-xs text-slate-400">
                                {mentorFeedback.tips.map((tip, i) => (
                                  <li key={i} className="flex items-start gap-2 bg-slate-900/50 p-2.5 rounded-lg border border-white/5 leading-relaxed">
                                    <span className="text-amber-400">⚡</span>
                                    <span>{tip}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-xs italic text-slate-500">Sua semântica está impecável! Nenhuma correção anotada.</p>
                            )}
                          </div>
                        )}

                        {feedbackTab === "mentor" && (
                          <div className="space-y-4">
                            <div className="flex items-center gap-3">
                              <div className="h-9 w-9 rounded-full bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center text-lg shadow">
                                🤖
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-white leading-tight">Conselheiro virtual Codex</h4>
                                <span className="text-[10px] text-slate-500 font-mono">Revisão por Inteligência Artificial</span>
                              </div>
                            </div>
                            <div className="bg-slate-900/30 p-3.5 rounded-xl border border-white/5 text-xs text-slate-300 leading-relaxed whitespace-pre-line italic font-sans">
                              "{mentorFeedback.mentorComment}"
                            </div>
                          </div>
                        )}
                      </div>

                    </div>
                  )}

                  {/* Local Simulated Interpreter Logs compiler */}
                  {runLogs.length > 0 && !mentorFeedback && !isAiLoading && (
                    <div className="p-5 font-mono text-xs text-zinc-450 bg-zinc-950/90 border-t border-zinc-900 border-dashed">
                      
                      {/* Grid containing verification suites */}
                      {runCodeResults && runCodeResults.length > 0 && (
                        <div className="border border-zinc-800 rounded-xl bg-zinc-900/10 p-4 space-y-3 font-sans mb-4">
                          <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wide">
                            🧪 Conjunto de Testes Unitários de Verificação:
                          </h4>
                          <div className="flex flex-col gap-2.5">
                            {runCodeResults.map((res) => (
                              <div
                                key={res.id}
                                className={`p-3 rounded-lg border text-xs flex flex-col gap-2 ${
                                  res.passed
                                    ? "bg-emerald-950/15 border-emerald-500/20 text-emerald-300"
                                    : "bg-rose-950/15 border-rose-500/20 text-rose-300"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-3 font-semibold flex-wrap">
                                  <span className="flex items-center gap-1.5">
                                    {res.passed ? "✓ PASSOU" : "❌ FALHOU"} • Teste #{res.id + 1}
                                  </span>
                                  <span className="text-[10px] bg-zinc-950 px-2 py-0.5 rounded text-zinc-400 border border-zinc-800">
                                    Entrada: {res.input}
                                  </span>
                                </div>
                                <div className="font-mono text-[11px] grid grid-cols-1 md:grid-cols-2 gap-2 bg-zinc-950/40 p-2 rounded border border-white/5">
                                  <div>
                                    <span className="text-zinc-500">Esperado:</span>{" "}
                                    <span className="text-zinc-300">{res.expected}</span>
                                  </div>
                                  <div>
                                    <span className="text-zinc-500">Retornado:</span>{" "}
                                    <span className={res.passed ? "text-emerald-400" : "text-rose-400"}>
                                      {res.error ? `Erro: ${res.error}` : res.output}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Console standard outputs stdout */}
                      <div>
                        <div className="flex justify-between items-center mb-2 pb-2 border-b border-zinc-900">
                          <span className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Histórico de Saída (STDOUT):</span>
                          <button onClick={() => { setRunLogs([]); setRunCodeResults(null); }} className="text-zinc-500 hover:text-zinc-350 text-[10px] cursor-pointer">Limpar consola</button>
                        </div>
                        <div className="space-y-1.5">
                          {runLogs.map((log, i) => (
                            <div key={i} className={log.startsWith("✓") || log.startsWith("[Iniciando") ? "text-emerald-400 font-medium" : log.startsWith("❌") || log.startsWith("⚠") ? "text-rose-400 font-semibold" : "text-zinc-300"}>
                              {log}
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  )}

                </div>
              )}

            </div>

          </div>
        )}

        {/* SUB VIEW: IA GENERATOR SAAS */}
        {activeTab === "generator" && (
          <div className="flex flex-col gap-6">
            
            {/* Intro text */}
            <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 p-6 md:p-8 rounded-3xl border border-zinc-850 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.05),transparent_50%)] pointer-events-none" />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="max-w-2xl">
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono font-bold uppercase tracking-widest">
                    RECURSO EXCLUSIVO • MINI SAAS FACTORY
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-2 tracking-tight">
                    Ouro do Layon AI Systems: Gerador de Microrrobôs
                  </h2>
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                    Escreva sua ideia detalhada para um robô, chatbot ou mini-SaaS. Nosso motor inteligente gerará o **código-fonte completo do backend**, um **mockup de interface real com Tailwind** e a **estratégia perfeita de monetização** para você faturar recorrentemente!
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-3xl animate-bounce">
                    ✨
                  </div>
                </div>
              </div>
            </div>

            {/* Input card prompt */}
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 shadow-xl">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono mb-3">
                O que seu robô ou SaaS deve fazer?
              </h3>
              
              <div className="flex flex-col gap-4">
                <textarea
                  value={botPrompt}
                  onChange={(e) => setBotPrompt(e.target.value)}
                  placeholder="Ex: 'Quero um bot de agendamento automático para consultório de nutrição via WhatsApp que calcula imc e agenda consultas no google calendar' ou 'Quero um bot de recomendação de vinhos'..."
                  className="w-full min-h-[110px] bg-zinc-950 text-zinc-200 border border-zinc-800 p-4 rounded-2xl text-sm focus:outline-none focus:border-emerald-500/60 transition resize-y font-sans leading-relaxed"
                />

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2 text-[11px] text-zinc-500">
                    <span className="bg-zinc-950 px-2.5 py-1 rounded-full border border-zinc-800 cursor-pointer hover:border-emerald-500/30 transition hover:text-zinc-300" onClick={() => setBotPrompt("Quero um bot de WhatsApp para Pizzaria com roteamento de pedidos e triagem de cupons")}>Pizzaria</span>
                    <span className="bg-zinc-950 px-2.5 py-1 rounded-full border border-zinc-800 cursor-pointer hover:border-emerald-500/30 transition hover:text-zinc-300" onClick={() => setBotPrompt("Automação de agendamento e lembretes de suporte em tempo real para barbearia local")}>Barbearia</span>
                    <span className="bg-zinc-950 px-2.5 py-1 rounded-full border border-zinc-800 cursor-pointer hover:border-emerald-500/30 transition hover:text-zinc-300" onClick={() => setBotPrompt("Mini-SaaS de geração de posts para marcas de moda via IA de texto")}>Gerador Posts IA</span>
                    <span className="bg-zinc-950 px-2.5 py-1 rounded-full border border-zinc-800 cursor-pointer hover:border-emerald-500/30 transition hover:text-zinc-300" onClick={() => setBotPrompt("Bot de cobrança para e-commerce que avisa boletos vencidos automaticamente")}>Cobrança SMS</span>
                  </div>

                  <button
                    onClick={generateBotWithAi}
                    disabled={isGeneratingBot || !botPrompt.trim()}
                    className="bg-emerald-500 hover:bg-emerald-450 text-zinc-950 font-bold py-3 px-6 rounded-xl text-xs md:text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer disabled:opacity-40"
                  >
                    <Sparkles size={15} />
                    {isGeneratingBot ? "Construindo Sistemas..." : "Gerar Robô & Interface"}
                  </button>
                </div>
              </div>

              {botGenerationError && (
                <div className="mt-4 p-4 bg-rose-950/20 border border-rose-500/20 rounded-xl text-xs text-rose-300 leading-relaxed font-mono">
                  ⚠ {botGenerationError}
                </div>
              )}
            </div>

            {/* Generated bot panel */}
            <AnimatePresence mode="wait">
              {isGeneratingBot ? (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="bg-zinc-900/10 border border-zinc-850 p-12 rounded-3xl flex flex-col items-center justify-center text-center min-h-[300px] shadow"
                >
                  <div className="h-12 w-12 border-4 border-zinc-850 border-t-emerald-500 rounded-full animate-spin mb-4" />
                  <p className="text-sm font-semibold text-zinc-200">Forjando engrenagens operacionais com IA...</p>
                  <p className="text-xs text-zinc-500 max-w-sm mt-1 leading-relaxed">
                    Instanciando canais, mapeando o banco de dados temporário, escrevendo o layout e definindo a oferta de ocorrências estáveis.
                  </p>
                </motion.div>
              ) : generatedBot ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                  key={generatedBot.botName}
                >
                  
                  {/* Left Column: Code Workspace / Active Files & Gutter Editor */}
                  <div className="lg:col-span-6 flex flex-col gap-5">
                    
                    {/* File Tabs header selector */}
                    <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl flex flex-col">
                      <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-900 flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setActiveBotFile("frontend")}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition transition-all cursor-pointer ${
                              activeBotFile === "frontend"
                                ? "bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/10"
                                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
                            }`}
                          >
                            <FileCode size={13} />
                            index.html
                          </button>
                          <button
                            onClick={() => setActiveBotFile("backend")}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition transition-all cursor-pointer ${
                              activeBotFile === "backend"
                                ? "bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/10"
                                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
                            }`}
                          >
                            <span className="text-orange-400 font-bold block">🐍</span>
                            automacao.py
                          </button>
                        </div>

                        {/* Connection status badge online */}
                        <div className="flex items-center gap-1.5 bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 font-mono text-[9px] px-2.5 py-1 rounded-full uppercase font-bold tracking-widest">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 block animate-pulse" />
                          <span>Status: Ativo</span>
                        </div>
                      </div>

                      {/* Line Gutter & Code Editor area */}
                      <div className="relative">
                        <div className="absolute top-0 left-0 bottom-0 w-11 bg-zinc-950/50 border-r border-zinc-900 flex flex-col pt-4 items-center select-none font-mono">
                          {Array.from({ length: 15 }).map((_, i) => (
                            <span key={i} className="text-[10px] text-zinc-600 leading-normal mb-1">{i + 1}</span>
                          ))}
                        </div>

                        <textarea
                          value={activeBotFile === "frontend" ? editableBotHtml : editableBotCode}
                          onChange={(e) => {
                            if (activeBotFile === "frontend") {
                              setEditableBotHtml(e.target.value);
                            } else {
                              setEditableBotCode(e.target.value);
                            }
                          }}
                          className="w-full min-h-[350px] bg-zinc-950/10 text-zinc-300 font-mono text-xs p-4 pl-14 focus:outline-none focus:ring-0 leading-relaxed resize-y block"
                          placeholder={activeBotFile === "frontend" ? "<!-- Cole ou altere seu HTML Tailwind aqui -->" : "# Cole ou modifique suas automações Python aqui"}
                          spellCheck="false"
                        />
                      </div>

                      {/* Editor status bar actions */}
                      <div className="bg-zinc-950 p-3.5 border-t border-zinc-900 flex items-center justify-between flex-wrap gap-3">
                        <span className="text-[10px] text-zinc-500 font-mono">
                          {activeBotFile === "frontend" ? "HTML5 + Tailwind CSS" : "Python v3.11 + Express Router"}
                        </span>

                        <div className="flex gap-2">
                          {activeBotFile === "backend" ? (
                            <button
                              onClick={runActiveBotScript}
                              disabled={isBotRunning}
                              className="bg-emerald-500 hover:bg-emerald-450 text-zinc-950 text-xs font-bold py-2 px-4 rounded-xl transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                            >
                              <Play size={13} className={isBotRunning ? "animate-spin" : ""} />
                              {isBotRunning ? "Processando..." : "Executar Script do Robô"}
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                executeCopyShare("Dashboard HTML copiado!", editableBotHtml);
                              }}
                              className="bg-zinc-900 hover:bg-zinc-800 text-zinc-350 border border-zinc-850 text-xs font-semibold py-2 px-3.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                            >
                              <FileCode size={13} className="text-emerald-400" />
                              Copiar HTML Completo
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Python simulated retro execution logs */}
                    {activeBotFile === "backend" && botRunLogs.length > 0 && (
                      <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 font-mono text-xs text-zinc-400 space-y-1.5 max-h-[220px] overflow-y-auto">
                        <div className="flex justify-between items-center pb-2 border-b border-zinc-900 mb-2">
                          <span className="text-zinc-500 text-[9px] uppercase font-bold tracking-wider">Servidor de Logs Locais:</span>
                          <button onClick={() => setBotRunLogs([])} className="text-zinc-600 hover:text-zinc-400 text-[9px] cursor-pointer">Limpar</button>
                        </div>
                        {botRunLogs.map((log, i) => (
                          <div key={i} className={log.startsWith("[SUCCESS") ? "text-emerald-400" : log.startsWith("[EVENT") ? "text-amber-400" : log.startsWith("[AI MODEL") ? "text-indigo-400 animate-pulse" : "text-zinc-300"}>
                            {log}
                          </div>
                        ))}
                      </div>
                    )}

                  </div>

                  {/* Right Column: Live sandbox iframe, monetization strategy & active telemetry stats */}
                  <div className="lg:col-span-6 flex flex-col gap-6">
                    
                    {/* Live Sandbox Container */}
                    <div className="bg-zinc-900/20 border border-zinc-805 border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
                      <div className="bg-zinc-950 px-5 py-3 border-b border-zinc-900 flex items-center justify-between flex-wrap gap-2">
                        <span className="text-xs font-mono font-bold text-zinc-400">
                          🖥️ sandbox_visualizador.live
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-500 block animate-bounce" />
                          <span className="text-[10px] text-zinc-500 uppercase font-bold font-mono tracking-wider">Visualização Interativa Real</span>
                        </div>
                      </div>

                      {/* Display sandboxed mockup inside of iframe */}
                      <div className="w-full h-[380px] bg-zinc-950">
                        <iframe
                          title="Generated Robot Dashboard Visual Sandbox"
                          srcDoc={`
                            <!DOCTYPE html>
                            <html>
                              <head>
                                <script src="https://cdn.tailwindcss.com"></script>
                                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
                                <style>
                                  body { background-color: #0d0d12; color: #f4f4f5; font-family: system-ui, sans-serif; display: flex; flex-direction: column; min-height: 100vh; padding: 1.5rem; justify-content: center; align-items: center; }
                                </style>
                              </head>
                              <body>
                                ${editableBotHtml || `
                                  <div class="text-center py-20 text-zinc-650 opacity-40">
                                    <h4 class="text-xs uppercase font-mono tracking-widest mb-1">LAYOUT INEXISTENTE</h4>
                                    <p class="text-[11px]">Gere ou escreva estrutura de tags de dashboard para inicializar.</p>
                                  </div>
                                `}
                              </body>
                            </html>
                          `}
                          className="w-full h-full border-0 block"
                          sandbox="allow-scripts"
                        />
                      </div>
                    </div>

                    {/* Multi-SaaS strategic commercialization guidelines */}
                    <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-3xl flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">💰</span>
                        <h4 className="text-xs font-bold text-orange-400 uppercase tracking-widest font-mono">
                          ESTRATÉGIA COMERCIAL & RECORRÊNCIA (COMO COBRAR)
                        </h4>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed font-sans whitespace-pre-line bg-zinc-950/60 p-4 rounded-xl border border-white/5">
                        {generatedBot.monetizationStrategy}
                      </p>
                    </div>

                    {/* Interactive Telemetry Mockup */}
                    <div className="bg-zinc-900/10 border border-zinc-905 border-zinc-900 p-5 rounded-3xl grid grid-cols-3 gap-3 font-mono text-center">
                      <div className="bg-zinc-950/55 p-3 rounded-xl border border-white/5">
                        <span className="text-[9px] text-zinc-500 uppercase block">Conexões</span>
                        <span className="text-xs font-bold text-emerald-400 mt-1 block">99.9%</span>
                      </div>
                      <div className="bg-zinc-950/55 p-3 rounded-xl border border-white/5">
                        <span className="text-[9px] text-zinc-500 uppercase block">Faturamento</span>
                        <span className="text-xs font-bold text-orange-400 mt-1 block">R$ 1.250/m</span>
                      </div>
                      <div className="bg-zinc-950/55 p-3 rounded-xl border border-white/5">
                        <span className="text-[9px] text-zinc-500 uppercase block">RAM Serviço</span>
                        <span className="text-xs font-bold text-blue-400 mt-1 block">42MB / 1GB</span>
                      </div>
                    </div>

                  </div>

                </motion.div>
              ) : (
                <div className="text-center py-16 text-zinc-550 text-zinc-500 bg-zinc-950/30 rounded-3xl border border-zinc-900 border-dashed italic text-xs max-w-sm mx-auto">
                   Digite sua proposta ou clique nos aceleradores acima para gerar o faturamento autômato em segundos!
                </div>
              )}
            </AnimatePresence>

          </div>
        )}

        {/* SUB VIEW: GITHUB INTEGRATION & MEDALS */}
        {activeTab === "github" && (
          <div className="flex flex-col gap-6 max-w-5xl mx-auto">
            
            {/* Upper Masterplan Panel */}
            <div className="bg-zinc-900/40 border border-zinc-800 p-6 md:p-8 rounded-3xl flex flex-col gap-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-40 w-40 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.05)_0%,transparent_75%)] pointer-events-none" />
              <span className="text-[10px] text-violet-400 bg-violet-950/30 border border-violet-500/15 px-2.5 py-0.5 rounded-full font-mono font-bold tracking-widest uppercase w-fit">
                PERSISTÊNCIA LOCAL & OPEN SOURCE
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                Seu Portfólio GitHub em Medalhas
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-3xl">
                Seus projetos públicos no GitHub são sincronizados em tempo real no nosso servidor e salvos diretamente no banco de dados local **SQLite3 (codex_arena.db)**. Quanto mais projetos criados, mais rara e bela será a sua medalha de conquistas!
              </p>
            </div>

            {/* Main Sync Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Form Connection Controls */}
              <div className="lg:col-span-12 xl:col-span-5 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                    <Github size={18} className="text-violet-400" />
                    Sincronizar Conta
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    Insira seu username público do GitHub. Nosso backend irá minerar e registrar localmente seu progresso open source.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1.5 font-semibold">User do GitHub</label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <span className="absolute left-3 top-2.5 text-zinc-600 font-mono text-xs">@</span>
                          <input
                            type="text"
                            value={inputUsername}
                            onChange={(e) => setInputUsername(e.target.value)}
                            placeholder="ex: joaolayon"
                            className="w-full bg-zinc-950/80 border border-zinc-800 text-xs text-zinc-200 py-2.5 pl-7 pr-3 rounded-xl focus:outline-none focus:border-violet-500/60 transition font-mono"
                          />
                        </div>
                        <button
                          onClick={handleGithubSync}
                          disabled={isSyncingGithub || !inputUsername.trim()}
                          className="bg-violet-600 hover:bg-violet-550 text-zinc-950 font-bold px-4 py-2.5 rounded-xl text-xs transition duration-155 flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer mb-0.5"
                        >
                          {isSyncingGithub ? (
                            <RefreshCw size={12} className="animate-spin" />
                          ) : (
                            <RefreshCw size={12} />
                          )}
                          Sincronizar
                        </button>
                      </div>
                      {githubSyncError && (
                        <p className="text-red-500 text-[10px] mt-2 font-mono">{githubSyncError}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* DB & Synced State metadata panel */}
                <div className="pt-4 border-t border-zinc-800/80">
                  {githubProfile ? (
                    <div className="bg-zinc-950/70 p-3.5 rounded-xl border border-violet-500/10 flex items-center gap-3.5">
                      <img
                        src={githubProfile.avatarUrl}
                        alt={githubProfile.name}
                        className="h-10 w-10 rounded-full border border-violet-500/20 object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[9px] text-violet-400 font-mono font-bold uppercase tracking-wider">CONTA CONECTADA</div>
                        <h4 className="text-xs font-bold text-white truncate">{githubProfile.name}</h4>
                        <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-zinc-400 font-mono">
                          <span>@{githubProfile.username}</span>
                          <span className="h-1 w-1 rounded-full bg-zinc-700" />
                          <span className="text-emerald-400 font-bold">{githubProfile.repoCount} projetos públicos</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-4 bg-zinc-950/20 rounded-xl border border-zinc-800 border-dashed text-zinc-500 text-xs italic">
                      Nenhuma conta conectada. Sincronize acima para forjar sua medalha real.
                    </div>
                  )}

                  <div className="mt-4 bg-zinc-950/40 border border-zinc-800/60 p-3 rounded-xl flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                    <span className="flex items-center gap-1.5 font-sans">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      SQLite3 Database status:
                    </span>
                    <span className="text-zinc-500 font-bold">ONLINE</span>
                  </div>
                </div>

              </div>

              {/* Dynamic Hero Medal Render */}
              <div className="lg:col-span-12 xl:col-span-7 bg-zinc-900/40 border border-zinc-800 px-6 py-8 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden backdrop-blur-sm min-h-[350px]">
                <div className="absolute inset-x-0 inset-y-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.02)_0%,transparent_60%)] pointer-events-none" />
                
                {renderHeroMedal(githubProfile ? githubProfile.repoCount : 0)}
              </div>

            </div>





            {/* Progression Scale Track card group */}
            <div className="bg-zinc-900/20 border border-zinc-900 p-5 md:p-6 rounded-2xl flex flex-col gap-4">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Award size={16} className="text-violet-400" />
                  Estrutura de Evolução de Medalhas
                </h4>
                <p className="text-xs text-zinc-400 mt-1">
                  Seus projetos de código aberto definem o design e raridade da sua medalha Codex.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                  { tier: 1, name: "Bronze Rústico", min: "0 - 4", req: 0, color: "text-amber-805 text-amber-700 border-amber-900/20", glow: "border border-amber-900/30", xpReward: "0+" },
                  { tier: 2, name: "Prata Cintilante", min: "5 - 9", req: 5, color: "text-zinc-400 border-zinc-800", glow: "border border-zinc-850", xpReward: "5+" },
                  { tier: 3, name: "Ouro Majestoso", min: "10 - 19", req: 10, color: "text-yellow-500 border-yellow-600/20", glow: "shadow-[0_0_10px_rgba(234,179,8,0.05)] border-yellow-500/20", xpReward: "10+" },
                  { tier: 4, name: "Safira Galáctica", min: "20 - 34", req: 20, color: "text-indigo-400 border-indigo-700/20", glow: "shadow-[0_0_15px_rgba(99,102,241,0.08)] border-indigo-500/25", xpReward: "20+" },
                  { tier: 5, name: "Titã de Obsidiana", min: "35+", req: 35, color: "text-rose-450 text-rose-400 border-rose-600/30", glow: "shadow-[0_0_20px_rgba(244,63,94,0.12)] border-rose-500/30", xpReward: "35+" }
                ].map((m, idx) => {
                  const currentRepos = githubProfile ? githubProfile.repoCount : 0;
                  const isCurrent = getMedalTier(currentRepos) === m.tier;
                  const isUnlocked = currentRepos >= m.req;

                  return (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border relative flex flex-col justify-between transition-all duration-300 ${
                        isCurrent
                          ? "bg-zinc-950/80 border-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.1)] scale-[1.02] ring-1 ring-violet-500/20"
                          : isUnlocked
                          ? "bg-zinc-900/20 border-zinc-800/80 opacity-70"
                          : "bg-zinc-950/20 border-zinc-950/50 opacity-40"
                      }`}
                    >
                      {/* Current Active Label indicator */}
                      {isCurrent && (
                        <span className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-[8px] bg-violet-600 text-zinc-950 font-bold px-1.5 py-0.2 rounded-full uppercase tracking-wider font-mono">
                          Ativo
                        </span>
                      )}

                      <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between text-[9px] text-zinc-500 font-mono font-bold tracking-wider uppercase">
                          <span>TIER {m.tier}</span>
                          <span className="bg-zinc-950 border border-zinc-900 px-1 py-0.1 rounded">{m.min} repos</span>
                        </div>
                        <h4 className={`text-xs font-bold mt-1.5 truncate ${m.color}`}>{m.name}</h4>
                      </div>

                      <div className="mt-3.5 pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[9px] font-mono font-semibold">
                        <span className="text-zinc-650">STATUS</span>
                        {isUnlocked ? (
                          <span className="text-emerald-400 flex items-center gap-0.5">Liberado <ShieldCheck size={9} /></span>
                        ) : (
                          <span className="text-zinc-650 text-zinc-650 font-sans">Bloqueado <Lock size={9} /></span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* SUB VIEW 2: PROGRESS METRICS AND EVOLUTION DASHBOARD */}
        {activeTab === "metrics" && (
          <div className="flex flex-col gap-6">
            
            {/* Upper Statistics HUD Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* Box 1 */}
              <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col items-start gap-1 justify-between shadow">
                <span className="text-[10px] text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded font-mono font-bold tracking-wider">PONTUAÇÃO GLOBAL</span>
                <span className="text-3xl font-bold text-emerald-400 font-mono tracking-tight">{userStats.xp} XP</span>
                <p className="text-[11px] text-zinc-400 mt-1">Acumulado ao resolver desafios práticos</p>
              </div>

              {/* Box 2 */}
              <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col items-start gap-1 justify-between shadow">
                <span className="text-[10px] text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded font-mono font-bold tracking-wider">RESOLVIDOS</span>
                <span className="text-3xl font-bold text-emerald-450 text-emerald-400 font-mono tracking-tight">{solvedCount} <span className="text-sm font-normal text-zinc-500">/ 8</span></span>
                <p className="text-[11px] text-zinc-400 mt-1">Desafios de múltiplas linguagens solucionados</p>
              </div>

              {/* Box 3 */}
              <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col items-start gap-1 justify-between shadow">
                <span className="text-[10px] text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded font-mono font-bold tracking-wider">NÍVEL DE ESTUDANTE</span>
                <span className="text-3xl font-bold text-violet-400 font-mono tracking-tight">{userStats.level}</span>
                <p className="text-[11px] text-zinc-400 mt-1">Próximo nível em {(userStats.level * 500) - userStats.xp} XP</p>
              </div>

              {/* Box 4 */}
              <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col items-start gap-1 justify-between shadow">
                <span className="text-[10px] text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded font-mono font-bold tracking-wider">HISTÓRICO ATIVIDADE</span>
                <span className="text-3xl font-bold text-rose-450 text-rose-400 font-mono tracking-tight">{userStats.history.length}</span>
                <p className="text-[11px] text-zinc-400 mt-1">Registros de estudos realizados</p>
              </div>

            </div>

            {/* Graphics container Recharts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Radar: Language alignment metrics */}
              <div className="lg:col-span-4 bg-zinc-900/40 border border-zinc-800 p-5 rounded-3xl flex flex-col min-h-[350px]">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono mb-4 text-center">Domínio por Linguagem (Radar)</h3>
                <div className="flex-grow flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={260}>
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                      <PolarGrid stroke="#27272a" />
                      <PolarAngleAxis dataKey="name" stroke="#71717a" fontSize={11} />
                      <PolarRadiusAxis angle={30} domain={[0, 'auto']} stroke="#3f3f46" fontSize={9} />
                      <Radar name="Experiência" dataKey="XP" stroke="#10b981" fill="#10b981" fillOpacity={0.25} />
                      <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px', fontSize: '12px' }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[11px] text-zinc-500 text-center italic mt-2">Aumente seus pontos resolvendo novos exercícios na linguagem desejada</p>
              </div>

              {/* Area Timeline metric */}
              <div className="lg:col-span-8 bg-zinc-900/40 border border-zinc-800 p-5 rounded-3xl flex flex-col min-h-[350px]">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono mb-4">Milestones de XP (Linha Temporal)</h3>
                
                {timelineData.length === 0 ? (
                  <div className="flex-grow flex items-center justify-center text-xs text-zinc-500 italic">
                    Nenhum registro no histórico de estudos para traçar gráfico.
                  </div>
                ) : (
                  <div className="flex-grow">
                    <ResponsiveContainer width="100%" height={260}>
                      <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="#71717a" fontSize={9} tickLine={false} />
                        <YAxis stroke="#71717a" fontSize={10} tickLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px', fontSize: '11px' }} />
                        <Area type="monotone" dataKey="XP" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorXp)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                )}
                <p className="text-[11px] text-zinc-500 text-left italic mt-2">Os marcos representam pontos de XP conquistados por sequência de submissão aceita pelo Mentor.</p>
              </div>

            </div>

            {/* Down Layout: Completed logs details table & Activity calendar indicators */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Solved logs list */}
              <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-800 p-5 rounded-3xl flex flex-col">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono mb-4">Registro Logístico Contínuo</h3>
                <div className="overflow-y-auto max-h-[300px] flex flex-col gap-2 pr-1">
                  {userStats.history.length === 0 ? (
                    <div className="text-center py-12 text-xs text-zinc-500 italic">Nenhum evento registrado ainda.</div>
                  ) : (
                    userStats.history.map((item, idx) => (
                      <div key={idx} className="bg-zinc-950/40 border border-zinc-800/80 p-3 rounded-xl flex items-center justify-between gap-3 text-xs">
                        <div className="flex flex-col items-start gap-1">
                          <span className="font-bold text-zinc-200 leading-tight">{item.challengeTitle}</span>
                          <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                            <span className="font-mono">{item.date}</span>
                            <span>•</span>
                            <span className="uppercase font-semibold">{item.language}</span>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/20 px-2 py-1 rounded border border-emerald-500/10">
                          +{item.xpEarned} XP
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Right Column: Achievements catalog display */}
              <div className="lg:col-span-5 bg-zinc-900/40 border border-zinc-800 p-5 rounded-3xl flex flex-col">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono mb-4">Conquistas & Distintivos</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {AVAILABLE_BADGES.map((badge) => {
                    const isUnlocked = userStats.badges.includes(badge.id);
                    
                    return (
                      <div 
                        key={badge.id}
                        className={`p-3.5 rounded-xl border transition ${
                          isUnlocked 
                            ? "bg-zinc-950/80 border-emerald-500/15" 
                            : "bg-zinc-950/10 border-zinc-800 opacity-60"
                        }`}
                      >
                        <div className="flex items-center gap-3.5 mb-2">
                          <div className={`h-10 w-10 rounded-xl flex items-center justify-center text-lg ${
                            isUnlocked 
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 shadow-md" 
                              : "bg-zinc-900 text-zinc-600"
                          }`}>
                            {badge.icon === "Award" && <Award size={18} />}
                            {badge.icon === "Globe" && <Globe size={18} />}
                            {badge.icon === "Bot" && <Bot size={18} />}
                            {badge.icon === "Flame" && <Flame size={18} />}
                            {badge.icon === "Zap" && <Zap size={18} />}
                            {badge.icon === "FileCode" && <FileCode size={18} />}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-zinc-200">{badge.title}</h4>
                            <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-zinc-500 leading-normal">{badge.criteria}</span>
                          </div>
                        </div>
                        <p className="text-[11px] text-zinc-400 leading-normal mt-1">{badge.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* SUB VIEW 3: COMPETITIVE LEADERBOARD LEAGUE */}
        {activeTab === "leaderboard" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Podium card awards */}
            <div className="lg:col-span-8 flex flex-col gap-5">
              
              <div className="bg-slate-900/30 border border-slate-900 p-6 rounded-3xl relative overflow-hidden shadow">
                
                {/* Decorative background vectors */}
                <div className="absolute top-0 right-0 h-32 w-32 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_75%)] pointer-events-none" />
                
                <h2 className="text-lg font-bold text-white mb-1.5 flex items-center gap-2">
                  <Trophy size={18} className="text-indigo-400" />
                  Liga de Programadores Codex
                </h2>
                <p className="text-xs text-slate-400 leading-normal mb-6">
                  Sua posição atual varia conforme você soluciona novos desafios de estudos práticos na arena. Veja os tempos de atividade reais de outros competidores!
                </p>

                {/* Rank rows chart */}
                <div className="flex flex-col gap-2.5">
                  {fullLeaderboardList.map((entry, idx) => {
                    const isMe = entry.isCurrentUser;
                    const place = idx + 1;
                    
                    return (
                      <div 
                        key={entry.id}
                        className={`p-3.5 rounded-xl border transition flex items-center justify-between gap-4 relative overflow-hidden ${
                          isMe 
                            ? "bg-emerald-500/10 border-emerald-500/40 shadow-inner ring-1 ring-emerald-500/25 z-10" 
                            : "bg-zinc-950/40 border-zinc-800/60 hover:bg-zinc-900/20"
                        }`}
                      >
                        {isMe && (
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500" />
                        )}

                        <div className="flex items-center gap-4">
                          
                          {/* Rank placement emblem */}
                          <div className={`h-8 w-8 rounded-full flex items-center justify-center font-mono font-bold text-sm ${
                            place === 1
                              ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                              : place === 2
                              ? "bg-zinc-400/15 text-zinc-300 border border-zinc-450 border-zinc-800"
                              : place === 3
                              ? "bg-amber-700/15 text-amber-600 border border-amber-700/25"
                              : "bg-zinc-900 text-zinc-500"
                          }`}>
                            {place}
                          </div>

                          {/* Avatar icon */}
                          <span className="text-2xl">{entry.avatar}</span>

                          {/* Profile credentials */}
                          <div>
                            <div className="font-bold text-sm text-zinc-200 flex items-center gap-2">
                              {entry.name}
                              {isMe && <span className="text-[9px] bg-emerald-500 text-zinc-950 font-semibold font-mono tracking-wider px-1.5 py-0.5 rounded-full uppercase">Estudante</span>}
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 mt-0.5">
                              <span>Nível {entry.level}</span>
                              <span>•</span>
                              <span>{entry.badgesCount} Conquistas</span>
                            </div>
                          </div>

                        </div>

                        {/* Total XP Score Badge */}
                        <div className="text-right">
                          <span className={`text-sm font-bold font-mono ${
                            isMe ? "text-emerald-400 font-extrabold" : "text-zinc-300"
                          }`}>
                            {entry.xp} XP
                          </span>
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>

            </div>

            {/* Right Column: Promotional motivation card & dynamic details */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              
              {/* Gamification tip container */}
              <div className="bg-gradient-to-br from-emerald-950/15 to-zinc-900 p-5 rounded-3xl border border-zinc-800">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-lg text-emerald-400 mb-4 animate-pulse">
                  ⚔️
                </div>
                <h3 className="text-sm font-bold text-zinc-200 mb-1.5">Mecânica de Competição Coletiva</h3>
                <p className="text-xs text-zinc-405 text-zinc-400 leading-relaxed mb-4">
                  Estudantes ativos na Liga estão submetendo soluções continuamente. Cada desafio prático vale uma quantidade proporcional ao peso e dificuldade:
                </p>
                
                <div className="flex flex-col gap-1.5 font-mono text-[10px] text-zinc-400">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-1">
                    <span>Desafio Fácil</span>
                    <span className="text-emerald-400 font-semibold">+100 a +120 XP</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-1">
                    <span>Desafio Médio</span>
                    <span className="text-orange-400 font-semibold">+180 a +250 XP</span>
                  </div>
                  <div className="flex items-center justify-between pb-1">
                    <span>Desafio Difícil</span>
                    <span className="text-rose-400 font-semibold">+300 a +350 XP</span>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab("challenges")}
                  className="w-full mt-5 bg-emerald-500 hover:bg-emerald-450 text-zinc-950 font-semibold py-2.5 px-4 rounded-xl text-xs transition duration-200 cursor-pointer text-center block shadow-md shadow-emerald-500/10"
                >
                  Voltar para os Exercícios
                </button>
              </div>

            </div>

          </div>
        )}

        {/* SUB VIEW 4: PORTFOLIO AND GITHUB INTEGRATION EXPORTER */}
        {activeTab === "portfolio" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Exporter controller settings & instructions */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              <div className="bg-zinc-900/40 border border-zinc-800 p-5 md:p-6 rounded-3xl flex flex-col">
                <div className="h-10 w-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-lg text-emerald-400 mb-4">
                  <FileCode size={18} />
                </div>
                <h3 className="text-sm font-bold text-zinc-200 mb-1.5">Portfólio & Exportação GitHub</h3>
                <p className="text-xs text-zinc-405 text-zinc-405 text-zinc-400 leading-relaxed mb-4">
                  Transforme os desafios de programação solucionados por você em um portfólio rico devidamente estruturado para publicar em seus repositórios reais no GitHub!
                </p>

                <div className="space-y-3.5 mb-6 text-xs text-zinc-400">
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>Consolida histórico e soluções de programação.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>Anexa as medalhas e achievements conquistados.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>Gera Markdown completo pronto para o README.md.</span>
                  </div>
                </div>

                {solvedCount === 0 ? (
                  <div className="p-4 bg-zinc-950 rounded-xl border border-rose-500/10 text-center text-xs text-zinc-500 leading-normal">
                    ⚠ Conclua pelo menos um desafio prático para desbloquear o gerador de arquivos de portfólio.
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => executeCopyShare("Markdown copiado com sucesso! Crie o arquivo README.md no seu portfólio.", portfolioMarkdown)}
                      className="w-full bg-emerald-500 hover:bg-emerald-450 text-zinc-950 font-bold py-3 px-4 rounded-xl text-xs transition flex items-center justify-center gap-2 shadow-md shadow-emerald-500/10 cursor-pointer"
                    >
                      <Github size={15} />
                      Copiar Código Markdown
                    </button>

                    <button
                      onClick={() => executeCopyShare("Link do Perfil Arena copiado! Compartilhe com amigos e recrutadores.", `https://codex-arena.studycards/portfolio/student-${userStats.level}`)}
                      className="w-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 font-semibold py-3 px-4 rounded-xl text-xs transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Share2 size={14} />
                      Copiar Link de Compartilhamento
                    </button>
                  </div>
                )}

              </div>

            </div>

            {/* Right Column: Markdown preview sheet */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              
              <div className="bg-zinc-900/20 border border-zinc-800 rounded-3xl overflow-hidden shadow">
                
                {/* File tab preview header */}
                <div className="bg-zinc-950 px-5 py-4 border-b border-zinc-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">Previsualização do README Portfolio</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">README_CODEX_ARENA.md</span>
                </div>

                {/* Preview block container */}
                <div className="p-6 md:p-8 max-h-[550px] overflow-y-auto leading-relaxed text-sm text-zinc-300">
                  {solvedCount === 0 ? (
                    <div className="text-center py-20 text-xs text-zinc-500 italic max-w-sm mx-auto">
                      🛡️ Suas soluções arquivadas aparecerão aqui estruturadas em Markdown assim que resolver os desafios interativos primários sob mentoria!
                    </div>
                  ) : (
                    <div className="markdown-body p-4 bg-zinc-950/60 border border-zinc-800/80 rounded-2xl whitespace-pre-line text-xs font-mono">
                      {portfolioMarkdown}
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* SUB VIEW 5: ACADEMY LESSONS AND SYSTEM CHANNELS */}
        {activeTab === "academy" && (() => {
          const lesson = ACADEMY_LESSONS.find(l => l.id === selectedLessonId) || ACADEMY_LESSONS[0];
          const slide = lesson.slides[selectedSlideIndex] || lesson.slides[0];
          const isCompleted = completedLessons.includes(lesson.id);
          const quizAnswer = quizAnswers[lesson.id] !== undefined ? quizAnswers[lesson.id] : null;
          const quizResult = quizResults[lesson.id] || "unsubmitted";

          const handleAnswerQuiz = (optionIdx: number) => {
            setQuizAnswers(prev => ({ ...prev, [lesson.id]: optionIdx }));
          };

          const handleSubmitQuiz = () => {
            const answerIdx = quizAnswers[lesson.id];
            if (answerIdx === undefined) return;

            if (answerIdx === lesson.quiz.correctAnswerIndex) {
              setQuizResults(prev => ({ ...prev, [lesson.id]: "correct" }));
              
              if (!completedLessons.includes(lesson.id)) {
                const refreshedCompleted = [...completedLessons, lesson.id];
                setCompletedLessons(refreshedCompleted);

                const nextXP = userStats.xp + lesson.xpBonus;
                const updatedLanguageXP = { ...userStats.languageXP };
                updatedLanguageXP.typescript = (updatedLanguageXP.typescript || 0) + Math.floor(lesson.xpBonus / 2);
                updatedLanguageXP.javascript = (updatedLanguageXP.javascript || 0) + Math.floor(lesson.xpBonus / 2);

                const newHist: HistoryEntry = {
                  id: `hist-lesson-${lesson.id}`,
                  date: new Date().toISOString().split("T")[0],
                  xpEarned: lesson.xpBonus,
                  challengeId: lesson.id,
                  challengeTitle: `Lição: ${lesson.title}`,
                  language: "academy"
                };

                setUserStats(prev => ({
                  ...prev,
                  xp: nextXP,
                  completedChallenges: [...prev.completedChallenges, lesson.id],
                  languageXP: updatedLanguageXP,
                  history: [newHist, ...prev.history]
                }));

                executeCopyShare(`Parabéns! Você completou a lição com maestria e ganhou +${lesson.xpBonus} XP!`, "");
              }
            } else {
              setQuizResults(prev => ({ ...prev, [lesson.id]: "incorrect" }));
            }
          };

          const filteredLessons = ACADEMY_LESSONS.filter(l => {
            if (lessonCategoryFilter === "all") return true;
            return l.category === lessonCategoryFilter;
          });

          return (
            <div className="flex flex-col gap-6 w-full animate-fade-in">
              {/* Header Banner */}
              <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-850 p-6 md:p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[80px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
                <div className="z-10 text-left">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold uppercase tracking-wider font-mono mb-2">
                    <GraduationCap size={12} /> LAYON ACADEMY SYSTEMS
                  </div>
                  <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">Especialização em Sistemas de Automação & SaaS</h2>
                  <p className="text-xs text-zinc-400 mt-1 max-w-xl">
                    Estude as trilhas financeiras e de engenharia de software elaboradas pelo Layon. Complete os slides interativos, teste seus conhecimentos e ganhe XP real.
                  </p>
                </div>
                <div className="z-10 flex items-center gap-3 bg-zinc-950/60 p-3 rounded-2xl border border-zinc-800 font-mono select-none">
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-500 uppercase block">Progresso Trilhas</span>
                    <strong className="text-xs text-amber-500">{completedLessons.length} de {ACADEMY_LESSONS.length} Aulas</strong>
                  </div>
                  <div className="h-8 w-[2px] bg-zinc-800" />
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-500 uppercase block">Recompensas</span>
                    <strong className="text-xs text-emerald-400">+{completedLessons.length * 100} XP Acumulados</strong>
                  </div>
                </div>
              </div>

              {/* Grid content columns */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Sidebar Content selector */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                  <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-4 flex flex-col text-left">
                    <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Filtrar Categoria</h3>
                    
                    {/* Category Buttons List */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {["all", "Sistemas Autônomos", "Mini SaaS & Renda", "Prompt Engineering", "Trilha Financeira"].map(cat => (
                        <button
                          key={cat}
                          onClick={() => setLessonCategoryFilter(cat)}
                          className={`px-2.5 py-1 text-[9px] font-semibold rounded-lg transition-all border ${
                            lessonCategoryFilter === cat
                              ? "bg-amber-500/10 text-amber-500 border-amber-500/30"
                              : "bg-zinc-950/40 text-zinc-400 border-transparent hover:text-zinc-200"
                          }`}
                        >
                          {cat === "all" ? "Todos os Módulos" : cat}
                        </button>
                      ))}
                    </div>

                    <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Trilhas de Estudo</h3>
                    <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                      {filteredLessons.map(les => {
                        const lesActive = les.id === selectedLessonId;
                        const lesCompleted = completedLessons.includes(les.id);
                        return (
                          <button
                            key={les.id}
                            onClick={() => {
                              setSelectedLessonId(les.id);
                              setSelectedSlideIndex(0);
                            }}
                            className={`w-full text-left p-3 rounded-xl border transition-all ${
                              lesActive
                                ? "bg-zinc-900 border-amber-500/30 shadow-indigo-500/10 shadow"
                                : "bg-zinc-950/60 hover:bg-zinc-900 border-zinc-850"
                            }`}
                          >
                            <div className="flex justify-between items-center gap-2 mb-1">
                              <span className="text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-950 border border-zinc-850 text-amber-500 font-mono">
                                {les.category}
                              </span>
                              {lesCompleted ? (
                                <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/20 rounded px-1.5 py-0.2 uppercase font-mono">
                                  ✓ Concluída
                                </span>
                              ) : (
                                <span className="text-[9px] text-zinc-500 font-semibold uppercase">
                                  {les.duration}
                                </span>
                              )}
                            </div>
                            <h4 className={`text-xs font-bold leading-relaxed transition-colors ${lesActive ? "text-white" : "text-zinc-300 hover:text-white"}`}>
                              {les.title}
                            </h4>
                            <div className="flex items-center justify-between gap-2 mt-2 pt-1 border-t border-zinc-900 text-[10px] text-zinc-500">
                              <span>Dificuldade: <strong className="text-zinc-400">{les.difficulty}</strong></span>
                              <span className="text-emerald-400 font-mono font-bold">+{les.xpBonus} XP</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Knowledge Level Indicators */}
                  <div className="bg-zinc-900/20 border border-zinc-800 p-4 rounded-2xl text-left">
                    <h3 className="text-xs font-bold text-zinc-300 mb-2 flex items-center gap-1.5">
                      <GraduationCap size={14} className="text-amber-500" />
                      Status do Aluno
                    </h3>
                    <div className="space-y-2 text-xs text-zinc-400 font-mono">
                      <div className="flex justify-between">
                        <span>XP em Ensino:</span>
                        <strong className="text-emerald-400">{completedLessons.length * 100} XP</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Aulas Concluídas:</span>
                        <strong className="text-zinc-300">
                          {completedLessons.length} / {ACADEMY_LESSONS.length}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Interactive Workspace Area */}
                <div className="lg:col-span-8 flex flex-col gap-6">

                  {/* I. Interactive Live Class Lecture Simulated Screen */}
                  <div className="bg-zinc-900 border border-zinc-800/85 rounded-2xl overflow-hidden shadow-xl">
                    <div className="bg-zinc-950 px-4 py-2.5 border-b border-zinc-850 flex justify-between items-center text-xs font-mono select-none">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-zinc-400 font-bold tracking-wider uppercase text-[10px]">🖥️ PLAYER_MOCKUP_LAYON_CLASS.EXE</span>
                      </div>
                      <div className="text-[10px] text-zinc-500">1080p FHD</div>
                    </div>

                    <div className="relative aspect-video bg-zinc-950 flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden">
                      {/* Grid overlay aesthetics */}
                      <div className="absolute inset-0 bg-[radial-gradient(#18181b_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
                      
                      {isLecturePlaying ? (
                        <div className="absolute inset-0 flex flex-col justify-between p-4 z-10">
                          {/* Top floating status */}
                          <div className="flex justify-between items-start">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono font-bold uppercase tracking-wider animate-pulse">
                              ● SIMULAÇÃO TRANSMISSÃO ATIVA
                            </span>
                            <span className="text-[10px] text-zinc-500 font-mono">Vel: {playerSpeed}</span>
                          </div>

                          {/* Center Graphic: Digital Sound Waveform active simulation */}
                          <div className="flex items-center justify-center gap-1 my-auto h-24">
                            {[12, 28, 48, 16, 32, 60, 40, 24, 72, 80, 36, 12, 44, 28, 54, 30, 16, 45, 66, 20, 10, 24, 40].map((h, idx) => (
                              <div
                                key={idx}
                                className="w-1.5 bg-gradient-to-t from-amber-500 to-amber-300 rounded-full transition-all duration-300"
                                style={{
                                  height: `${isLecturePlaying ? Math.min(95, h + Math.sin(Date.now() / 200 + idx) * 35) : 10}%`
                                }}
                              />
                            ))}
                          </div>

                          {/* Subtitle transcription ticker */}
                          <div className="p-3 bg-zinc-905 bg-zinc-900/90 border border-zinc-800 rounded-xl text-center backdrop-blur text-xs text-amber-300 leading-relaxed max-w-lg mx-auto font-sans shadow">
                            <span className="text-zinc-500 mr-1.5 font-mono">Layon:</span>
                            {selectedSlideIndex === 0
                              ? "Agora o mais importante: foca no Mini-SaaS de negócios físicos locais. Começa pelo mercadinho da esquina ou delivery e configura as respostas do WhatsApp com lógica simples de triagem automática!"
                              : selectedSlideIndex === 1
                              ? "Lembre-se sempre de limitar os cupons que você programa no banco. Proíba expressamente a inteligência artificial de conceder mais de 15% de desconto de forma avulsa para os clientes."
                              : "Se o seu robô CRM conseguir responder e interagir com o lead em até 30 segundos, seu rendimento recorrente vai disparar. Entregue valor instantâneo para o comerciante local!"}
                          </div>
                        </div>
                      ) : (
                        <div className="z-10 flex flex-col items-center">
                          <button
                            onClick={() => setIsLecturePlaying(true)}
                            className="h-16 w-16 bg-amber-500 hover:bg-amber-450 hover:scale-105 active:scale-95 transition-all text-zinc-950 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/10 cursor-pointer mb-4"
                          >
                            <Play size={26} className="fill-zinc-950 ml-1 text-zinc-950" />
                          </button>
                          <h4 className="text-sm font-bold text-zinc-200">Clique para Assistir Transmissão Simulada</h4>
                          <p className="text-xs text-zinc-400 mt-1 max-w-sm font-sans">
                            Ative a lousa tática explicativa e a transcrição simultânea de insights de negócios.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Timeline Controls */}
                    <div className="bg-zinc-950 px-5 py-3 border-t border-zinc-850 flex flex-col sm:flex-row items-center justify-between gap-4 select-none">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setIsLecturePlaying(!isLecturePlaying)}
                          className="bg-zinc-900 hover:bg-zinc-850 text-zinc-200 px-3 py-1.5 rounded-lg text-xs font-semibold border border-zinc-800 cursor-pointer flex gap-1.5 items-center"
                        >
                          {isLecturePlaying ? "Pausar" : "Iniciar Transmissão"}
                        </button>
                        
                        <div className="flex items-center gap-1">
                          {["1.0x", "1.5x", "2.0x"].map(sp => (
                            <button
                              key={sp}
                              onClick={() => setPlayerSpeed(sp)}
                              className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded ${
                                playerSpeed === sp ? "bg-amber-500/20 text-amber-500 border border-amber-500/30" : "text-zinc-500 hover:text-zinc-400"
                              }`}
                            >
                              {sp}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="w-full sm:w-60 h-2 bg-zinc-900 rounded-full overflow-hidden relative">
                        <div
                          className={`h-full bg-amber-500 rounded-full transition-all duration-300 ${isLecturePlaying ? "w-2/3" : "w-1/4"}`}
                        />
                      </div>

                      <span className="text-[10px] font-mono text-zinc-500">03:42 / 12:00</span>
                    </div>
                  </div>

                  {/* II. Theoretical Slides Section Container */}
                  <div className="bg-zinc-900/40 border border-zinc-800 p-5 md:p-6 rounded-2xl flex flex-col text-left">
                    <div className="flex justify-between items-center gap-4 mb-4 border-b border-zinc-800 pb-3">
                      <div>
                        <span className="text-[10px] font-mono text-amber-400 uppercase font-bold">Conteúdo do Bloco</span>
                        <h3 className="text-sm font-bold text-zinc-105 text-zinc-100">{slide.title}</h3>
                      </div>
                      <div className="text-xs font-mono text-zinc-505 text-zinc-500">
                        Slide <strong className="text-zinc-300">{selectedSlideIndex + 1}</strong> de <strong>{lesson.slides.length}</strong>
                      </div>
                    </div>

                    <div className="text-sm text-zinc-300 leading-relaxed mb-6 min-h-[140px]">
                      <div className="markdown-body">
                        <Markdown>{slide.markdown}</Markdown>
                      </div>
                    </div>

                    {/* Pagination of Slides */}
                    <div className="flex justify-between items-center gap-2 pt-3 border-t border-zinc-850">
                      <button
                        disabled={selectedSlideIndex === 0}
                        onClick={() => setSelectedSlideIndex(prev => prev - 1)}
                        className="px-4 py-2 text-xs bg-zinc-950 font-semibold text-zinc-400 hover:text-white border border-zinc-800 rounded-xl transition disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                      >
                        ← Anterior
                      </button>

                      <div className="flex gap-1.5">
                        {lesson.slides.map((_, sIdx) => (
                          <button
                            key={sIdx}
                            onClick={() => setSelectedSlideIndex(sIdx)}
                            className={`h-2.5 w-2.5 rounded-full transition-all ${
                              selectedSlideIndex === sIdx ? "bg-amber-500 w-6" : "bg-zinc-800 hover:bg-zinc-700"
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        disabled={selectedSlideIndex === lesson.slides.length - 1}
                        onClick={() => setSelectedSlideIndex(prev => prev + 1)}
                        className="px-4 py-2 text-xs bg-zinc-950 font-semibold text-zinc-400 hover:text-white border border-zinc-800 rounded-xl transition disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                      >
                        Avançar →
                      </button>
                    </div>
                  </div>

                  {/* Notes input area */}
                  <div className="bg-zinc-900/10 border border-zinc-805 border-zinc-800 p-4 rounded-2xl flex flex-col gap-2.5 text-left">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                        ✍️ Seus Apontamentos de Aula (Persistente no Navegador)
                      </h4>
                      <span className="text-[10px] font-mono text-emerald-400">Suas notas</span>
                    </div>
                    <textarea
                      value={studentNotes[lesson.id] || ""}
                      onChange={(e) => {
                        const notesVal = e.target.value;
                        setStudentNotes(prev => ({ ...prev, [lesson.id]: notesVal }));
                      }}
                      placeholder="Anote aqui as principais sacadas do Layon, rascunhos de fluxo, e ideias de bots para aplicar nos delivery locais..."
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/40 rounded-xl p-3 text-xs text-zinc-300 focus:outline-none min-h-[90px] font-sans leading-relaxed"
                    />
                  </div>

                  {/* III. Game Quiz - Final Knowledge Check Verification */}
                  <div className="bg-zinc-900/60 border border-zinc-800 p-6 md:p-8 rounded-3xl relative overflow-hidden text-left">
                    <div className="absolute top-0 right-0 p-4 font-mono select-none">
                      <span className="text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/20 text-[9px] px-2 py-0.5 rounded uppercase">
                        Questionário Teórico
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                      <span className="h-9 w-9 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-505 text-amber-500 flex items-center justify-center text-sm font-bold">
                        ?
                      </span>
                      <div>
                        <h3 className="text-zinc-200 font-bold text-sm">Desafio de Fixação de Conteúdo</h3>
                        <p className="text-xs text-zinc-400">Marque a alternativa correta para computar o bônus desta lição (+{lesson.xpBonus} XP)</p>
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-zinc-200 leading-relaxed mb-6 font-bold font-sans">
                      {lesson.quiz.question}
                    </p>

                    <div className="space-y-2.5 mb-6">
                      {lesson.quiz.options.map((option, optIdx) => {
                        const isSelected = quizAnswer === optIdx;
                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleAnswerQuiz(optIdx)}
                            className={`w-full text-left p-3.5 rounded-xl border text-xs leading-normal transition-all flex items-start gap-3 cursor-pointer ${
                              isSelected
                                ? "bg-amber-500/10 border-amber-505 border-amber-500 text-amber-300 shadow-sm"
                                : "bg-zinc-955 bg-zinc-950/80 hover:bg-zinc-900 border-zinc-850 text-zinc-300"
                            }`}
                          >
                            <span className={`h-4 w-4 rounded-full border flex items-center justify-center text-[10px] mt-0.5 transition-all ${
                              isSelected ? "border-amber-500 bg-amber-500 text-zinc-950 font-bold" : "border-zinc-800"
                            }`}>
                              {isSelected && "✓"}
                            </span>
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-850">
                      {quizResult === "correct" ? (
                        <div className="p-4 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs leading-normal font-sans w-full">
                          <strong className="block text-emerald-400 mb-1 font-sans">🎉 Parabéns, Lição Integrada com Sucesso!</strong>
                          <span>{lesson.quiz.explanation}</span>
                        </div>
                      ) : (
                        <>
                          <div className="text-zinc-500 text-xs font-mono">
                            {quizResult === "incorrect" && (
                              <span className="text-rose-450 text-rose-550 text-rose-500 font-bold block animate-shake mb-1">
                                ❌ Resposta incorreta! Releia a lousa e tente de novo.
                              </span>
                            )}
                            Selecione com precisão e clique em carregar resposta.
                          </div>

                          <button
                            disabled={quizAnswer === null}
                            onClick={handleSubmitQuiz}
                            className={`px-6 py-3 font-bold rounded-xl text-xs transition-all w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer ${
                              quizAnswer !== null
                                ? "bg-amber-500 hover:bg-amber-450 text-zinc-950 shadow-md shadow-amber-500/10"
                                : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                            }`}
                          >
                            <Check size={14} />
                            Enviar Resposta do Bloco
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                </div>

              </div>

            </div>
          );
        })()}

        {/* SUB VIEW 6: COMMUNITY KNOWLEDGE SHARING BOARD */}
        {activeTab === "community" && (() => {
          const handleLikePost = (postId: string) => {
            setAllCommunityPosts(prev => prev.map(p => {
              if (p.id === postId) {
                const hasLiked = !p.hasLiked;
                return {
                  ...p,
                  likes: hasLiked ? p.likes + 1 : p.likes - 1,
                  hasLiked
                };
              }
              return p;
            }));
          };

          const handleSavePost = (e: React.FormEvent) => {
            e.preventDefault();
            if (!postTitle.trim() || !postContent.trim()) return;

            const tagsArray = postTags
              .split(",")
              .map(t => t.trim().replaceAll("#", ""))
              .filter(t => t.length > 0);

            const newPost: CommunityPost = {
              id: `post-${Date.now()}`,
              author: currentUser ? currentUser.username : "estudante_codex",
              role: "Estudante Ouro",
              avatar: ["🚀", "👨‍💻", "💡", "🧠", "🔥"][Math.floor(Math.random() * 5)],
              title: postTitle,
              content: postContent,
              likes: 1,
              commentsCount: 0,
              tags: tagsArray.length > 0 ? tagsArray : ["Dicas"],
              date: "Agora mesmo",
              hasLiked: true
            };

            const updatedPosts = [newPost, ...allCommunityPosts];
            setAllCommunityPosts(updatedPosts);

            setPostTitle("");
            setPostContent("");
            setPostTags("");
            setIsCreatingPost(false);

            executeCopyShare("Sua dica de conhecimento foi publicada com sucesso!", "");
          };

          const filteredPosts = allCommunityPosts.filter(p => {
            const matchesSearch = p.title.toLowerCase().includes(forumSearch.toLowerCase()) || 
                                  p.content.toLowerCase().includes(forumSearch.toLowerCase()) ||
                                  p.author.toLowerCase().includes(forumSearch.toLowerCase());
            
            const matchesTag = forumActiveTag === "all" || p.tags.some(t => t.toLowerCase() === forumActiveTag.toLowerCase());

            return matchesSearch && matchesTag;
          });

          return (
            <div className="flex flex-col gap-6 w-full animate-fade-in text-left">
              {/* Top Banner with post trigger button */}
              <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-850 p-6 md:p-8 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider font-mono mb-2">
                    <Globe size={11} /> ARENA KNOWLEDGE HUB
                  </div>
                  <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">Compartilhamento de Conhecimento, Código & Dicas</h2>
                  <p className="text-xs text-zinc-400 mt-1 max-w-xl">
                    Compartilhe insights práticos, setups de Mini-SaaS de R$ 10k/mês, prompts infalíveis e aprenda em conjunto com outros construtores de IA do Layon Systems!
                  </p>
                </div>

                <button
                  onClick={() => setIsCreatingPost(prev => !prev)}
                  className="bg-emerald-500 hover:bg-emerald-450 hover:scale-[1.01] text-zinc-950 font-bold px-5 py-3 rounded-xl text-xs transition flex items-center gap-2 shadow-md shadow-emerald-500/10 cursor-pointer self-stretch md:self-auto justify-center"
                >
                  <Plus size={15} />
                  {isCreatingPost ? "Fechar Formulário" : "Compartilhar Nova Dica"}
                </button>
              </div>

              {/* Input Form container in real-time animation */}
              <AnimatePresence>
                {isCreatingPost && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <form onSubmit={handleSavePost} className="bg-zinc-900 border border-zinc-800 p-5 md:p-6 rounded-2xl flex flex-col gap-4">
                      <div className="space-y-1 pb-1">
                        <h3 className="text-sm font-bold text-white flex items-center gap-2">
                          📢 Publicar Nova Dica Prática de Automação
                        </h3>
                        <p className="text-[11px] text-zinc-400 font-sans">Suas postagens aparecem instantaneamente para os outros alunos da Codex Arena.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold tracking-wider text-zinc-400 mb-1">Título do Post</label>
                          <input
                            type="text"
                            required
                            placeholder="Ex: Como configurar webhook Express de WhatsApp em 5 min"
                            value={postTitle}
                            onChange={(e) => setPostTitle(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold tracking-wider text-zinc-400 mb-1">Tags (Separadas por vírgula)</label>
                          <input
                            type="text"
                            placeholder="Ex: #SaaS, #Dica, #Prompt"
                            value={postTags}
                            onChange={(e) => setPostTags(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold tracking-wider text-zinc-400 mb-1">Conteúdo principal em texto ou código</label>
                        <textarea
                          required
                          rows={6}
                          placeholder="Compartilhe o prompt que funcionou, o erro que você corrigiu ou as melhores práticas de captação que você usou com o cliente físico..."
                          value={postContent}
                          onChange={(e) => setPostContent(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500/50 rounded-xl p-3 text-xs text-zinc-300 focus:outline-none focus:border-emerald-500 transition font-sans leading-relaxed"
                        />
                      </div>

                      <div className="flex justify-end gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => setIsCreatingPost(false)}
                          className="px-4 py-2 text-xs bg-zinc-950 font-semibold text-zinc-400 hover:text-white border border-zinc-800 rounded-xl transition cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          className="bg-emerald-500 hover:bg-emerald-450 text-zinc-950 font-bold px-6 py-2 rounded-xl text-xs transition shadow"
                        >
                          Publicar Postagem
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Filter controls tool rail */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-zinc-900/30 border border-zinc-850 p-4 rounded-2xl select-none">
                {/* Search Input bar */}
                <div className="relative w-full md:w-72">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500 pointer-events-none">
                    <Search size={14} className="text-zinc-500" />
                  </span>
                  <input
                    type="text"
                    value={forumSearch}
                    onChange={(e) => setForumSearch(e.target.value)}
                    placeholder="Pesquisar por assunto ou autor..."
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500/40 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition"
                  />
                </div>

                {/* Tag list horizontal rail */}
                <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                  <span className="text-[10px] text-zinc-500 font-mono font-bold uppercase mr-1">Filtrar por Tag:</span>
                  {["all", "DicaDoLayon", "MiniSaaS", "PromptEngineering", "Telemetria", "Sucesso"].map(t => (
                    <button
                      key={t}
                      onClick={() => setForumActiveTag(t)}
                      className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg transition-all border ${
                        forumActiveTag === t
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/35"
                          : "bg-zinc-950/40 text-zinc-400 border-transparent hover:text-zinc-200"
                      }`}
                    >
                      {t === "all" ? "#Todos" : `#${t}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Feed mapping */}
              <div className="space-y-4">
                {filteredPosts.length === 0 ? (
                  <div className="text-center py-16 bg-zinc-900/10 border border-zinc-850 rounded-2xl text-xs text-zinc-500 italic">
                    📭 Nenhuma postagem corresponde ao seu filtro. Compartilhe um insight e inicie a conversa!
                  </div>
                ) : (
                  filteredPosts.map(post => {
                    const isLayon = post.role === "Fundador";
                    return (
                      <div
                        key={post.id}
                        className="bg-zinc-900/40 border border-zinc-800 p-5 md:p-6 rounded-2xl flex flex-col transition hover:border-zinc-700/80"
                      >
                        {/* Feed Card Header info */}
                        <div className="flex justify-between items-start gap-4 mb-4 select-none">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-lg shadow-sm">
                              {post.avatar}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-white">@{post.author}</span>
                                <span className={`text-[9px] uppercase font-mono font-bold px-1.5 py-0.2 rounded border ${
                                  isLayon
                                    ? "bg-emerald-950 text-emerald-400 border-emerald-500/20"
                                    : post.role === "Estudante Ouro"
                                    ? "bg-amber-950 text-amber-500 border-amber-500/25"
                                    : "bg-zinc-950 text-purple-400 border-zinc-800"
                                }`}>
                                  {post.role}
                                </span>
                              </div>
                              <span className="text-[10px] text-zinc-500 font-mono block mt-0.5">{post.date}</span>
                            </div>
                          </div>

                          <div className="flex gap-1.5">
                            {post.tags.map(tg => (
                              <button
                                key={tg}
                                onClick={() => setForumActiveTag(tg)}
                                className="px-2 py-0.5 rounded text-[9px] bg-zinc-950/60 hover:bg-zinc-950 text-zinc-400 font-mono font-bold"
                              >
                                #{tg}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Title & Body */}
                        <h3 className="text-sm md:text-base font-bold text-zinc-100 mb-2 leading-snug">
                          {post.title}
                        </h3>

                        <p className="text-xs md:text-sm text-zinc-300 leading-relaxed font-sans whitespace-pre-line mb-4">
                          {post.content}
                        </p>

                        {/* Social Interactive action triggers */}
                        <div className="flex items-center gap-4 pt-3.5 border-t border-zinc-850 select-none">
                          <button
                            onClick={() => handleLikePost(post.id)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                              post.hasLiked
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                                : "bg-zinc-950 hover:bg-zinc-900 border-zinc-800/80 text-zinc-400 hover:text-zinc-200"
                            }`}
                          >
                            <ThumbsUp size={13} />
                            <span>{post.likes}</span>
                          </button>

                          <button
                            onClick={() => executeCopyShare("Link do post de conhecimentos copiado com sucesso para área de transferência!", `https://codex-arena.studycards/community/${post.id}`)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-950 hover:bg-zinc-900 border border-zinc-800/80 text-zinc-400 hover:text-zinc-200 transition cursor-pointer"
                          >
                            <Share2 size={13} />
                            <span>Compartilhar</span>
                          </button>

                          <div className="text-[10px] text-zinc-500 ml-auto font-mono flex items-center gap-1">
                            <MessageSquare size={10} />
                            <span>{post.commentsCount} Comentários</span>
                          </div>
                        </div>

                      </div>
                    );
                  })
                )}
              </div>

            </div>
          );
        })()}

        {activeTab === "admin" && (
          <div className="space-y-6 animate-fade-in w-full text-zinc-300">
            {/* Header / Intro */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-950 p-6 rounded-2xl border border-zinc-900 shadow-xl">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-purple-500/10 text-purple-400 p-2 rounded-lg">
                    <Users size={20} />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-zinc-100 font-sans tracking-tight">
                    Painel de Administração Codex
                  </h2>
                </div>
                <p className="text-xs md:text-sm text-zinc-400 max-w-xl">
                  Bem-vindo de volta, <span className="text-purple-400 font-bold font-mono">DuJao</span>! Aqui você tem visibilidade total sobre todos os estudantes cadastrados em tempo real, acompanhando seu progresso, canais de contato e nível de gamificação.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={async () => {
                    setIsAdminLoading(true);
                    setAdminError(null);
                    try {
                      const res = await fetch("/api/admin/users");
                      if (res.ok) {
                        const data = await res.json();
                        setAdminUsers(data.users || []);
                      } else {
                        throw new Error("Erro de conexão com a API.");
                      }
                    } catch (e: any) {
                      setAdminError(e.message || "Erro.");
                    } finally {
                      setIsAdminLoading(false);
                    }
                  }}
                  disabled={isAdminLoading}
                  className="flex items-center gap-1.5 px-3 py-2 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 rounded-lg text-xs font-semibold border border-zinc-800 transition disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw size={13} className={isAdminLoading ? "animate-spin" : ""} />
                  <span>Sincronizar Lista</span>
                </button>

                <button
                  onClick={() => {
                    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(adminUsers, null, 2));
                    const downloadAnchor = document.createElement('a');
                    downloadAnchor.setAttribute("href", dataStr);
                    downloadAnchor.setAttribute("download", `estudantes_cadastrados_codex_${new Date().toISOString().split('T')[0]}.json`);
                    document.body.appendChild(downloadAnchor);
                    downloadAnchor.click();
                    downloadAnchor.remove();
                  }}
                  disabled={adminUsers.length === 0}
                  className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-zinc-950 font-bold rounded-lg text-xs transition disabled:opacity-50 cursor-pointer"
                >
                  <Share2 size={13} />
                  <span>Exportar Dados</span>
                </button>
              </div>
            </div>

            {/* Error state */}
            {adminError && (
              <div className="flex items-center gap-3 p-4 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-xl text-xs md:text-sm">
                <XCircle size={16} />
                <span>{adminError}</span>
              </div>
            )}

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900 flex flex-col justify-between">
                <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Total de Estudantes</span>
                <span className="text-3xl font-black text-zinc-100 mt-2 font-sans">
                  {adminUsers.length}
                </span>
                <span className="text-[10px] text-zinc-450 mt-1">Sincronizados em tempo real</span>
              </div>

              <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900 flex flex-col justify-between">
                <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider font-mono">XP Total Conquistado</span>
                <span className="text-3xl font-black text-amber-400 mt-2 font-sans">
                  {adminUsers.reduce((sum, u) => sum + (u.xp || 0), 0).toLocaleString()} XP
                </span>
                <span className="text-[10px] text-zinc-450 mt-1">Média de {adminUsers.length > 0 ? Math.round(adminUsers.reduce((sum, u) => sum + (u.xp || 0), 0) / adminUsers.length) : 0} por estudante</span>
              </div>

              <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900 flex flex-col justify-between">
                <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Desafios Resolvidos</span>
                <span className="text-3xl font-black text-emerald-400 mt-2 font-sans">
                  {adminUsers.reduce((sum, u) => sum + (u.completedCount || 0), 0)}
                </span>
                <span className="text-[10px] text-zinc-450 mt-1">Soluções verificadas por IA</span>
              </div>

              <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900 flex flex-col justify-between font-sans">
                <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider font-mono">Nível Médio</span>
                <span className="text-3xl font-black text-purple-400 mt-2">
                  Lvl {adminUsers.length > 0 ? (adminUsers.reduce((sum, u) => sum + (u.level || 0), 0) / adminUsers.length).toFixed(1) : "0.0"}
                </span>
                <span className="text-[10px] text-zinc-450 mt-1">Indicador de engajamento</span>
              </div>
            </div>

            {/* Filter and Table Card */}
            <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-900 shadow-xl space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-grow max-w-md relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                    <Search size={14} />
                  </span>
                  <input
                    type="text"
                    value={adminSearchQuery}
                    onChange={(e) => setAdminSearchQuery(e.target.value)}
                    placeholder="Filtrar por nome, e-mail, whats..."
                    className="w-full pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-805 border-zinc-800 rounded-lg text-xs md:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 transition"
                  />
                  {adminSearchQuery && (
                    <button
                      onClick={() => setAdminSearchQuery("")}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300 text-xs"
                    >
                      Limpar
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 overflow-x-auto text-xs whitespace-nowrap">
                  <span className="text-zinc-500 font-mono">Ordenar:</span>
                  {(["username", "xp", "level", "completedCount"] as const).map((field) => (
                    <button
                      key={field}
                      onClick={() => {
                        if (adminSortField === field) {
                          setAdminSortDirection(d => d === "asc" ? "desc" : "asc");
                        } else {
                          setAdminSortField(field);
                          setAdminSortDirection("desc");
                        }
                      }}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                        adminSortField === field
                          ? "bg-purple-500/10 border-purple-500/30 text-purple-400"
                          : "bg-zinc-900 border-zinc-800 text-zinc-450 hover:text-zinc-200"
                      }`}
                    >
                      {field === "username" ? "Estudante" : field === "xp" ? "Pontos XP" : field === "level" ? "Nível" : "Desafios"}
                      {adminSortField === field && (adminSortDirection === "asc" ? " ⬆" : " ⬇")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Data Table */}
              {isAdminLoading ? (
                <div className="py-20 flex flex-col items-center justify-center gap-3">
                  <RefreshCw size={30} className="text-purple-400 animate-spin" />
                  <p className="text-xs font-mono text-zinc-500">Reunindo dados dos canais da Codex Arena...</p>
                </div>
              ) : (() => {
                const filteredUsers = adminUsers
                  .filter(u => {
                    const q = adminSearchQuery.toLowerCase().trim();
                    if (!q) return true;
                    return (
                      (u.username && u.username.toLowerCase().includes(q)) ||
                      (u.email && u.email.toLowerCase().includes(q)) ||
                      (u.whatsapp && u.whatsapp.toLowerCase().includes(q)) ||
                      (u.github && u.github.toLowerCase().includes(q))
                    );
                  })
                  .sort((a, b) => {
                    let valA = a[adminSortField];
                    let valB = b[adminSortField];

                    if (typeof valA === 'string') {
                      valA = valA.toLowerCase();
                      valB = (valB || '').toLowerCase();
                    }

                    if (valA < valB) return adminSortDirection === "asc" ? -1 : 1;
                    if (valA > valB) return adminSortDirection === "asc" ? 1 : -1;
                    return 0;
                  });

                if (filteredUsers.length === 0) {
                  return (
                    <div className="py-12 text-center bg-zinc-900/40 rounded-xl border border-zinc-850 p-6">
                      <Users className="mx-auto text-zinc-750 mb-2" size={32} />
                      <p className="text-xs md:text-sm font-semibold text-zinc-400">Nenhum estudante atende aos critérios.</p>
                      <p className="text-[11px] text-zinc-550 font-mono mt-1">Verifique a grafia se pesquisou ou espere cadastros novos.</p>
                    </div>
                  );
                }

                return (
                  <div className="overflow-x-auto rounded-xl border border-zinc-900 bg-zinc-950/50">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-900 bg-zinc-950 text-[10px] md:text-xs font-mono text-zinc-500 uppercase tracking-wider select-none">
                          <th className="py-3 px-4 font-semibold">Estudante</th>
                          <th className="py-3 px-4 font-semibold">Contato & E-mail</th>
                          <th className="py-3 px-4 font-semibold">GitHub</th>
                          <th className="py-3 px-4 font-semibold text-center">Nível / XP</th>
                          <th className="py-3 px-4 font-semibold text-center">Desafios</th>
                          <th className="py-3 px-4 font-semibold text-center">Senha CAD</th>
                          <th className="py-3 px-4 font-semibold text-right">Canal Ativo</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900 text-xs text-zinc-300">
                        {filteredUsers.map((user, idx) => {
                          const cleanWhatsApp = user.whatsapp ? user.whatsapp.replace(/\D/g, "") : "";
                          const waUrl = cleanWhatsApp ? `https://wa.me/55${cleanWhatsApp.startsWith("55") ? cleanWhatsApp.substring(2) : cleanWhatsApp}` : null;

                          return (
                            <tr key={user.email} className="hover:bg-zinc-900/30 transition">
                              
                              {/* Student Info */}
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-3">
                                  <div className="h-8 w-8 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-extrabold text-xs">
                                    {(user.username || "U").substring(0, 2).toUpperCase()}
                                  </div>
                                  <div>
                                    <div className="font-semibold text-zinc-100 flex items-center gap-1.5">
                                      <span>{user.username}</span>
                                      {user.username.toLowerCase() === "dujao" && (
                                        <span className="bg-purple-500/20 text-purple-300 text-[8px] font-mono font-bold px-1 rounded uppercase">ADMIN</span>
                                      )}
                                    </div>
                                    <div className="text-[10px] text-zinc-500 font-mono mt-0.5">student_idx#{idx+1}</div>
                                  </div>
                                </div>
                              </td>

                              {/* Contact & Email */}
                              <td className="py-3.5 px-4 font-mono text-[11px]">
                                <div className="text-zinc-200">{user.email}</div>
                                <div className="text-zinc-400 mt-1 flex items-center gap-1.5 text-[10px]">
                                  <span>Whats: {user.whatsapp || "Sem whats"}</span>
                                </div>
                              </td>

                              {/* GitHub Link */}
                              <td className="py-3.5 px-4">
                                {user.github ? (
                                  <a
                                    href={`https://github.com/${user.github}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 text-violet-400 hover:text-violet-300 hover:underline font-mono text-xs"
                                  >
                                    <Github size={12} />
                                    <span>@{user.github}</span>
                                  </a>
                                ) : (
                                  <span className="text-zinc-650 font-mono text-[10px]">Não sincronizado</span>
                                )}
                              </td>

                              {/* Level & XP */}
                              <td className="py-3.5 px-4 text-center">
                                <div className="font-bold text-zinc-100 font-mono text-xs">Lvl {user.level || 1}</div>
                                <div className="text-[10px] text-amber-500 font-black mt-1 font-mono">{user.xp || 0} XP</div>
                              </td>

                              {/* Completed Challenges */}
                              <td className="py-3.5 px-4 text-center">
                                <span className="inline-block px-2 py-0.5 rounded-full font-mono text-xs font-bold bg-zinc-900 border border-zinc-800 text-zinc-400">
                                  {user.completedCount || 0}
                                </span>
                              </td>

                              {/* Raw password CAD */}
                              <td className="py-3.5 px-4 text-center">
                                <span className="bg-zinc-900/80 px-2 py-1 rounded text-rose-400 font-mono text-[10px] select-all tracking-wider border border-zinc-800">
                                  {user.password || "---"}
                                </span>
                              </td>

                              {/* WhatsApp Contact Action Button */}
                              <td className="py-3.5 px-4 text-right">
                                {waUrl ? (
                                  <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/20 text-[10px] transition cursor-pointer"
                                  >
                                    <Send size={10} />
                                    <span>Chamar WhatsApp</span>
                                  </a>
                                ) : (
                                  <span className="text-zinc-650 font-mono text-[10px]">Sem número linkado</span>
                                )}
                              </td>

                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-950 border-t border-zinc-905 border-zinc-900 py-6 text-center text-[11px] text-zinc-500 font-mono">
        <p>© 2026 Codex Arena. Plataforma de Estudos com Tutoria Inteligente gemini-2.5-flash.</p>
        <p className="mt-1 text-[10px] text-zinc-650">Apoio a múltiplos canais, gamificação integrada e rastreador de portfólios compartilháveis.</p>
      </footer>

    </div>
  );
}
