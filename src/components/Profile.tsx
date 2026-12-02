import { useState, useEffect } from 'react'
import { User } from '../types'
import { getQuizStats, exportData, resetDatabase, saveUser } from '../utils/database'

interface ProfileProps {
  onBack: () => void
  user: User
  updateUserName: (name: string) => void
}

export default function Profile({ onBack, user, updateUserName }: ProfileProps) {
  const [stats, setStats] = useState<any>(null)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [editingName, setEditingName] = useState(false)
  const [newName, setNewName] = useState(user.name)

  useEffect(() => {
    setStats(getQuizStats())
  }, [])

  const getLevelTitle = (level: number) => {
    if (level >= 10) return 'BRAINBAYAN MASTER'
    if (level >= 7) return 'KNOWLEDGE EXPERT'
    if (level >= 5) return 'QUIZ CHAMPION'
    if (level >= 3) return 'RISING SCHOLAR'
    return 'KNOWLEDGE SEEKER'
  }

  const xpForNextLevel = user.level * 1000
  const currentLevelXP = user.xp % 1000
  const xpProgress = (currentLevelXP / 1000) * 100

  const handleExport = () => {
    const data = exportData()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `brainbayan-backup-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    setShowExportDialog(false)
  }

  const handleReset = () => {
    if (window.confirm('⚠️ Are you sure you want to reset all data? This cannot be undone!')) {
      resetDatabase()
      window.location.reload()
    }
  }

  const handleSaveName = () => {
    if (newName.trim().length > 0) {
      updateUserName(newName.trim())
      setEditingName(false)
    }
  }

  return (
    <div>
      <button className="back-btn" onClick={onBack}>← Back to Menu</button>
      
      <div className="header">
        <h1 className="header-title">👤 My Profile</h1>
      </div>

      <div className="profile-header">
        <div className="level-badge pulse">
          <div className="level-number">LEVEL {user.level}</div>
          <div className="level-title">{getLevelTitle(user.level)}</div>
          
          {!editingName ? (
            <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.5rem' }}>👤 {user.name}</span>
              <button
                onClick={() => setEditingName(true)}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  padding: '8px 15px',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                ✏️ Edit
              </button>
            </div>
          ) : (
            <div style={{ marginTop: '20px' }}>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                maxLength={20}
                style={{
                  padding: '10px 15px',
                  fontSize: '1.1rem',
                  borderRadius: '8px',
                  border: '2px solid white',
                  background: 'rgba(255, 255, 255, 0.9)',
                  color: '#000',
                  marginBottom: '10px',
                  width: '100%',
                  maxWidth: '300px'
                }}
              />
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button
                  onClick={handleSaveName}
                  style={{
                    background: 'var(--success)',
                    color: 'white',
                    padding: '8px 20px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  ✓ Save
                </button>
                <button
                  onClick={() => {
                    setEditingName(false)
                    setNewName(user.name)
                  }}
                  style={{
                    background: 'var(--danger)',
                    color: 'white',
                    padding: '8px 20px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  ✕ Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <div style={{ marginBottom: '10px', fontWeight: 'bold', fontSize: '1.2rem' }}>
            Experience Progress
          </div>
          <div className="xp-bar-container">
            <div className="xp-bar" style={{ width: `${xpProgress}%` }}>
              {currentLevelXP} / 1,000 XP
            </div>
          </div>
          <div style={{ marginTop: '10px', color: 'var(--text-muted)' }}>
            {1000 - currentLevelXP} XP until Level {user.level + 1}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h2 style={{ marginBottom: '20px' }}>📊 Statistics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>
              {user.xp}
            </div>
            <div style={{ color: 'var(--text-muted)' }}>Total XP</div>
          </div>
          
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
              {user.level}
            </div>
            <div style={{ color: 'var(--text-muted)' }}>Current Level</div>
          </div>
          
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--secondary)' }}>
              {user.badges.length}
            </div>
            <div style={{ color: 'var(--text-muted)' }}>Badges</div>
          </div>
          
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--success)' }}>
              {user.streak}
            </div>
            <div style={{ color: 'var(--text-muted)' }}>Current Streak</div>
          </div>
        </div>
      </div>

      {stats && (
        <>
          <div className="card" style={{ marginTop: '20px' }}>
            <h2 style={{ marginBottom: '15px' }}>📈 Quiz History</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent)' }}>
                  {stats.totalQuizzes}
                </div>
                <div style={{ color: 'var(--text-muted)' }}>Quizzes Completed</div>
              </div>
              
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)' }}>
                  {stats.averageScore}%
                </div>
                <div style={{ color: 'var(--text-muted)' }}>Average Score</div>
              </div>
              
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--secondary)' }}>
                  {stats.totalCorrect}/{stats.totalQuestions}
                </div>
                <div style={{ color: 'var(--text-muted)' }}>Correct Answers</div>
              </div>
            </div>

            {stats.recentQuizzes.length > 0 && (
              <>
                <h3 style={{ marginTop: '20px', marginBottom: '15px' }}>Recent Quizzes</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {stats.recentQuizzes.map((quiz: any, index: number) => {
                    const percentage = Math.round((quiz.score / quiz.totalQuestions) * 100)
                    return (
                      <div
                        key={index}
                        style={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          padding: '15px',
                          borderRadius: '10px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 'bold' }}>{quiz.category}</div>
                          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            {new Date(quiz.date).toLocaleDateString()}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ 
                            fontSize: '1.3rem', 
                            fontWeight: 'bold',
                            color: percentage >= 80 ? 'var(--success)' : percentage >= 60 ? 'var(--accent)' : 'var(--danger)'
                          }}>
                            {quiz.score}/{quiz.totalQuestions}
                          </div>
                          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            +{quiz.xpEarned} XP
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </>
            )}
          </div>
        </>
      )}

      <div className="card" style={{ marginTop: '20px' }}>
        <h2 style={{ marginBottom: '15px' }}>⚙️ Data Management</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            style={{
              background: 'var(--secondary)',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '10px',
              fontWeight: 'bold'
            }}
            onClick={handleExport}
          >
            💾 Export Data (Backup)
          </button>
          
          <button
            style={{
              background: 'var(--danger)',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '10px',
              fontWeight: 'bold'
            }}
            onClick={handleReset}
          >
            🗑️ Reset All Data
          </button>
        </div>
        <div style={{ marginTop: '15px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Export creates a backup file. Reset deletes all progress permanently.
        </div>
      </div>
    </div>
  )
}
