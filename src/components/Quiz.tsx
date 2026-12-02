import { useState } from 'react'
import { questions } from '../data/questions'
import { saveQuizResult, updateCommunityProgress } from '../utils/database'
import { User } from '../types'
import AchievementPopup from './AchievementPopup'

interface QuizProps {
  category: string
  onBack: () => void
  addXP: (amount: number) => void
  addBadge: (badge: string) => void
  updateStreak: (correct: boolean) => void
  currentStreak: number
  user: User
  markCategoryComplete: (category: string) => void
  unlockHidden: () => void
}

export default function Quiz({ category, onBack, addXP, addBadge, updateStreak, currentStreak, user, markCategoryComplete, unlockHidden }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)
  const [earnedXP, setEarnedXP] = useState(0)
  const [startTime] = useState(Date.now())
  const [newBadges, setNewBadges] = useState<string[]>([])
  const [currentBadgeIndex, setCurrentBadgeIndex] = useState(0)

  // Get ALL questions for this category
  const allCategoryQuestions = questions.filter(q => q.category === category)
  
  // For Hidden category: use all 50 questions, for others: pick 3 random questions
  const [quizQuestions] = useState(() => {
    const isHiddenCategory = category.includes('Hidden')
    if (isHiddenCategory) {
      // Return all 50 questions for the Ultimate Challenge
      return allCategoryQuestions
    } else {
      // Pick 3 random questions from the 100 for regular categories
      const shuffled = [...allCategoryQuestions].sort(() => Math.random() - 0.5)
      return shuffled.slice(0, 3)
    }
  })

  const currentQuestion = quizQuestions[currentQuestionIndex]

  const handleAnswer = (optionIndex: number) => {
    if (selectedAnswer !== null) return
    
    setSelectedAnswer(optionIndex)
    setShowExplanation(true)
    
    const isCorrect = optionIndex === currentQuestion.correctAnswer
    
    if (isCorrect) {
      setScore(score + 1)
      const xpGain = 10
      addXP(xpGain)
      setEarnedXP(earnedXP + xpGain)
      updateStreak(true)
      
      // Check for streak badge
      if (currentStreak + 1 === 5) {
        addBadge('Quiz Streak')
      }
    } else {
      updateStreak(false)
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      setQuizComplete(true)
      
      // Save quiz result to database
      const timeSpent = Math.round((Date.now() - startTime) / 1000)
      saveQuizResult({
        id: `${Date.now()}-${Math.random()}`,
        category,
        score,
        totalQuestions: quizQuestions.length,
        xpEarned: earnedXP,
        date: new Date().toISOString(),
        timeSpent
      })
      
      // Update community challenge progress
      if (!category.includes('Hidden')) {
        updateCommunityProgress(category, score)
      }
      
      // Track new badges
      const badges: string[] = []
      
      const percentage = (score / quizQuestions.length) * 100
      
      // Award completion badge
      if (percentage >= 70) {
        badges.push('Category Master')
        addBadge('Category Master')
        markCategoryComplete(category)
        
        // Check if all main categories are complete
        const mainCategories = [
          'Philippine Culture', 'Environment', 'Safety & Disaster',
          'Science', 'Technology', 'Community', 'Fun Trivia'
        ]
        const allComplete = mainCategories.every(cat => 
          user.completedCategories.includes(cat) || cat === category
        )
        
        if (allComplete && !user.unlockedHidden) {
          unlockHidden()
          badges.push('All Categories Complete')
          addBadge('All Categories Complete')
        }
      }
      
      if (percentage >= 90 && category === 'Philippine Culture') {
        badges.push('Proud Pinoy')
        addBadge('Proud Pinoy')
      }
      if (category === 'Environment' && percentage >= 80) {
        badges.push('Eco Mind')
        addBadge('Eco Mind')
      }
      if (percentage === 100) {
        badges.push('Perfect Score')
        addBadge('Perfect Score')
      }
      
      // THE GOD ACHIEVEMENT!
      if (category === 'Hidden - Ultimate Challenge' && percentage >= 70) {
        badges.push('THE GOD')
        addBadge('THE GOD')
        
        // Open Rick Roll in new tab after 2 seconds
        setTimeout(() => {
          window.open('https://youtu.be/sDpV93_BQWU?list=RDGMEMXdNDEg4wQ96My0DhjI-cIg', '_blank')
        }, 2000)
      }
      
      setNewBadges(badges)
    }
  }

  const handleCloseBadge = () => {
    if (currentBadgeIndex < newBadges.length - 1) {
      setCurrentBadgeIndex(currentBadgeIndex + 1)
    } else {
      setNewBadges([])
      setCurrentBadgeIndex(0)
    }
  }

  if (quizComplete) {
    const percentage = Math.round((score / quizQuestions.length) * 100)
    const isHidden = category.includes('Hidden')
    
    return (
      <>
        {newBadges.length > 0 && (
          <AchievementPopup 
            badge={newBadges[currentBadgeIndex]} 
            onClose={handleCloseBadge}
          />
        )}
        
        <div className="results-container">
          <button className="back-btn" onClick={onBack}>← Back to Menu</button>
          
          <div className="results-emoji">
            {isHidden && percentage >= 70 ? '👑' : percentage >= 90 ? '🎉' : percentage >= 70 ? '😊' : percentage >= 50 ? '😐' : '😔'}
          </div>
          
          <h1 className="results-title">
            {isHidden && percentage >= 70 ? 'YOU ARE THE GOD!' : percentage >= 90 ? 'AMAZING!' : percentage >= 70 ? 'GREAT JOB!' : percentage >= 50 ? 'GOOD EFFORT!' : 'KEEP TRYING!'}
          </h1>
          
          <div className="results-score gradient-text">
            {score}/{quizQuestions.length}
          </div>
          
          <div className="results-xp">
            +{earnedXP} XP
          </div>
          
          {currentStreak >= 3 && (
            <div className="combo-badge">
              🔥 {currentStreak} ANSWER STREAK! COMBO x{currentStreak}
            </div>
          )}
          
          {isHidden && percentage >= 70 && (
            <div style={{
              marginTop: '20px',
              padding: '20px',
              background: 'linear-gradient(135deg, #FFD700, #FFA500)',
              borderRadius: '15px',
              color: '#000',
              fontWeight: 'bold',
              fontSize: '1.3rem',
              animation: 'pulse 2s infinite'
            }}>
              🎁 Enjoy your special reward! Opening in new tab...
            </div>
          )}
          
          <div style={{ marginTop: '30px' }}>
            <button className="menu-btn" onClick={onBack}>
              Back to Menu
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      {newBadges.length > 0 && currentBadgeIndex < newBadges.length && (
        <AchievementPopup 
          badge={newBadges[currentBadgeIndex]} 
          onClose={handleCloseBadge}
        />
      )}
      
      <div className="quiz-container">
        <button className="back-btn" onClick={onBack}>← Back</button>
      
      <div className="quiz-header">
        <div className="quiz-progress">
          Question {currentQuestionIndex + 1} / {quizQuestions.length}
        </div>
        <div className="quiz-xp">
          {earnedXP} XP
        </div>
      </div>

      <div className="question-card">
        <div className="question-text">
          ❓ {currentQuestion.question}
        </div>
        
        <div className="options-grid">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${
                selectedAnswer !== null && index === currentQuestion.correctAnswer
                  ? 'correct'
                  : selectedAnswer === index && index !== currentQuestion.correctAnswer
                  ? 'wrong'
                  : ''
              }`}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>
        
        {showExplanation && (
          <div className="explanation-box">
            <div className="explanation-title">💡 Did You Know?</div>
            <div>{currentQuestion.explanation}</div>
          </div>
        )}
      </div>
      
      {showExplanation && (
        <button className="next-btn" onClick={handleNext}>
          {currentQuestionIndex < quizQuestions.length - 1 ? 'Next Question →' : 'View Results'}
        </button>
      )}
      </div>
    </>
  )
}
