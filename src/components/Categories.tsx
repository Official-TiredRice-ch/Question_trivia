import { User } from '../types'
import brainIcon from '../assets/brain-svgrepo-com.svg?url'

interface CategoriesProps {
  onSelectCategory: (category: string) => void
  onBack: () => void
  user: User
}

export default function Categories({ onSelectCategory, onBack, user }: CategoriesProps) {
  const categories = [
    { name: 'Philippine Culture', icon: '🇵🇭', color: '#EF4444', desc: 'History, traditions, and heritage' },
    { name: 'Environment', icon: '🌱', color: '#10B981', desc: 'Conservation and sustainability' },
    { name: 'Safety & Disaster', icon: '🚨', color: '#F59E0B', desc: 'Emergency preparedness' },
    { name: 'Science', icon: '🔬', color: '#3B82F6', desc: 'Biology, physics, and chemistry' },
    { name: 'Technology', icon: '💻', color: '#8B5CF6', desc: 'Digital literacy and programming' },
    { name: 'Community', icon: '🤝', color: '#EC4899', desc: 'Civic responsibility' },
    { name: 'Fun Trivia', icon: '🎯', color: '#14B8A6', desc: 'Random interesting facts' }
  ]

  const isCategoryCompleted = (category: string) => {
    return user.completedCategories.includes(category)
  }

  const allCategoriesCompleted = categories.every(cat => isCategoryCompleted(cat.name))

  return (
    <div>
      <button className="back-btn" onClick={onBack}>← Back to Menu</button>
      
      <div className="header">
        <h1 className="header-title">Choose a Category</h1>
        {allCategoriesCompleted && user.unlockedHidden && (
          <div style={{
            background: 'linear-gradient(135deg, #FFD700, #FFA500)',
            padding: '10px 20px',
            borderRadius: '10px',
            fontWeight: 'bold',
            color: '#000',
            animation: 'pulse 2s infinite'
          }}>
            🔓 HIDDEN CATEGORY UNLOCKED!
          </div>
        )}
      </div>

      <div className="categories-grid">
        {categories.map(cat => {
          const isCompleted = isCategoryCompleted(cat.name)
          const isDisabled = isCompleted && !allCategoriesCompleted
          
          return (
            <div
              key={cat.name}
              className="category-card"
              onClick={() => !isDisabled && onSelectCategory(cat.name)}
              style={{ 
                borderColor: cat.color,
                opacity: isDisabled ? 0.5 : 1,
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                position: 'relative'
              }}
            >
              {isCompleted && (
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: 'var(--success)',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem'
                }}>
                  ✓
                </div>
              )}
              <div className="category-icon">{cat.icon}</div>
              <div className="category-name" style={{ color: cat.color }}>
                {cat.name}
              </div>
              <div className="category-info">{cat.desc}</div>
              <div className="category-info" style={{ marginTop: '10px', fontWeight: 'bold' }}>
                3 Random Questions
              </div>
              {isDisabled && (
                <div style={{ marginTop: '10px', color: 'var(--accent)', fontWeight: 'bold' }}>
                  🔒 Complete all categories to replay
                </div>
              )}
            </div>
          )
        })}

        {/* HIDDEN CATEGORY */}
        {user.unlockedHidden && (
          <div
            className="category-card"
            onClick={() => onSelectCategory('Hidden - Ultimate Challenge')}
            style={{ 
              borderColor: '#FFD700',
              background: 'linear-gradient(135deg, #1E293B 0%, #4B0082 100%)',
              animation: 'pulse 3s infinite'
            }}
          >
            <div className="category-icon">
              <img 
                src={brainIcon} 
                alt="Brain" 
                style={{ 
                  width: '60px', 
                  height: '60px', 
                  filter: 'drop-shadow(0 0 10px #FFD700)'
                }} 
              />
            </div>
            <div className="category-name" style={{ color: '#FFD700' }}>
              ULTIMATE CHALLENGE
            </div>
            <div className="category-info" style={{ color: '#FFD700' }}>
              Only the best can enter!
            </div>
            <div className="category-info" style={{ marginTop: '10px', fontWeight: 'bold', color: '#FFD700' }}>
              50 Ultimate Questions
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
