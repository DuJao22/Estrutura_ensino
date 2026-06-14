export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  language: "javascript" | "python" | "typescript" | "html-css" | "portugol";
  xpReward: number;
  initialCode: string;
  testCases: { input: string; output: string }[];
  category: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  criteria: string;
}

export interface HistoryEntry {
  id: string;
  date: string;
  xpEarned: number;
  challengeId: string;
  challengeTitle: string;
  language: string;
}

export interface UserStats {
  xp: number;
  level: number;
  completedChallenges: string[]; // Challenge IDs
  streak: number;
  lastActiveDate: string;
  badges: string[]; // Badge IDs
  history: HistoryEntry[];
  githubUsername?: string;
  languageXP: {
    javascript: number;
    python: number;
    typescript: number;
    "html-css": number;
    portugol?: number;
  };
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  xp: number;
  level: number;
  avatar: string;
  badgesCount: number;
  isCurrentUser?: boolean;
}

export interface MentorFeedback {
  correct: boolean;
  score: number;
  summary: string;
  tips: string[];
  hints: string[];
  mentorComment: string;
}

export interface GeneratedBot {
  botName: string;
  niche: string;
  code: string;
  interfaceHtml: string;
  monetizationStrategy: string;
  activeStatus: "online" | "offline";
}

