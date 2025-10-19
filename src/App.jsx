import { useState } from 'react'
import Game from './components/Game'
import MainMenu from './components/MainMenu'

function App() {
  const [gameStarted, setGameStarted] = useState(false)

  return (
    <div className="w-screen h-screen bg-gradient-to-b from-gray-900 via-forest-dark to-black">
      {!gameStarted ? (
        <MainMenu onStart={() => setGameStarted(true)} />
      ) : (
        <Game onExit={() => setGameStarted(false)} />
      )}
    </div>
  )
}

export default App