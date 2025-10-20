// src/App.jsx

import { useState } from 'react'
import Game from './components/Game.jsx'
import MainMenu from './components/MainMenu.jsx'

import backgroundImage from './assets/fondoMapaTesoro3.PNG' 

function App() {
  const [gameStarted, setGameStarted] = useState(false)

  return (
    <div 
      className="w-screen h-screen bg-black" 
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',       
        backgroundPosition: 'center',   
        backgroundRepeat: 'no-repeat'  
      }}
    >
      {!gameStarted ? (
        <MainMenu onStart={() => setGameStarted(true)} />
      ) : (
        <Game onExit={() => setGameStarted(false)} />
      )}
    </div>
  )
}

export default App