import { useState, useRef } from 'react'
import './ValentineQuestion.css'

const noMessages = [
  'No 😢',
  'Are you sure? 🥺',
  'Really sure? 😭',
  'Think again! 💔',
  'Last chance! 😿',
  'Surely not?! 🥹',
  'You\'re breaking my heart 💔',
  'I\'m gonna cry... 😢',
  'Pweaseee Yaya 🥺👉👈',
  'Don\'t do this to me Yaya 😩',
  'PLEASE Yaya! 😭💕',
  'I\'ll be sad forever without you Yaya 😞',
]

const bearImages = [
  '🧸',
  '🥺🧸',
  '😢🧸',
  '😭🧸',
  '💔🧸',
  '😿🧸',
  '🥹🧸',
  '😩🧸',
  '😢💔🧸',
  '😭💔🧸',
  '🥺💕🧸',
  '😭😭🧸',
]

function ValentineQuestion({ onAccept }) {
  const [noCount, setNoCount] = useState(0)
  const [yesScale, setYesScale] = useState(1)
  const noButtonRef = useRef(null)

  const handleNo = () => {
    setNoCount((prev) => Math.min(prev + 1, noMessages.length - 1))
    setYesScale((prev) => prev + 0.3)
  }

  const getNoButtonStyle = () => {
    if (noCount >= 3) {
      return {
        fontSize: `${Math.max(10, 16 - noCount)}px`,
        padding: `${Math.max(4, 12 - noCount)}px ${Math.max(8, 24 - noCount)}px`,
        opacity: Math.max(0.4, 1 - noCount * 0.08),
      }
    }
    return {}
  }

  return (
    <div className="valentine-container">
      <div className="bear-emoji animate-bounce">
        {bearImages[noCount]}
      </div>

      <h1 className="title">
        <span className="title-name">Hey Yaya 💕</span>
        <span className="title-line">Will You Be</span>
        <span className="title-valentine">My Valentine?</span>
      </h1>

      <p className="subtitle">
        {noCount === 0
          ? 'Every love story is beautiful, but ours is my favorite, Yaya 💕'
          : noMessages[noCount]}
      </p>

      <div className="buttons">
        <button
          className="btn btn-yes pulse-glow"
          style={{ transform: `scale(${yesScale})` }}
          onClick={onAccept}
        >
          Yes! 💖
        </button>
        <button
          ref={noButtonRef}
          className="btn btn-no"
          style={getNoButtonStyle()}
          onClick={handleNo}
        >
          {noCount === 0 ? 'No 😢' : noMessages[noCount]}
        </button>
      </div>

      <div className="sparkle-row">
        {'✨💫⭐💫✨'.split('').map((s, i) => (
          <span key={i} className="sparkle" style={{ animationDelay: `${i * 0.2}s` }}>
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

export default ValentineQuestion
