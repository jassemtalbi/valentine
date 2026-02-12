import { useState } from 'react'
import FloatingHearts from './components/FloatingHearts'
import ValentineQuestion from './components/ValentineQuestion'
import Celebration from './components/Celebration'
import LoveLetter from './components/LoveLetter'
import './App.css'

function App() {
  const [accepted, setAccepted] = useState(false)
  const [showLetter, setShowLetter] = useState(false)

  const handleAccept = () => {
    setAccepted(true)
    setTimeout(() => setShowLetter(true), 2500)
  }

  return (
    <div className="app">
      <FloatingHearts count={accepted ? 60 : 20} />
      {!accepted ? (
        <ValentineQuestion onAccept={handleAccept} />
      ) : (
        <>
          <Celebration />
          {showLetter && <LoveLetter />}
        </>
      )}
    </div>
  )
}

export default App
