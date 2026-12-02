import { Screen, User } from '../types'

interface MainMenuProps {
  setScreen: (screen: Screen) => void
  user: User
}

export default function MainMenu({ setScreen, user }: MainMenuProps) {
  return (
    <div className="main-menu">
      <div className="logo">🧠</div>
      <h1 className="title gradient-text">BRAINBAYAN</h1>
      <p className="subtitle">Learn. Play. Challenge. Help Your Community.</p>
      
      <div className="menu-buttons">
        <button className="menu-btn" onClick={() => setScreen('categories')}>
          🎮 PLAY QUIZ
        </button>
        
        <button className="menu-btn" onClick={() => setScreen('leaderboard')}>
          🏆 LEADERBOARD
        </button>
        
        <button className="menu-btn" onClick={() => setScreen('achievements')}>
          🎖️ MY ACHIEVEMENTS
        </button>
        
        <button className="menu-btn" onClick={() => setScreen('profile')}>
          👤 MY PROFILE
        </button>
      </div>

      <div style={{ marginTop: '40px', fontSize: '1.2rem' }}>
        <div>Level {user.level} · {user.xp} XP</div>
        <div style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
          {user.badges.length} Badges Unlocked
        </div>
      </div>
    </div>
  )
}
