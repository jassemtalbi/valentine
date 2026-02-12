import { useEffect, useState } from 'react'
import './Celebration.css'

function Celebration() {
  const [confetti, setConfetti] = useState([])
  const [showText, setShowText] = useState(false)

  useEffect(() => {
    const colors = ['#ff3366', '#ff6b9d', '#ffa5c0', '#ff1744', '#ff4081', '#f50057', '#ffcdd2', '#fff', '#ffd700', '#ff69b4']
    const shapes = ['circle', 'square', 'heart']

    const pieces = Array.from({ length: 150 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      size: 6 + Math.random() * 12,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      rotation: Math.random() * 720,
      drift: -100 + Math.random() * 200,
    }))

    setConfetti(pieces)
    setTimeout(() => setShowText(true), 500)
  }, [])

  return (
    <div className="celebration">
      <div className="confetti-container">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className={`confetti-piece ${piece.shape}`}
            style={{
              left: `${piece.left}%`,
              backgroundColor: piece.shape !== 'heart' ? piece.color : 'transparent',
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`,
              '--rotation': `${piece.rotation}deg`,
              '--drift': `${piece.drift}px`,
              '--color': piece.color,
            }}
          />
        ))}
      </div>

      {showText && (
        <div className="celebration-text">
          <div className="big-heart-burst">💖</div>
          <h1 className="yay-text">Yaaay!</h1>
          <p className="celebration-subtitle">Yaya said YES! 🎉</p>
          <div className="heart-explosion">
            {'💕💖💗💝💘❤️💓💞'.split('').filter(c => c.trim()).map((h, i) => (
              <span key={i} className="exploding-heart" style={{ '--i': i }}>
                {h}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Celebration
