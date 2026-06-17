import React, { useState, useEffect } from "react";
import Markdown from "react-markdown";
import { 
  GraduationCap, 
  Terminal, 
  Play, 
  Check, 
  ChevronRight, 
  Award, 
  Trophy, 
  Lock, 
  RefreshCw 
} from "lucide-react";
import { ACADEMY_LESSONS, PYTHON_COURSE_LESSONS } from "../academyData";
import { HistoryEntry } from "../types";

interface AcademyWorkspaceProps {
  userStats: any;
  setUserStats: React.Dispatch<React.SetStateAction<any>>;
  currentUser: any;
  executeCopyShare: (msg: string, copyVal: string) => void;
  completedLessons: string[];
  setCompletedLessons: React.Dispatch<React.SetStateAction<string[]>>;
  quizAnswers: Record<string, number>;
  setQuizAnswers: React.Dispatch<React.SetStateAction<Record<string, number>>>;
  quizResults: Record<string, string>;
  setQuizResults: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  studentNotes: Record<string, string>;
  setStudentNotes: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  
  // existing SaaS selectors
  selectedLessonId: string;
  setSelectedLessonId: (val: string) => void;
  selectedSlideIndex: number;
  setSelectedSlideIndex: React.Dispatch<React.SetStateAction<number>>;
  lessonCategoryFilter: string;
  setLessonCategoryFilter: (val: string) => void;
  isLecturePlaying: boolean;
  setIsLecturePlaying: (val: boolean) => void;
  playerSpeed: string;
  setPlayerSpeed: (val: string) => void;

  // certificate controls
  setShowPyCertificateModal: (val: boolean) => void;
  setCertificateName: (val: string) => void;
}

export const AcademyWorkspace: React.FC<AcademyWorkspaceProps> = ({
  userStats,
  setUserStats,
  currentUser,
  executeCopyShare,
  completedLessons,
  setCompletedLessons,
  quizAnswers,
  setQuizAnswers,
  quizResults,
  setQuizResults,
  studentNotes,
  setStudentNotes,
  selectedLessonId,
  setSelectedLessonId,
  selectedSlideIndex,
  setSelectedSlideIndex,
  lessonCategoryFilter,
  setLessonCategoryFilter,
  isLecturePlaying,
  setIsLecturePlaying,
  playerSpeed,
  setPlayerSpeed,
  setShowPyCertificateModal,
  setCertificateName
}) => {
  // Python States
  const [academySubTab, setAcademySubTab] = useState<"saas" | "python">("saas");
  const [selectedPyLessonId, setSelectedPyLessonId] = useState<string>("py-01");
  const [selectedPySlideIndex, setSelectedPySlideIndex] = useState<number>(0);
  const [activePyWorkArea, setActivePyWorkArea] = useState<"theory" | "quiz" | "sandbox">("theory");
  const [selectedPyStageFilter, setSelectedPyStageFilter] = useState<string>("all");

  const [completedPyLessons, setCompletedPyLessons] = useState<string[]>(() => {
    const saved = localStorage.getItem("codex_completed_py_lessons");
    return saved ? JSON.parse(saved) : [];
  });
  const [completedPyExercises, setCompletedPyExercises] = useState<string[]>(() => {
    const saved = localStorage.getItem("codex_completed_py_exercises");
    return saved ? JSON.parse(saved) : [];
  });
  const [pyQuizAnswers, setPyQuizAnswers] = useState<Record<string, number>>({});
  const [pyQuizResults, setPyQuizResults] = useState<Record<string, string>>({});
  const [pyCodeDrafts, setPyCodeDrafts] = useState<Record<string, string>>({});
  const [isPyRunning, setIsPyRunning] = useState<boolean>(false);
  const [pyValidationResult, setPyValidationResult] = useState<any>(null);

  // Sync Python progress to LocalStorage
  useEffect(() => {
    localStorage.setItem("codex_completed_py_lessons", JSON.stringify(completedPyLessons));
  }, [completedPyLessons]);

  useEffect(() => {
    localStorage.setItem("codex_completed_py_exercises", JSON.stringify(completedPyExercises));
  }, [completedPyExercises]);

  // --- SaaS Methods ---
  const saasLesson = ACADEMY_LESSONS.find(l => l.id === selectedLessonId) || ACADEMY_LESSONS[0];
  const saasSlide = saasLesson.slides[selectedSlideIndex] || saasLesson.slides[0];
  const saasCompleted = completedLessons.includes(saasLesson.id);
  const saasQuizAnswer = quizAnswers[saasLesson.id] !== undefined ? quizAnswers[saasLesson.id] : null;
  const saasQuizResult = quizResults[saasLesson.id] || "unsubmitted";

  const handleSaaSAnswerQuiz = (optionIdx: number) => {
    setQuizAnswers(prev => ({ ...prev, [saasLesson.id]: optionIdx }));
  };

  const handleSaaSSubmitQuiz = () => {
    const answerIdx = quizAnswers[saasLesson.id];
    if (answerIdx === undefined) return;

    if (answerIdx === saasLesson.quiz.correctAnswerIndex) {
      setQuizResults(prev => ({ ...prev, [saasLesson.id]: "correct" }));
      
      if (!completedLessons.includes(saasLesson.id)) {
        const refreshedCompleted = [...completedLessons, saasLesson.id];
        setCompletedLessons(refreshedCompleted);

        const nextXP = userStats.xp + saasLesson.xpBonus;
        const updatedLanguageXP = { ...userStats.languageXP };
        updatedLanguageXP.typescript = (updatedLanguageXP.typescript || 0) + Math.floor(saasLesson.xpBonus / 2);
        updatedLanguageXP.javascript = (updatedLanguageXP.javascript || 0) + Math.floor(saasLesson.xpBonus / 2);

        const newHist: HistoryEntry = {
          id: `hist-lesson-${saasLesson.id}`,
          date: new Date().toISOString().split("T")[0],
          xpEarned: saasLesson.xpBonus,
          challengeId: saasLesson.id,
          challengeTitle: `Lição: ${saasLesson.title}`,
          language: "academy"
        };

        const updated = {
          ...userStats,
          xp: nextXP,
          completedChallenges: [...userStats.completedChallenges, saasLesson.id],
          languageXP: updatedLanguageXP,
          history: [newHist, ...userStats.history]
        };
        setUserStats(updated);
        localStorage.setItem("codex_user_stats", JSON.stringify(updated));

        executeCopyShare(`Parabéns! Você completou a lição com maestria e ganhou +${saasLesson.xpBonus} XP!`, "");
      }
    } else {
      setQuizResults(prev => ({ ...prev, [saasLesson.id]: "incorrect" }));
    }
  };

  const filteredSaaSLessons = ACADEMY_LESSONS.filter(l => {
    if (lessonCategoryFilter === "all") return true;
    return l.category === lessonCategoryFilter;
  });

  // --- Python Course Methods ---
  const currentPyLesson = PYTHON_COURSE_LESSONS.find(l => l.id === selectedPyLessonId) || PYTHON_COURSE_LESSONS[0];
  const currentPySlide = currentPyLesson.slides[selectedPySlideIndex] || currentPyLesson.slides[0];
  const isPyLessonCompleted = completedPyLessons.includes(currentPyLesson.id);
  const isPyExerciseCompleted = completedPyExercises.includes(currentPyLesson.id);
  const pyQuizAnswer = pyQuizAnswers[currentPyLesson.id] !== undefined ? pyQuizAnswers[currentPyLesson.id] : null;
  const pyQuizResult = pyQuizResults[currentPyLesson.id] || "unsubmitted";

  const handlePyAnswerQuiz = (optionIdx: number) => {
    setPyQuizAnswers(prev => ({ ...prev, [currentPyLesson.id]: optionIdx }));
  };

  const handlePySubmitQuiz = () => {
    const answerIdx = pyQuizAnswers[currentPyLesson.id];
    if (answerIdx === undefined) return;

    if (answerIdx === currentPyLesson.quiz.correctAnswerIndex) {
      setPyQuizResults(prev => ({ ...prev, [currentPyLesson.id]: "correct" }));
      
      if (!completedPyLessons.includes(currentPyLesson.id)) {
        const refreshedCompleted = [...completedPyLessons, currentPyLesson.id];
        setCompletedPyLessons(refreshedCompleted);

        const nextXP = userStats.xp + currentPyLesson.xpBonus;
        const updatedLanguageXP = {
          ...userStats.languageXP,
          python: (userStats.languageXP?.python || 0) + Math.floor(currentPyLesson.xpBonus / 2)
        };

        const newHist: HistoryEntry = {
          id: `hist-py-lesson-${currentPyLesson.id}`,
          date: new Date().toISOString().split("T")[0],
          xpEarned: currentPyLesson.xpBonus,
          challengeId: currentPyLesson.id,
          challengeTitle: `Etapa Python: ${currentPyLesson.title}`,
          language: "python"
        };

        const updated = {
          ...userStats,
          xp: nextXP,
          completedChallenges: [...userStats.completedChallenges, `python-lesson-${currentPyLesson.id}`],
          languageXP: updatedLanguageXP,
          history: [newHist, ...userStats.history]
        };
        setUserStats(updated);
        localStorage.setItem("codex_user_stats", JSON.stringify(updated));

        executeCopyShare(`Parabéns! Você concluiu a parte teórica da etapa e ganhou +${currentPyLesson.xpBonus} XP! Complete o exercício prático para homologar totalmente esta etapa!`, "");
      }
    } else {
      setPyQuizResults(prev => ({ ...prev, [currentPyLesson.id]: "incorrect" }));
    }
  };

  const currentCode = pyCodeDrafts[currentPyLesson.id] || currentPyLesson.exercise.initialCode;

  const handlePyCodeChange = (newCode: string) => {
    setPyCodeDrafts(prev => ({ ...prev, [currentPyLesson.id]: newCode }));
  };

  const handleValidatePyCourseExercise = async () => {
    setIsPyRunning(true);
    setPyValidationResult(null);
    try {
      const resp = await fetch("/api/validar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: currentCode,
          challenge_id: currentPyLesson.exercise.challengeId,
          email: currentUser?.email || "guest@codex.arena"
        })
      });
      const data = await resp.json();
      setPyValidationResult(data);

      if (data.success) {
        if (!completedPyExercises.includes(currentPyLesson.id)) {
          const updatedExercises = [...completedPyExercises, currentPyLesson.id];
          setCompletedPyExercises(updatedExercises);
          
          const reward = currentPyLesson.exercise.xpReward;
          setUserStats((prev: any) => {
            const nextXP = prev.xp + reward;
            const updatedLanguageXP = {
              ...prev.languageXP,
              python: (prev.languageXP?.python || 0) + reward
            };
            
            const newHist: HistoryEntry = {
              id: `hist-py-exercise-${currentPyLesson.id}`,
              date: new Date().toISOString().split("T")[0],
              xpEarned: reward,
              challengeId: currentPyLesson.id,
              challengeTitle: `Exercício Python: ${currentPyLesson.exercise.title}`,
              language: "python"
            };

            const updatedStats = {
              ...prev,
              xp: nextXP,
              completedChallenges: [...prev.completedChallenges, `python-exercise-${currentPyLesson.id}`],
              languageXP: updatedLanguageXP,
              history: [newHist, ...prev.history]
            };
            localStorage.setItem("codex_user_stats", JSON.stringify(updatedStats));
            return updatedStats;
          });
          executeCopyShare(`Excelente! Seu algoritmo passou em todos os testes unitários da etapa! +${reward} XP conquistados!`, "");
        }
      }
    } catch (err: any) {
      setPyValidationResult({
        success: false,
        message: `Erro na validação do robô: ${err.message}`
      });
    } finally {
      setIsPyRunning(false);
    }
  };

  const filteredPyLessons = PYTHON_COURSE_LESSONS.filter(l => {
    if (selectedPyStageFilter === "all") return true;
    return l.stage === selectedPyStageFilter;
  });

  // Python course completion indicators
  const finishedAllPyTheory = PYTHON_COURSE_LESSONS.every(l => completedPyLessons.includes(l.id));
  const finishedAllPyExercises = PYTHON_COURSE_LESSONS.every(l => completedPyExercises.includes(l.id));
  const finishedAllPy = finishedAllPyTheory && finishedAllPyExercises;

  const statsPyXp = (completedPyLessons.length * 100) + (completedPyExercises.length * 150);
  const pyProgressPercent = Math.round(((completedPyLessons.length + completedPyExercises.length) / (PYTHON_COURSE_LESSONS.length * 2)) * 100);

  let pyRank = "Iniciante Serpente";
  let pyColorLabel = "text-zinc-400";
  if (pyProgressPercent >= 100) {
    pyRank = "Mestre Supremo de Python";
    pyColorLabel = "text-emerald-400 font-extrabold animate-pulse";
  } else if (pyProgressPercent >= 70) {
    pyRank = "Desenvolvedor Python Avançado";
    pyColorLabel = "text-emerald-400 font-black";
  } else if (pyProgressPercent >= 40) {
    pyRank = "Lógico Intermediário";
    pyColorLabel = "text-amber-400 font-bold";
  } else if (pyProgressPercent > 0) {
    pyRank = "Aspirante Básico de Algoritmos";
    pyColorLabel = "text-amber-500 font-semibold";
  }

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in text-left">
      {/* Header Banner */}
      <div className={`border p-6 md:p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-500 ${
        academySubTab === "python"
          ? "bg-gradient-to-r from-emerald-950/40 via-zinc-900 to-zinc-950 border-emerald-500/20"
          : "bg-gradient-to-r from-zinc-900 to-zinc-950 border-zinc-850"
      }`}>
        <div className={`absolute top-0 right-0 w-[300px] h-[300px] rounded-full blur-[80px] pointer-events-none translate-x-1/3 -translate-y-1/3 transition-all duration-500 ${
          academySubTab === "python" ? "bg-emerald-500/10" : "bg-amber-500/5"
        }`} />
        <div className="z-10 text-left">
          <div className={`inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider font-mono mb-2 transition-colors duration-500 ${
            academySubTab === "python"
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
              : "bg-amber-500/10 border-amber-500/20 text-amber-500"
          }`}>
            {academySubTab === "python" ? (
              <>
                <Terminal size={12} /> ESPECIALIZAÇÃO PYTHON PRO
              </>
            ) : (
              <>
                <GraduationCap size={12} /> LAYON ACADEMY SYSTEMS
              </>
            )}
          </div>
          <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">
            {academySubTab === "python"
              ? "Curso de Python: Do Básico ao Avançado"
              : "Especialização em Sistemas de Automação & SaaS"}
          </h2>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl leading-relaxed">
            {academySubTab === "python"
              ? "Domine sintaxe nativa, loops lógicos, orientação a objetos e engenharia de APIs em Python com simuladores dinâmicos, pontuação em termos industriais e qualificação com certificação profissional."
              : "Estude as trilhas financeiras e de engenharia de software elaboradas pelo Layon. Complete os slides interativos, teste seus conhecimentos e ganhe XP real."}
          </p>
        </div>

        <div className="z-10 flex items-center gap-3 bg-zinc-950/60 p-3 rounded-2xl border border-zinc-800 font-mono select-none">
          {academySubTab === "python" ? (
            <>
              <div className="text-right">
                <span className="text-[10px] text-zinc-500 uppercase block">Qualificação</span>
                <strong className={`text-xs block ${pyColorLabel}`}>{pyRank}</strong>
              </div>
              <div className="h-8 w-[2px] bg-zinc-800" />
              <div className="text-right">
                <span className="text-[10px] text-zinc-500 uppercase block">Progresso Python</span>
                <strong className="text-xs text-emerald-400">{pyProgressPercent}% Concluído</strong>
              </div>
            </>
          ) : (
            <>
              <div className="text-right">
                <span className="text-[10px] text-zinc-500 uppercase block">Progresso Trilhas</span>
                <strong className="text-xs text-amber-500">{completedLessons.length} de {ACADEMY_LESSONS.length} Aulas</strong>
              </div>
              <div className="h-8 w-[2px] bg-zinc-800" />
              <div className="text-right">
                <span className="text-[10px] text-zinc-500 uppercase block">Recompensas</span>
                <strong className="text-xs text-emerald-400">+{completedLessons.length * 100} XP Acumulados</strong>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Course Navigation Sub Selector Toggle */}
      <div className="flex bg-zinc-950/60 p-1.5 rounded-2xl border border-zinc-850 self-start">
        <button
          onClick={() => setAcademySubTab("saas")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            academySubTab === "saas"
              ? "bg-amber-500 text-zinc-950 font-black shadow-lg shadow-amber-500/10"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          <GraduationCap size={14} /> Trilhas de Automação & SaaS
        </button>
        <button
          onClick={() => setAcademySubTab("python")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            academySubTab === "python"
              ? "bg-emerald-500 text-zinc-950 font-black shadow-lg shadow-emerald-500/10"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          <Terminal size={14} /> Curso de Python Pro (Do Zero ao Avançado)
        </button>
      </div>

      {/* --- MAIN TAB 1: SAAS MODULES --- */}
      {academySubTab === "saas" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
          {/* Left Sidebar Content selector */}
          <div className="lg:col-span-4 flex flex-col gap-4 text-left">
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-4 flex flex-col text-left">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Filtrar Categoria</h3>
              
              {/* Category Buttons List */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {["all", "Sistemas Autônomos", "Mini SaaS & Renda", "Prompt Engineering", "Trilha Financeira"].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setLessonCategoryFilter(cat)}
                    className={`px-2.5 py-1 text-[9px] font-semibold rounded-lg transition-all border cursor-pointer ${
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
                {filteredSaaSLessons.map(les => {
                  const lesActive = les.id === selectedLessonId;
                  const lesCompleted = completedLessons.includes(les.id);
                  return (
                    <button
                      key={les.id}
                      onClick={() => {
                        setSelectedLessonId(les.id);
                        setSelectedSlideIndex(0);
                      }}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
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
          <div className="lg:col-span-8 flex flex-col gap-6 text-left">
            {/* Interactive Live Class Lecture Simulated Screen */}
            <div className="bg-zinc-900 border border-zinc-800/85 rounded-2xl overflow-hidden shadow-xl">
              <div className="bg-zinc-950 px-4 py-2.5 border-b border-zinc-850 flex justify-between items-center text-xs font-mono select-none">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-zinc-400 font-bold tracking-wider uppercase text-[10px]">🖥️ PLAYER_MOCKUP_LAYON_CLASS.EXE</span>
                </div>
                <div className="text-[10px] text-zinc-500">1080p FHD</div>
              </div>

              <div className="relative aspect-video bg-zinc-950 flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#18181b_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
                
                {isLecturePlaying ? (
                  <div className="absolute inset-0 flex flex-col justify-between p-4 z-10">
                    <div className="flex justify-between items-start">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono font-bold uppercase tracking-wider animate-pulse">
                        ● SIMULAÇÃO TRANSMISSÃO ATIVA
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono">Vel: {playerSpeed}</span>
                    </div>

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

                    <div className="p-3 bg-zinc-900/90 border border-zinc-805 rounded-xl text-center backdrop-blur text-xs text-amber-300 leading-relaxed max-w-lg mx-auto font-sans shadow">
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
                    <p className="text-xs text-zinc-400 mt-1 max-w-sm font-sans font-medium">
                      Ative a lousa tática explicativa e a transcrição simultânea de insights de negócios.
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-zinc-955 px-5 py-3 border-t border-zinc-850 flex flex-col sm:flex-row items-center justify-between gap-4 select-none">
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
                        className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded cursor-pointer ${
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

            {/* Theoretical Slides Section Container */}
            <div className="bg-zinc-900/40 border border-zinc-800 p-5 md:p-6 rounded-2xl flex flex-col text-left">
              <div className="flex justify-between items-center gap-4 mb-4 border-b border-zinc-800 pb-3">
                <div>
                  <span className="text-[10px] font-mono text-amber-400 uppercase font-bold">Conteúdo do Bloco</span>
                  <h3 className="text-sm font-bold text-zinc-100">{saasSlide.title}</h3>
                </div>
                <div className="text-xs font-mono text-zinc-500">
                  Slide <strong className="text-zinc-300">{selectedSlideIndex + 1}</strong> de <strong>{saasLesson.slides.length}</strong>
                </div>
              </div>

              <div className="text-sm text-zinc-300 leading-relaxed mb-6 min-h-[140px] overflow-y-auto max-h-[300px]">
                <div className="markdown-body">
                  <Markdown>{saasSlide.markdown}</Markdown>
                </div>
              </div>

              <div className="flex justify-between items-center gap-2 pt-3 border-t border-zinc-850">
                <button
                  disabled={selectedSlideIndex === 0}
                  onClick={() => setSelectedSlideIndex(prev => prev - 1)}
                  className="px-4 py-2 text-xs bg-zinc-950 font-semibold text-zinc-400 hover:text-white border border-zinc-800 rounded-xl transition disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  ← Anterior
                </button>

                <div className="flex gap-1.5">
                  {saasLesson.slides.map((_, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => setSelectedSlideIndex(sIdx)}
                      className={`h-2.5 w-2.5 rounded-full transition-all cursor-pointer ${
                        selectedSlideIndex === sIdx ? "bg-amber-500 w-6" : "bg-zinc-800 hover:bg-zinc-700"
                      }`}
                    />
                  ))}
                </div>

                <button
                  disabled={selectedSlideIndex === saasLesson.slides.length - 1}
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
                value={studentNotes[saasLesson.id] || ""}
                onChange={(e) => {
                  const notesVal = e.target.value;
                  setStudentNotes(prev => ({ ...prev, [saasLesson.id]: notesVal }));
                }}
                placeholder="Anote aqui as principais sacadas do Layon, rascunhos de fluxo, e ideias de bots para aplicar nos delivery locais..."
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/40 rounded-xl p-3 text-xs text-zinc-300 focus:outline-none min-h-[90px] font-sans leading-relaxed"
              />
            </div>

            {/* Game Quiz */}
            <div className="bg-zinc-900/60 border border-zinc-800 p-6 md:p-8 rounded-3xl relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 p-4 font-mono select-none">
                <span className="text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/20 text-[9px] px-2 py-0.5 rounded uppercase">
                  Questionário Teórico
                </span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span className="h-9 w-9 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center text-sm font-bold">
                  ?
                </span>
                <div>
                  <h3 className="text-zinc-200 font-bold text-sm">Desafio de Fixação de Conteúdo</h3>
                  <p className="text-xs text-zinc-400">Marque a alternativa correta para computar o bônus desta lição (+{saasLesson.xpBonus} XP)</p>
                </div>
              </div>

              <p className="text-xs md:text-sm text-zinc-200 leading-relaxed mb-6 font-bold font-sans">
                {saasLesson.quiz.question}
              </p>

              <div className="space-y-2.5 mb-6 font-sans">
                {saasLesson.quiz.options.map((option, optIdx) => {
                  const isSelected = saasQuizAnswer === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSaaSAnswerQuiz(optIdx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs leading-normal transition-all flex items-start gap-3 cursor-pointer ${
                        isSelected
                          ? "bg-amber-500/10 border-amber-500 text-amber-300 shadow-sm"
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

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-850 text-left">
                {saasQuizResult === "correct" ? (
                  <div className="p-4 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs leading-normal font-sans w-full">
                    <strong className="block text-emerald-400 mb-1 font-sans">🎉 Parabéns, Lição Integrada com Sucesso!</strong>
                    <span>{saasLesson.quiz.explanation}</span>
                  </div>
                ) : (
                  <>
                    <div className="text-zinc-500 text-xs font-mono text-left">
                      {saasQuizResult === "incorrect" && (
                        <span className="text-rose-500 font-bold block animate-shake mb-1">
                          ❌ Resposta incorreta! Releia a lousa e tente de novo.
                        </span>
                      )}
                      Selecione com precisão e clique em carregar resposta.
                    </div>

                    <button
                      disabled={saasQuizAnswer === null}
                      onClick={handleSaaSSubmitQuiz}
                      className={`px-6 py-3 font-bold rounded-xl text-xs transition-all w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer ${
                        saasQuizAnswer !== null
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
      )}

      {/* --- MAIN TAB 2: PYTHON INTERACTIVE COURSE --- */}
      {academySubTab === "python" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in text-left">
          {/* Left Column: List of Course Lessons & Leaderboards */}
          <div className="lg:col-span-4 flex flex-col gap-4 text-left">
            {/* Qualification Status & Certification Panel */}
            <div className="bg-zinc-900 border border-emerald-500/10 p-5 rounded-3xl text-left bg-gradient-to-b from-zinc-900/80 to-zinc-950/80 shadow">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold uppercase font-sans">
                  Sua Qualificação
                </span>
                <div className="h-6 w-6 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Award size={12} className="text-emerald-400" />
                </div>
              </div>

              <h4 className={`text-sm font-black transition-all mb-1 ${pyColorLabel}`}>
                {pyRank}
              </h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans font-medium mb-3">
                Conclua etapas lógicas, vença questionários de revisão e teste algoritmos para qualificar seu perfil profissional.
              </p>

              {/* Course progress metrics */}
              <div className="space-y-2.5 font-mono text-[10px] text-zinc-405 bg-zinc-950/60 p-3 rounded-2xl border border-zinc-850 mb-4 font-sans text-left">
                <div className="flex justify-between">
                  <span>Aulas Teóricas:</span>
                  <strong className="text-zinc-200">{completedPyLessons.length} de {PYTHON_COURSE_LESSONS.length}</strong>
                </div>
                <div className="flex justify-between font-sans">
                  <span>Algoritmos Resolvidos:</span>
                  <strong className="text-zinc-200 font-sans">{completedPyExercises.length} de {PYTHON_COURSE_LESSONS.length}</strong>
                </div>
                <div className="flex justify-between border-t border-zinc-850 pt-2 mt-1.5 items-center font-sans">
                  <span>XP Acumulado em Python:</span>
                  <strong className="text-emerald-400 text-xs">{statsPyXp} XP</strong>
                </div>

                {/* Progress slider bar */}
                <div className="pt-1.5 font-sans pb-1">
                  <div className="flex justify-between text-[8px] text-zinc-500 uppercase font-bold mb-1">
                    <span>Progresso Geral da Trilha</span>
                    <span>{pyProgressPercent}%</span>
                  </div>
                  <div className="h-2 bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${pyProgressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Dynamic Certification Release Trigger */}
              {finishedAllPy ? (
                <button
                  onClick={() => {
                    if (!currentUser?.name) {
                      setCertificateName("Dev Codex");
                    } else {
                      setCertificateName(currentUser.name);
                    }
                    setShowPyCertificateModal(true);
                  }}
                  className="w-full py-3 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 text-xs font-black rounded-xl cursor-pointer shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2"
                >
                  <Trophy size={14} className="animate-bounce text-zinc-950" />
                  EMITIR CERTIFICADO PYTHON PRO
                </button>
              ) : (
                <div className="p-3 bg-zinc-950/20 border border-zinc-900 rounded-2xl text-[10px] text-zinc-500 flex gap-2 items-start leading-normal font-sans text-left">
                  <Lock size={12} className="text-zinc-600 mt-0.5 flex-shrink-0" />
                  <span>Complete as <strong>7 etapas teóricas</strong> e todos os <strong>7 exercícios práticos de código</strong> para desbloquear sua qualificação e emitir o Certificado Oficial de Layon AI Systems.</span>
                </div>
              )}
            </div>

            {/* Lesson road map timeline list */}
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4 flex flex-col text-left">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2 font-sans">Filtrar Etapa</h3>
              
              <div className="flex gap-1.5 mb-4">
                {["all", "Básico", "Intermediário", "Avançado"].map(stage => (
                  <button
                    key={stage}
                    onClick={() => setSelectedPyStageFilter(stage)}
                    className={`px-2.5 py-1 text-[9px] font-semibold rounded-lg transition-all border cursor-pointer ${
                      selectedPyStageFilter === stage
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-zinc-955 bg-zinc-950/40 text-zinc-400 border-transparent hover:text-zinc-200"
                    }`}
                  >
                    {stage === "all" ? "Todas as Etapas" : stage}
                  </button>
                ))}
              </div>

              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2 font-sans">Cronograma de Progresso</h3>
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {filteredPyLessons.map(les => {
                  const isCurrent = les.id === selectedPyLessonId;
                  const hasReadTheory = completedPyLessons.includes(les.id);
                  const hasSolvedCode = completedPyExercises.includes(les.id);
                  return (
                    <button
                      key={les.id}
                      onClick={() => {
                        setSelectedPyLessonId(les.id);
                        setSelectedPySlideIndex(0);
                        setPyValidationResult(null);
                        // adjust active workbench area based on user progress
                        if (!hasReadTheory) {
                          setActivePyWorkArea("theory");
                        } else if (!hasSolvedCode) {
                          setActivePyWorkArea("quiz");
                        } else {
                          setActivePyWorkArea("sandbox");
                        }
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer relative ${
                        isCurrent
                          ? "bg-zinc-900 border-emerald-500/30 shadow shadow-emerald-500/5"
                          : "bg-zinc-950/60 hover:bg-zinc-900 border-zinc-850"
                      }`}
                    >
                      <div className="flex justify-between items-center gap-2 mb-1">
                        <span className={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-950 border border-zinc-855 font-mono ${
                          les.stage === "Básico" ? "text-emerald-400" : les.stage === "Intermediário" ? "text-amber-400" : "text-rose-400"
                        }`}>
                          {les.stage}
                        </span>
                        
                        {hasReadTheory && hasSolvedCode ? (
                          <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/20 rounded px-1.5 py-0.2 uppercase font-mono font-sans animate-pulse">
                            ● Finalizado
                          </span>
                        ) : hasReadTheory ? (
                          <span className="text-[9px] text-amber-500 font-bold bg-amber-950/20 border border-amber-505 rounded px-1.5 py-0.2 uppercase font-mono font-sans">
                            ✍ Mod Prático
                          </span>
                        ) : (
                          <span className="text-[9px] text-zinc-500 font-semibold uppercase font-mono font-sans">
                            Pendente
                          </span>
                        )}
                      </div>

                      <h4 className={`text-xs font-bold leading-relaxed transition-colors ${isCurrent ? "text-white" : "text-zinc-300 hover:text-white"}`}>
                        {les.title}
                      </h4>

                      <div className="flex items-center justify-between gap-2 mt-2 pt-1 border-t border-zinc-900 text-[10px] text-zinc-500 font-sans">
                        <span>Bonus: <strong className="text-zinc-400">+{les.xpBonus + les.exercise.xpReward} XP</strong></span>
                        <span className="text-zinc-500 font-sans">{les.duration}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Work Area (theory slides -> quiz test -> code sandbox) */}
          <div className="lg:col-span-8 flex flex-col gap-5 text-left">
            {/* Workspace Segment Switcher */}
            <div className="flex bg-zinc-900 rounded-xl border border-zinc-855 justify-around select-none p-1">
              {/* Step 1 button */}
              <button
                onClick={() => {
                  setActivePyWorkArea("theory");
                  setSelectedPySlideIndex(0);
                }}
                className={`flex items-center gap-1.5 py-2 px-3.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activePyWorkArea === "theory"
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <span className={`h-4 w-4 rounded-full flex items-center justify-center text-[8px] font-mono ${
                  isPyLessonCompleted ? "bg-emerald-500 text-zinc-905 text-zinc-950 font-bold" : "border border-zinc-700 text-zinc-400"
                }`}>
                  {isPyLessonCompleted ? "✓" : "1"}
                </span>
                📖 Teoria ({currentPyLesson.stage})
              </button>

              {/* Step 2 button */}
              <button
                onClick={() => setActivePyWorkArea("quiz")}
                className={`flex items-center gap-1.5 py-2 px-3.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activePyWorkArea === "quiz"
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <span className={`h-4 w-4 rounded-full flex items-center justify-center text-[8px] font-mono ${
                  pyQuizResult === "correct" ? "bg-emerald-500 text-zinc-905 text-zinc-950 font-bold" : "border border-zinc-700 text-zinc-400"
                }`}>
                  {pyQuizResult === "correct" ? "✓" : "2"}
                </span>
                ❓ Quiz Teórico
              </button>

              {/* Step 3 button */}
              <button
                onClick={() => {
                  setActivePyWorkArea("sandbox");
                  setPyValidationResult(null);
                }}
                className={`flex items-center gap-1.5 py-2 px-3.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activePyWorkArea === "sandbox"
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <span className={`h-4 w-4 rounded-full flex items-center justify-center text-[8px] font-mono ${
                  isPyExerciseCompleted ? "bg-emerald-500 text-zinc-905 text-zinc-950 font-bold" : "border border-zinc-700 text-zinc-400"
                }`}>
                  {isPyExerciseCompleted ? "✓" : "3"}
                </span>
                💻 Desafio Prático
              </button>
            </div>

            {/* Step 1: Theoretical Slides Render */}
            {activePyWorkArea === "theory" && (
              <div className="bg-zinc-900 border border-zinc-800 p-6 md:p-8 rounded-3xl flex flex-col gap-4 animate-fade-in text-left">
                <div className="flex justify-between items-center gap-4 mb-2 border-b border-zinc-850 pb-3 font-sans">
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-wider block mb-0.5 font-sans">ESTRUTURA INTEGRADA</span>
                    <h3 className="text-base font-bold text-white leading-relaxed">{currentPySlide.title}</h3>
                  </div>
                  <div className="text-xs font-mono text-zinc-500">
                    Slide <strong className="text-zinc-300">{selectedPySlideIndex + 1}</strong> de <strong>{currentPyLesson.slides.length}</strong>
                  </div>
                </div>

                <div className="text-sm text-zinc-300 leading-relaxed mb-6 min-h-[160px] max-h-[350px] overflow-y-auto pr-1">
                  <div className="markdown-body">
                    <Markdown>{currentPySlide.markdown}</Markdown>
                  </div>
                </div>

                {/* Pagination controls for slides */}
                <div className="flex justify-between items-center gap-2 pt-4 border-t border-zinc-850">
                  <button
                    disabled={selectedPySlideIndex === 0}
                    onClick={() => setSelectedPySlideIndex(prev => prev - 1)}
                    className="px-4 py-2 text-xs bg-zinc-950 font-semibold text-zinc-400 hover:text-white border border-zinc-800 rounded-xl transition disabled:opacity-30 disabled:pointer-events-none cursor-pointer font-sans"
                  >
                    ← Slide Anterior
                  </button>

                  <div className="flex gap-1.5 animate-pulse">
                    {currentPyLesson.slides.map((_, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => setSelectedPySlideIndex(sIdx)}
                        className={`h-2 text-xs font-mono font-bold rounded-full transition-all cursor-pointer ${
                          selectedPySlideIndex === sIdx ? "bg-emerald-500 w-6" : "bg-zinc-805 hover:bg-zinc-700 w-2"
                        }`}
                      />
                    ))}
                  </div>

                  {selectedPySlideIndex === currentPyLesson.slides.length - 1 ? (
                    <button
                      onClick={() => {
                        // proceed and unlock quiz
                        setActivePyWorkArea("quiz");
                      }}
                      className="px-4 py-2 text-xs bg-emerald-500 text-zinc-950 font-bold rounded-xl transition hover:bg-emerald-450 cursor-pointer flex gap-1 items-center font-sans"
                    >
                      Fazer Quiz de Fixação <ChevronRight size={14} />
                    </button>
                  ) : (
                    <button
                      onClick={() => setSelectedPySlideIndex(prev => prev + 1)}
                      className="px-4 py-2 text-xs bg-zinc-950 font-semibold text-zinc-400 hover:text-white border border-zinc-800 rounded-xl transition cursor-pointer font-sans"
                    >
                      Próximo Slide →
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Quiz Review */}
            {activePyWorkArea === "quiz" && (
              <div className="bg-zinc-900 border border-zinc-805 p-6 md:p-8 rounded-3xl relative overflow-hidden text-left animate-fade-in flex flex-col gap-4">
                <div className="absolute top-0 right-0 p-4 font-mono select-none">
                  <span className="text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/20 text-[9px] px-2 py-0.5 rounded uppercase font-sans">
                    Questionário Avanço
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-1">
                  <span className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-505 text-emerald-400 flex items-center justify-center text-sm font-bold">
                    ?
                  </span>
                  <div>
                    <h3 className="text-zinc-200 font-bold text-sm">Pergunta Teórica de Fixação</h3>
                    <p className="text-xs text-zinc-400 font-sans">Acerte a alternativa para computar os pontos teóricos da etapa (+{currentPyLesson.xpBonus} XP)</p>
                  </div>
                </div>

                <p className="text-xs md:text-sm text-zinc-200 leading-relaxed mb-4 font-bold font-sans">
                  {currentPyLesson.quiz.question}
                </p>

                <div className="space-y-2.5 mb-2 font-sans text-left">
                  {currentPyLesson.quiz.options.map((option, optIdx) => {
                    const isSelected = pyQuizAnswer === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => handlePyAnswerQuiz(optIdx)}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs leading-normal transition-all flex items-start gap-3 cursor-pointer ${
                          isSelected
                            ? "bg-emerald-500/10 border-emerald-500 text-emerald-300 shadow-sm"
                            : "bg-zinc-955 bg-zinc-950/80 hover:bg-zinc-900 border-zinc-850 text-zinc-300"
                        }`}
                      >
                        <span className={`h-4 w-4 rounded-full border flex items-center justify-center text-[10px] mt-0.5 transition-all ${
                          isSelected ? "border-emerald-500 bg-emerald-500 text-zinc-950 font-bold" : "border-zinc-805"
                        }`}>
                          {isSelected && "✓"}
                        </span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-850 mt-1">
                  {pyQuizResult === "correct" ? (
                    <div className="p-4 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs leading-normal font-sans w-full flex flex-col gap-2.5 text-left">
                      <div>
                        <strong className="block text-emerald-400 mb-1 font-sans">🎉 Fantástico, Questionário Respondido Corretamente!</strong>
                        <span>{currentPyLesson.quiz.explanation}</span>
                      </div>
                      <button
                        onClick={() => setActivePyWorkArea("sandbox")}
                        className="self-start px-4 py-2 bg-emerald-500 text-zinc-905 text-zinc-950 text-[11px] font-black rounded-lg cursor-pointer hover:bg-emerald-400 transition"
                      >
                        Seguir para o Bloco Prático 💻
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="text-zinc-500 text-xs font-mono font-sans text-left">
                        {pyQuizResult === "incorrect" && (
                          <span className="text-rose-500 font-bold block animate-shake mb-1">
                            ❌ Ops, alternativa incorreta! Releia os slides teóricos e tente novamente.
                          </span>
                        )}
                        Analise a pergunta de forma crítica para avançar para a prática de código.
                      </div>

                      <button
                        disabled={pyQuizAnswer === null}
                        onClick={handlePySubmitQuiz}
                        className={`px-5 py-3 font-bold rounded-xl text-xs transition-all w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer ${
                          pyQuizAnswer !== null
                            ? "bg-emerald-500 hover:bg-emerald-450 text-zinc-950 shadow-md shadow-emerald-500/10"
                            : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                        }`}
                      >
                        <Check size={14} />
                        Validar Resposta Teórica
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Python Coding Exercise Workbench */}
            {activePyWorkArea === "sandbox" && (
              <div className="flex flex-col gap-4 animate-fade-in w-full text-left font-sans">
                {/* Exercise Context Card */}
                <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-3 text-left">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-0.5 font-bold font-sans">EXERCÍCIO DE SINTAXE PRÁTICA</span>
                      <h3 className="text-sm font-black text-white">{currentPyLesson.exercise.title}</h3>
                    </div>
                    <span className="text-emerald-400 font-semibold font-mono text-xs uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      +{currentPyLesson.exercise.xpReward} XP
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed font-sans font-medium bg-zinc-950/40 p-3 rounded-xl border border-zinc-850 text-left">
                    {currentPyLesson.exercise.description}
                  </p>

                  {/* Instructions and Hints */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-left">
                    <div className="bg-zinc-950/40 p-3.5 rounded-xl border border-zinc-850 text-left col-span-1">
                      <span className="text-[9px] font-mono font-bold text-zinc-500 uppercase block mb-1">Dica Estrutural:</span>
                      <p className="text-[11px] text-zinc-405 text-zinc-400 leading-relaxed font-sans">{currentPyLesson.exercise.dica}</p>
                    </div>
                    <div className="bg-zinc-950/40 p-3.5 rounded-xl border border-zinc-850 leading-relaxed font-sans text-[11px] text-zinc-400 text-left col-span-1">
                      <span className="text-[9px] text-zinc-500 uppercase block font-bold mb-1 font-mono">Regras Básicas:</span>
                      O corretor testará sua função <strong className="text-emerald-400 font-mono font-bold">{currentPyLesson.exercise.funcao}</strong> no servidor seguro contra múltiplos casos de testes lógicos.
                    </div>
                  </div>
                </div>

                {/* Interactive Editor Board */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl flex flex-col text-left">
                  <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-850 flex justify-between items-center text-xs font-mono select-none">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-zinc-300 font-bold uppercase tracking-wider text-[10px]">main.py - EDITANDO ARQUIVO DE SOLUÇÃO</span>
                    </div>
                    <div className="text-zinc-500 text-[10px]">Identação: 4 Espaços (Padrão PEP8)</div>
                  </div>

                  {/* Code sandbox input */}
                  <div className="relative text-left">
                    <textarea
                      value={currentCode}
                      onChange={(e) => handlePyCodeChange(e.target.value)}
                      onKeyDown={(e) => {
                        // insert 4 spaces for tabs for correct python identation
                        if (e.key === "Tab") {
                          e.preventDefault();
                          const text = currentCode;
                          const start = e.currentTarget.selectionStart;
                          const end = e.currentTarget.selectionEnd;
                          const updatedText = text.substring(0, start) + "    " + text.substring(end);
                          handlePyCodeChange(updatedText);
                          setTimeout(() => {
                            e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 4;
                          }, 0);
                        }
                      }}
                      className="w-full bg-zinc-950 p-4 text-xs font-mono text-zinc-200 focus:outline-none min-h-[220px] max-h-[400px] leading-relaxed resize-y border-0 text-left"
                      placeholder="def minha_funcao_solucao():\n    # Escreva sua rotina conforme PEP 8 aqui\n    pass"
                      spellCheck="false"
                    />
                  </div>

                  {/* Interactive console logs run trigger buttons */}
                  <div className="bg-zinc-950 border-t border-zinc-850 px-4 py-3 flex justify-between items-center flex-wrap gap-2">
                    <button
                      onClick={() => {
                        handlePyCodeChange(currentPyLesson.exercise.initialCode);
                        setPyValidationResult(null);
                      }}
                      className="px-3.5 py-1.5 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition text-[11px] font-semibold cursor-pointer font-sans"
                    >
                      Resetar Código
                    </button>

                    <button
                      disabled={isPyRunning}
                      onClick={handleValidatePyCourseExercise}
                      className={`px-5 py-2 rounded-lg text-xs font-black transition-all cursor-pointer flex gap-1.5 items-center font-sans ${
                        isPyRunning
                          ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                          : isPyExerciseCompleted
                            ? "bg-zinc-805 border border-emerald-500/20 text-emerald-400"
                            : "bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-md shadow-emerald-500/10"
                      }`}
                    >
                      {isPyRunning ? (
                        <>
                          <RefreshCw size={12} className="animate-spin" />
                          Executando Testes...
                        </>
                      ) : isPyExerciseCompleted ? (
                        <>
                          <Check size={12} /> Solução Homologada
                        </>
                      ) : (
                        <>
                          <Play size={12} className="fill-zinc-950 text-zinc-950" /> Enviar Solução para Validação
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Test run debug outputs output panel logs rendering */}
                {pyValidationResult && (
                  <div className={`border p-4 rounded-2xl flex flex-col gap-2 animate-slide-up text-left font-sans ${
                    pyValidationResult.success 
                      ? "bg-emerald-950/20 border-emerald-500/20 text-emerald-300"
                      : "bg-rose-950/20 border-rose-500/20 text-rose-300"
                  }`}>
                    <div className="flex justify-between items-center border-b border-zinc-850 pb-2 mb-1">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest block font-sans">SAÍDA DO EXECUTOR PYTHON SECURE_VM_CORE</span>
                      <span className={`text-[10px] font-mono font-bold block ${
                        pyValidationResult.success ? "text-emerald-400" : "text-rose-500"
                      }`}>
                        {pyValidationResult.success ? "STATUS: HOMOLOGADO" : "STATUS: REJEITADO"}
                      </span>
                    </div>

                    <p className="text-xs font-semibold leading-relaxed font-sans text-left">{pyValidationResult.message}</p>

                    {/* Show details for test outputs */}
                    {pyValidationResult.results && pyValidationResult.results.length > 0 && (
                      <div className="space-y-1.5 pt-1.5 text-left font-sans">
                        <span className="text-[9px] font-mono text-zinc-400 uppercase block font-bold">Detalhamento por Caso de Teste:</span>
                        <div className="grid grid-cols-1 gap-1.5 font-mono text-[10px] text-left">
                          {pyValidationResult.results.map((res: any, rIdx: number) => (
                            <div 
                              key={rIdx} 
                              className={`p-2 rounded-lg border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 ${
                                res.passed 
                                  ? "bg-emerald-950/40 border-emerald-500/20 text-emerald-400" 
                                  : "bg-rose-950/40 border-rose-500/20 text-rose-400"
                              }`}
                            >
                              <div className="text-left font-sans">
                                <span className="text-[8px] text-zinc-500 block uppercase font-bold font-sans">Teste #{rIdx+1}</span>
                                <span>Entrada: <code className="bg-zinc-950/30 px-1 py-0.2 rounded text-zinc-300 font-mono">{res.input}</code></span>
                              </div>
                              <div className="sm:text-right font-mono">
                                <span className="hidden sm:inline-block h-3.5 w-[1.5px] bg-zinc-850 mx-3 align-middle" />
                                <span>Esperado: <strong className="text-zinc-300">{res.expected}</strong></span>
                                <span className="mx-2">|</span>
                                <span>Obtido: <strong className={res.passed ? "text-emerald-400" : "text-rose-400"}>{res.actual || res.error}</strong></span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
