import { User } from '../types'

interface AchievementsProps {
  onBack: () => void
  user: User
}

export default function Achievements({ onBack, user }: AchievementsProps) {
  const allBadges = [
    {
      id: 'first-brain-boost',
      name: '🌟 First Brain Boost',
      description: 'Complete your first quiz',
      unlocked: user.badges.includes('First Brain Boost')
    },
    {
      id: 'quiz-streak',
      name: '🔥 Quiz Streak',
      description: 'Get 5 correct answers in a row',
      unlocked: user.badges.includes('Quiz Streak')
    },
    {
      id: 'eco-mind',
      name: '🌱 Eco Mind',
      description: 'Complete the Environment category with 80%+',
      unlocked: user.badges.includes('Eco Mind')
    },
    {
      id: 'proud-pinoy',
      name: '🇵🇭 Proud Pinoy',
      description: 'Get 90%+ in Philippine Culture',
      unlocked: user.badges.includes('Proud Pinoy')
    },
    {
      id: 'brainbayan-master',
      name: '👑 BrainBayan Master',
      description: 'Reach Level 10',
      unlocked: user.level >= 10
    },
    {
      id: 'quiz-champion',
      name: '🏆 Quiz Champion',
      description: 'Reach #1 on the leaderboard',
      unlocked: false
    },
    {
      id: 'knowledge-seeker',
      name: '📚 Knowledge Seeker',
      description: 'Complete quizzes in 5 different categories',
      unlocked: user.completedCategories.length >= 5
    },
    {
      id: 'perfect-score',
      name: '💯 Perfect Score',
      description: 'Get 100% in any quiz',
      unlocked: false
    }
  ]

  const unlockedCount = allBadges.filter(b => b.unlocked).length

  return (
    <div>
      <button className="back-btn" onClick={onBack}>← Back to Menu</button>
      
      <div className="header">
        <h1 className="header-title">🎖️ My Achievements</h1>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '10px' }}>
          {unlockedCount}/{allBadges.length}
        </div>
        <div style={{ color: 'var(--text-muted)' }}>
          Badges Unlocked
        </div>
      </div>

      <div className="badges-grid">
        {allBadges.map(badge => (
          <div
            key={badge.id}
            className={`badge-card ${badge.unlocked ? 'unlocked' : 'locked'}`}
          >
            <div className="badge-icon">{badge.name.split(' ')[0]}</div>
            <div className="badge-name">{badge.name}</div>
            <div className="badge-desc">{badge.description}</div>
            {badge.unlocked && (
              <div style={{ marginTop: '10px', color: 'var(--accent)', fontWeight: 'bold' }}>
                ✓ Unlocked
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
