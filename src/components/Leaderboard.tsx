import { useState, useEffect } from 'react'
import { User } from '../types'
import { loadLeaderboard } from '../utils/database'

interface LeaderboardProps {
  onBack: () => void
  currentUser: User
}

export default function Leaderboard({ onBack, currentUser }: LeaderboardProps) {
  const [leaderboardData, setLeaderboardData] = useState<any[]>([])

  useEffect(() => {
    setLeaderboardData(loadLeaderboard())
  }, [currentUser.xp])

  const getMedal = (rank: number) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return `#${rank}`
  }

  return (
    <div>
      <button className="back-btn" onClick={onBack}>← Back to Menu</button>
      
      <div className="header">
        <h1 className="header-title">🏆 Leaderboard</h1>
      </div>

      <div className="card">
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Player</th>
              <th style={{ textAlign: 'right' }}>XP</th>
            </tr>
          </thead>
          <tbody>
            {leaderboardData.map(entry => (
              <tr 
                key={entry.rank}
                style={{
                  background: entry.player === currentUser.name ? 'rgba(251, 191, 36, 0.2)' : undefined,
                  fontWeight: entry.player === currentUser.name ? 'bold' : undefined
                }}
              >
                <td>
                  <span className="rank-medal">{getMedal(entry.rank)}</span>
                </td>
                <td>
                  {entry.player}
                  {entry.player === currentUser.name && ' (You)'}
                </td>
                <td style={{ textAlign: 'right' }}>
                  {entry.xp.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p>Keep playing to climb the leaderboard! 🚀</p>
      </div>
    </div>
  )
}
