import { useState } from 'react'

interface WelcomeScreenProps {
  onSubmit: (name: string) => void
}

export default function WelcomeScreen({ onSubmit }: WelcomeScreenProps) {
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim().length > 0) {
      onSubmit(name.trim())
    }
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '20px'
    }}>
      <div style={{
        textAlign: 'center',
        maxWidth: '500px',
        animation: 'fadeIn 0.8s ease-out'
      }}>
        <div style={{ fontSize: '6rem', marginBottom: '20px' }} className="pulse">
          🧠
        </div>
        
        <h1 style={{ 
          fontSize: '3.5rem', 
          fontWeight: 'bold',
          marginBottom: '15px',
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          BRAINBAYAN
        </h1>
        
        <p style={{ 
          fontSize: '1.3rem', 
          color: 'var(--text-muted)',
          marginBottom: '50px'
        }}>
          Learn. Play. Challenge. Help Your Community.
        </p>

        <div className="card" style={{ padding: '40px' }}>
          <h2 style={{ marginBottom: '30px', fontSize: '1.8rem' }}>
            Welcome to BrainBayan! 👋
          </h2>
          
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '25px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '10px',
                fontSize: '1.2rem',
                fontWeight: '600'
              }}>
                What should we call you?
              </label>
              
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                maxLength={20}
                autoFocus
                style={{
                  width: '100%',
                  padding: '15px 20px',
                  fontSize: '1.1rem',
                  borderRadius: '10px',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  color: 'white',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--primary)'
                  e.target.style.background = 'rgba(124, 58, 237, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'
                  e.target.style.background = 'rgba(255, 255, 255, 0.05)'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={name.trim().length === 0}
              style={{
                width: '100%',
                padding: '18px',
                fontSize: '1.3rem',
                fontWeight: 'bold',
                borderRadius: '12px',
                background: name.trim().length > 0 
                  ? 'linear-gradient(135deg, var(--primary), var(--secondary))'
                  : 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                border: 'none',
                cursor: name.trim().length > 0 ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s ease',
                opacity: name.trim().length > 0 ? 1 : 0.5
              }}
            >
              🚀 Start Playing!
            </button>
          </form>

          <p style={{ 
            marginTop: '20px',
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            fontStyle: 'italic'
          }}>
            Your name will appear on the leaderboard!
          </p>
        </div>
      </div>
    </div>
  )
}
