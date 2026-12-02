import { useState, useEffect } from 'react'
import './App.css'
import { Screen, User } from './types'
import MainMenu from './components/MainMenu'
import Categories from './components/Categories'
import Quiz from './components/Quiz'
import Leaderboard from './components/Leaderboard'
import Achievements from './components/Achievements'
import Profile from './components/Profile'
import CommunityChallenge from './components/CommunityChallenge'
import WelcomeScreen from './components/WelcomeScreen'
import { loadUser, saveUser, createDefaultUser, updateLeaderboard } from './utils/database'

function App() {
  const [screen, setScreen] = useState<Screen>('menu')
  const [user, setUser] = useState<User>(createDefaultUser())
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [showWelcome, setShowWelcome] = useState(false)

  // Load user data from database on mount
  useEffect(() => {
    const savedUser = loadUser()
    if (savedUser) {
      setUser(savedUser)
    }
    // Always show welcome screen when opening the website
    setShowWelcome(true)
  }, [])

  // Save user data to database whenever it changes
  useEffect(() => {
    saveUser(user)
    // Update leaderboard
    updateLeaderboard(user.name, user.xp)
  }, [user])

  const addXP = (amount: number) => {
    setUser(prev => {
      const newXP = prev.xp + amount
      const newLevel = Math.floor(newXP / 1000) + 1
      return { ...prev, xp: newXP, level: newLevel }
    })
  }

  const addBadge = (badge: string) => {
    setUser(prev => {
      if (!prev.badges.includes(badge)) {
        return { ...prev, badges: [...prev.badges, badge] }
      }
      return prev
    })
  }

  const updateStreak = (correct: boolean) => {
    setUser(prev => ({
      ...prev,
      streak: correct ? prev.streak + 1 : 0
    }))
  }

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category)
    setScreen('quiz')
  }

  const handleBack = () => {
    setScreen('menu')
  }

  const markCategoryComplete = (category: string) => {
    setUser(prev => {
      if (!prev.completedCategories.includes(category)) {
        return { ...prev, completedCategories: [...prev.completedCategories, category] }
      }
      return prev
    })
  }

  const unlockHidden = () => {
    setUser(prev => ({ ...prev, unlockedHidden: true }))
  }

  const handleWelcomeSubmit = (name: string) => {
    // Load existing user or create new one
    let currentUser = loadUser()
    if (currentUser) {
      // Update existing user's name
      currentUser.name = name
    } else {
      // Create new user
      currentUser = createDefaultUser()
      currentUser.name = name
    }
    setUser(currentUser)
    saveUser(currentUser)
    setShowWelcome(false)
  }

  const updateUserName = (name: string) => {
    setUser(prev => ({ ...prev, name }))
  }

  // Show welcome screen for first-time users
  if (showWelcome) {
    return <WelcomeScreen onSubmit={handleWelcomeSubmit} />
  }

  return (
    <div className="app-container fade-in">
      {screen === 'menu' && (
        <>
          <CommunityChallenge />
          <MainMenu setScreen={setScreen} user={user} />
        </>
      )}
      
      {screen === 'categories' && (
        <Categories 
          onSelectCategory={handleSelectCategory}
          onBack={handleBack}
          user={user}
        />
      )}
      
      {screen === 'quiz' && (
        <Quiz 
          category={selectedCategory}
          onBack={handleBack}
          addXP={addXP}
          addBadge={addBadge}
          updateStreak={updateStreak}
          currentStreak={user.streak}
          user={user}
          markCategoryComplete={markCategoryComplete}
          unlockHidden={unlockHidden}
        />
      )}
      
      {screen === 'leaderboard' && (
        <Leaderboard onBack={handleBack} currentUser={user} />
      )}
      
      {screen === 'achievements' && (
        <Achievements onBack={handleBack} user={user} />
      )}
      
      {screen === 'profile' && (
        <Profile onBack={handleBack} user={user} updateUserName={updateUserName} />
      )}
    </div>
  )
}

export default App
