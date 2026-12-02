import { useEffect, useState } from 'react'

interface AchievementPopupProps {
  badge: string
  onClose: () => void
}

export default function AchievementPopup({ badge, onClose }: AchievementPopupProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    setTimeout(() => setShow(true), 100)
    const timer = setTimeout(() => {
      setShow(false)
      setTimeout(onClose, 500)
    }, 4000)
    
    return () => clearTimeout(timer)
  }, [onClose])

  const getBadgeInfo = (badgeName: string) => {
    const badges: { [key: string]: { icon: string; title: string; color: string } } = {
      'First Brain Boost': { icon: '🌟', title: 'First Brain Boost', color: '#FBBF24' },
      'Quiz Streak': { icon: '🔥', title: 'Quiz Streak', color: '#EF4444' },
      'Eco Mind': { icon: '🌱', title: 'Eco Mind', color: '#10B981' },
      'Proud Pinoy': { icon: '🇵🇭', title: 'Proud Pinoy', color: '#3B82F6' },
      'Perfect Score': { icon: '💯', title: 'Perfect Score', color: '#8B5CF6' },
      'THE GOD': { icon: '👑', title: 'THE GOD', color: '#FFD700' },
      'Category Master': { icon: '🏆', title: 'Category Master', color: '#F59E0B' }
    }
    
    return badges[badgeName] || { icon: '🎖️', title: badgeName, color: '#FBBF24' }
  }

  const info = getBadgeInfo(badge)

  return (
    <div
      style={{
        position: 'fixed',
        top: show ? '20px' : '-200px',
        right: '20px',
        background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
        border: `3px solid ${info.color}`,
        borderRadius: '20px',
        padding: '25px 30px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
        zIndex: 9999,
        transition: 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        minWidth: '300px',
        animation: show ? 'pulse 1s ease-in-out 2' : undefined
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '10px' }}>{info.icon}</div>
        <div style={{ 
          fontSize: '1.3rem', 
          fontWeight: 'bold',
          marginBottom: '5px',
          color: info.color
        }}>
          🎉 ACHIEVEMENT UNLOCKED!
        </div>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          {info.title}
        </div>
      </div>
    </div>
  )
}
