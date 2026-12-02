import { useState, useEffect } from 'react'
import { loadCommunityChallenge, CommunityChallenge as ChallengeType } from '../utils/database'

export default function CommunityChallenge() {
  const [challenge, setChallenge] = useState<ChallengeType | null>(null)

  useEffect(() => {
    setChallenge(loadCommunityChallenge())
  }, [])

  if (!challenge) return null

  const progress = Math.min((challenge.currentProgress / challenge.goal) * 100, 100)
  const isComplete = challenge.currentProgress >= challenge.goal
  
  const daysLeft = Math.ceil(
    (new Date(challenge.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="card" style={{ marginBottom: '30px', background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '5px' }}>
            🌎 THIS WEEK'S COMMUNITY CHALLENGE
          </h2>
          <div style={{ color: 'var(--text-muted)' }}>
            {challenge.category} · {daysLeft} days left
          </div>
        </div>
        
        {isComplete && (
          <div style={{
            background: 'var(--success)',
            padding: '10px 20px',
            borderRadius: '20px',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}>
            ✅ COMPLETED!
          </div>
        )}
      </div>

      <div style={{ marginBottom: '10px', fontSize: '1.1rem' }}>
        Can our community get <strong>{challenge.goal}</strong> correct answers?
      </div>

      <div className="xp-bar-container" style={{ height: '40px', marginBottom: '10px' }}>
        <div 
          className="xp-bar" 
          style={{ 
            width: `${progress}%`,
            fontSize: '1.1rem',
            justifyContent: 'space-between',
            padding: '0 15px',
            color: 'white'
          }}
        >
          <span>{challenge.currentProgress}</span>
          <span>{challenge.goal}</span>
        </div>
      </div>

      <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
        {Math.round(progress)}% Complete
      </div>

      {isComplete && (
        <div style={{
          marginTop: '15px',
          padding: '15px',
          background: 'rgba(16, 185, 129, 0.2)',
          borderRadius: '10px',
          borderLeft: '4px solid var(--success)',
          textAlign: 'center',
          fontWeight: 'bold'
        }}>
          🎉 Everyone unlocked the ECO GENIUS 🧠🌱 badge!
        </div>
      )}
    </div>
  )
}
