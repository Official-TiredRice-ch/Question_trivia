export interface Question {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface User {
  name: string;
  xp: number;
  level: number;
  badges: string[];
  completedCategories: string[];
  streak: number;
  unlockedHidden: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  player: string;
  xp: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  questionCount: number;
  description: string;
}

export type Screen = 'menu' | 'categories' | 'quiz' | 'leaderboard' | 'achievements' | 'profile' | 'learn';
