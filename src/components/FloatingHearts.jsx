import { useEffect, useState } from 'react'
import './FloatingHearts.css'

const heartEmojis = ['💕', '💖', '💗', '💝', '💘', '❤️', '💓', '💞', '🌹', '✨']

function FloatingHearts({ count = 20 }) {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const newHearts = Array.from({ length: count }, (_, i) => ({
      id: i,
      emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
      left: Math.random() * 100,
      animationDuration: 4 + Math.random() * 8,
      animationDelay: Math.random() * 5,
      size: 14 + Math.random() * 28,
      opacity: 0.3 + Math.random() * 0.7,
    }))
    setHearts(newHearts)
  }, [count])

  return (
    <div className="floating-hearts">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart"
          style={{
            left: `${heart.left}%`,
            animationDuration: `${heart.animationDuration}s`,
            animationDelay: `${heart.animationDelay}s`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
          }}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  )
}

export default FloatingHearts
