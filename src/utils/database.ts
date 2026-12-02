import { User, LeaderboardEntry } from '../types'

// Local Storage Keys
const KEYS = {
  USER: 'brainbayan_user',
  LEADERBOARD: 'brainbayan_leaderboard',
  QUIZ_HISTORY: 'brainbayan_quiz_history',
  COMMUNITY_PROGRESS: 'brainbayan_community',
  SETTINGS: 'brainbayan_settings'
}

export interface QuizResult {
  id: string
  category: string
  score: number
  totalQuestions: number
  xpEarned: number
  date: string
  timeSpent: number
}

export interface CommunityChallenge {
  weekNumber: number
  category: string
  goal: number
  currentProgress: number
  startDate: string
  endDate: string
}

// === USER DATA ===
export const saveUser = (user: User): void => {
  localStorage.setItem(KEYS.USER, JSON.stringify(user))
}

export const loadUser = (): User | null => {
  const data = localStorage.getItem(KEYS.USER)
  return data ? JSON.parse(data) : null
}

export const createDefaultUser = (): User => {
  return {
    name: 'Player',
    xp: 0,
    level: 1,
    badges: [],
    completedCategories: [],
    streak: 0,
    unlockedHidden: false
  }
}

// === LEADERBOARD ===
export const saveLeaderboard = (leaderboard: LeaderboardEntry[]): void => {
  localStorage.setItem(KEYS.LEADERBOARD, JSON.stringify(leaderboard))
}

export const loadLeaderboard = (): LeaderboardEntry[] => {
  const data = localStorage.getItem(KEYS.LEADERBOARD)
  if (data) {
    return JSON.parse(data)
  }
  
  // Default leaderboard with mock players
  return [
    { rank: 1, player: 'TiredRice', xp: 1000450 },
    { rank: 2, player: 'Justice', xp: 2180 },
    { rank: 3, player: 'Bengie Baya', xp: 1970 },
    { rank: 4, player: 'July The Panda', xp: 1650 },
    { rank: 5, player: 'Alex The Great', xp: 1420 }
  ]
}

export const updateLeaderboard = (userName: string, userXP: number): LeaderboardEntry[] => {
  let leaderboard = loadLeaderboard()
  
  // Update or add current user
  const existingIndex = leaderboard.findIndex(entry => entry.player === userName)
  if (existingIndex !== -1) {
    leaderboard[existingIndex].xp = userXP
  } else {
    leaderboard.push({ rank: 0, player: userName, xp: userXP })
  }
  
  // Sort by XP and update ranks
  leaderboard = leaderboard
    .sort((a, b) => b.xp - a.xp)
    .map((entry, index) => ({ ...entry, rank: index + 1 }))
  
  saveLeaderboard(leaderboard)
  return leaderboard
}

// === QUIZ HISTORY ===
export const saveQuizResult = (result: QuizResult): void => {
  const history = loadQuizHistory()
  history.push(result)
  
  // Keep only last 50 results
  if (history.length > 50) {
    history.shift()
  }
  
  localStorage.setItem(KEYS.QUIZ_HISTORY, JSON.stringify(history))
}

export const loadQuizHistory = (): QuizResult[] => {
  const data = localStorage.getItem(KEYS.QUIZ_HISTORY)
  return data ? JSON.parse(data) : []
}

export const getQuizStats = () => {
  const history = loadQuizHistory()
  
  const totalQuizzes = history.length
  const totalCorrect = history.reduce((sum, quiz) => sum + quiz.score, 0)
  const totalQuestions = history.reduce((sum, quiz) => sum + quiz.totalQuestions, 0)
  const totalXP = history.reduce((sum, quiz) => sum + quiz.xpEarned, 0)
  const averageScore = totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0
  
  // Category stats
  const categoryStats: { [key: string]: { played: number; correct: number; total: number } } = {}
  history.forEach(quiz => {
    if (!categoryStats[quiz.category]) {
      categoryStats[quiz.category] = { played: 0, correct: 0, total: 0 }
    }
    categoryStats[quiz.category].played++
    categoryStats[quiz.category].correct += quiz.score
    categoryStats[quiz.category].total += quiz.totalQuestions
  })
  
  return {
    totalQuizzes,
    totalCorrect,
    totalQuestions,
    totalXP,
    averageScore: Math.round(averageScore),
    categoryStats,
    recentQuizzes: history.slice(-5).reverse()
  }
}

// === COMMUNITY CHALLENGE ===
export const loadCommunityChallenge = (): CommunityChallenge => {
  const data = localStorage.getItem(KEYS.COMMUNITY_PROGRESS)
  if (data) {
    const challenge = JSON.parse(data)
    // Check if it's still the same week
    const now = new Date()
    const endDate = new Date(challenge.endDate)
    if (now < endDate) {
      return challenge
    }
  }
  
  // Create new weekly challenge
  const now = new Date()
  const weekEnd = new Date(now)
  weekEnd.setDate(weekEnd.getDate() + (7 - now.getDay())) // End of week (Sunday)
  
  const categories = ['Environment', 'Philippine Culture', 'Science', 'Safety & Disaster']
  const randomCategory = categories[Math.floor(Math.random() * categories.length)]
  
  return {
    weekNumber: getWeekNumber(now),
    category: randomCategory,
    goal: 1000,
    currentProgress: 0,
    startDate: now.toISOString(),
    endDate: weekEnd.toISOString()
  }
}

export const saveCommunityChallenge = (challenge: CommunityChallenge): void => {
  localStorage.setItem(KEYS.COMMUNITY_PROGRESS, JSON.stringify(challenge))
}

export const updateCommunityProgress = (category: string, correctAnswers: number): void => {
  const challenge = loadCommunityChallenge()
  if (challenge.category === category) {
    challenge.currentProgress += correctAnswers
    saveCommunityChallenge(challenge)
  }
}

// Helper: Get week number
function getWeekNumber(date: Date): number {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1)
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7)
}

// === RESET DATABASE (for testing) ===
export const resetDatabase = (): void => {
  Object.values(KEYS).forEach(key => {
    localStorage.removeItem(key)
  })
  console.log('🗑️ Database reset complete!')
}

// === EXPORT ALL DATA (for backup) ===
export const exportData = (): string => {
  const data = {
    user: loadUser(),
    leaderboard: loadLeaderboard(),
    quizHistory: loadQuizHistory(),
    communityChallenge: loadCommunityChallenge(),
    exportDate: new Date().toISOString()
  }
  return JSON.stringify(data, null, 2)
}

// === IMPORT DATA (for restore) ===
export const importData = (jsonString: string): boolean => {
  try {
    const data = JSON.parse(jsonString)
    if (data.user) saveUser(data.user)
    if (data.leaderboard) saveLeaderboard(data.leaderboard)
    if (data.quizHistory) localStorage.setItem(KEYS.QUIZ_HISTORY, JSON.stringify(data.quizHistory))
    if (data.communityChallenge) saveCommunityChallenge(data.communityChallenge)
    return true
  } catch (error) {
    console.error('Failed to import data:', error)
    return false
  }
}
