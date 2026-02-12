import { useState } from 'react'
import './LoveLetter.css'

function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="love-letter-overlay">
      <div className={`love-letter ${isOpen ? 'open' : ''}`}>
        {!isOpen ? (
          <div className="envelope" onClick={() => setIsOpen(true)}>
            <div className="envelope-body">
              <div className="envelope-flap" />
              <div className="envelope-content">
                <span className="envelope-heart">💌</span>
                <p className="tap-text">Tap to open</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="letter-content">
            <div className="letter-header">
              <span className="letter-rose">🌹</span>
              <h2 className="letter-title">My Dearest Yaya</h2>
              <span className="letter-rose">🌹</span>
            </div>

            <div className="letter-body">
              <p className="letter-line" style={{ animationDelay: '0.2s' }}>
                From the moment I met you, my world became
                more colorful, more beautiful, and full of love.
              </p>
              <p className="letter-line" style={{ animationDelay: '0.5s' }}>
                Every day with you is a gift I never want to stop
                unwrapping. You make my heart skip a beat, my
                smile a little wider, and my life infinitely better.
              </p>
              <p className="letter-line" style={{ animationDelay: '0.8s' }}>
                I promise to love you more with each passing day,
                to make you laugh, to hold your hand through
                every storm, and to cherish every moment together.
              </p>
              <p className="letter-line signature" style={{ animationDelay: '1.1s' }}>
                Forever & Always Yours 💕
              </p>
            </div>

            <div className="letter-footer">
              <div className="letter-hearts">
                {'💝💖💗💕💘'.split('').filter(c => c.trim()).map((h, i) => (
                  <span
                    key={i}
                    className="footer-heart"
                    style={{ animationDelay: `${1.4 + i * 0.15}s` }}
                  >
                    {h}
                  </span>
                ))}
              </div>
              <p className="happy-valentine" style={{ animationDelay: '1.8s' }}>
                Happy Valentine's Day, Yaya! 🌹
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LoveLetter
