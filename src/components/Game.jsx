import { useEffect, useRef, useState } from 'react'
import HUD from './HUD'
import SmellParticles from './SmellParticles'
import AudioWaves from './AudioWaves'
import audioManager from '../utils/audioManager'
import { useVibration } from '../hooks/useVibration'
import { motion } from 'framer-motion'

function Game({ onExit }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const [playerPos, setPlayerPos] = useState({ x: 400, y: 300 })
  const [treasurePos] = useState({ 
    x: Math.random() * 700 + 50, 
    y: Math.random() * 500 + 50 
  })
  const [traps] = useState([
    { x: 200, y: 150, type: 'pantano' },
    { x: 600, y: 400, type: 'espinas' },
    { x: 350, y: 500, type: 'pantano' }
  ])
  const [distance, setDistance] = useState(0)
  const [gameWon, setGameWon] = useState(false)
  const [audioEnabled, setAudioEnabled] = useState(false)
  const [showEducationalPopup, setShowEducationalPopup] = useState(null)
  const [health, setHealth] = useState(3)
  const [screenShake, setScreenShake] = useState(false)
  const keysPressed = useRef({})

  // Activar audio con click del usuario
  const enableAudio = async () => {
    await audioManager.init()
    setAudioEnabled(true)
  }

  // Activar vibración (solo cerca del tesoro, no todo el tiempo)
  // useVibration(distance) // Comentamos esto por ahora

  // Cleanup de audio
  useEffect(() => {
    return () => {
      audioManager.cleanup()
    }
  }, [])

  // Manejo de teclas
  useEffect(() => {
    const handleKeyDown = (e) => {
      keysPressed.current[e.key] = true
      
      // Activar audio con cualquier tecla también
      if (!audioEnabled) {
        enableAudio()
      }
    }
    
    const handleKeyUp = (e) => {
      keysPressed.current[e.key] = false
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [audioEnabled])

  // Game loop
  useEffect(() => {
    if (gameWon) return

    const gameLoop = setInterval(() => {
      setPlayerPos(prev => {
        let newX = prev.x
        let newY = prev.y
        const speed = 3

        if (keysPressed.current['ArrowUp']) newY -= speed
        if (keysPressed.current['ArrowDown']) newY += speed
        if (keysPressed.current['ArrowLeft']) newX -= speed
        if (keysPressed.current['ArrowRight']) newX += speed

        // Límites del canvas
        newX = Math.max(20, Math.min(780, newX))
        newY = Math.max(20, Math.min(580, newY))

        // Detectar colisión con trampas
        // Detectar colisión con trampas
traps.forEach(trap => {
  const distToTrap = Math.sqrt(
    Math.pow(newX - trap.x, 2) + Math.pow(newY - trap.y, 2)
  )
  
  if (distToTrap < 40) {
    // Marcar trampa como activada para no perder vidas múltiples veces
    if (!trap.activated) {
      trap.activated = true
      
      // Activar efecto de trampa
      setScreenShake(true)
      setTimeout(() => setScreenShake(false), 500)
      
      if (trap.type === 'espinas') {
        setHealth(h => {
          const newHealth = Math.max(0, h - 1)
          if (newHealth === 0) {
            setTimeout(() => setGameWon('lost'), 100)
          }
          return newHealth
        })
        audioManager.playDangerSound()
        setShowEducationalPopup('dolor')
      } else if (trap.type === 'pantano') {
        setHealth(h => {
          const newHealth = Math.max(0, h - 1)
          if (newHealth === 0) {
            setTimeout(() => setGameWon('lost'), 100)
          }
          return newHealth
        })
        audioManager.playDangerSound()
        setShowEducationalPopup('olfato')
      }
      
      // Resetear activación después de un tiempo
      setTimeout(() => {
        trap.activated = false
      }, 2000)
    }
    }
    })

        return { x: newX, y: newY }
      })
    }, 1000 / 60) // 60 FPS

    return () => clearInterval(gameLoop)
  }, [gameWon, traps])

  // Calcular distancia y actualizar audio
  useEffect(() => {
    const dist = Math.sqrt(
      Math.pow(playerPos.x - treasurePos.x, 2) + 
      Math.pow(playerPos.y - treasurePos.y, 2)
    )
    setDistance(dist)

    // Actualizar audio espacial si está habilitado
    if (audioEnabled) {
      audioManager.updateTreasureAudio(dist, playerPos, treasurePos)
    }

    // Vibración cerca del tesoro
    if (dist < 100 && 'vibrate' in navigator) {
      navigator.vibrate(50)
    }

    // Verificar victoria
    if (dist < 30 && !gameWon) {
    setGameWon('won')
    audioManager.playVictorySound()
    navigator.vibrate && navigator.vibrate([200, 100, 200, 100, 200])
    }
  }, [playerPos, treasurePos, gameWon, audioEnabled])

  // Dibujar en canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    // Limpiar canvas
    ctx.fillStyle = '#1a3a1a'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Dibujar cuadrícula
    ctx.strokeStyle = '#2d5016'
    ctx.lineWidth = 1
    for (let i = 0; i < canvas.width; i += 50) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, canvas.height)
      ctx.stroke()
    }
    for (let i = 0; i < canvas.height; i += 50) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(canvas.width, i)
      ctx.stroke()
    }

    // Dibujar trampas
    traps.forEach(trap => {
      if (trap.type === 'espinas') {
        ctx.fillStyle = '#8b0000'
        ctx.beginPath()
        ctx.arc(trap.x, trap.y, 25, 0, Math.PI * 2)
        ctx.fill()
        ctx.font = '30px Arial'
        ctx.fillText('🌵', trap.x - 15, trap.y + 10)
      } else if (trap.type === 'pantano') {
        ctx.fillStyle = '#4b3621'
        ctx.beginPath()
        ctx.arc(trap.x, trap.y, 30, 0, Math.PI * 2)
        ctx.fill()
        ctx.font = '30px Arial'
        ctx.fillText('💀', trap.x - 15, trap.y + 10)
      }
    })

    // Dibujar tesoro con glow
    const gradient = ctx.createRadialGradient(
      treasurePos.x, treasurePos.y, 10,
      treasurePos.x, treasurePos.y, 30
    )
    gradient.addColorStop(0, '#ffd700')
    gradient.addColorStop(1, 'transparent')
    
    ctx.fillStyle = gradient
    ctx.fillRect(treasurePos.x - 30, treasurePos.y - 30, 60, 60)
    
    ctx.fillStyle = '#ffd700'
    ctx.beginPath()
    ctx.arc(treasurePos.x, treasurePos.y, 15, 0, Math.PI * 2)
    ctx.fill()
    
    ctx.font = '24px Arial'
    ctx.fillText('💎', treasurePos.x - 12, treasurePos.y + 8)

    // Dibujar jugador
    ctx.fillStyle = '#00ffff'
    ctx.beginPath()
    ctx.arc(playerPos.x, playerPos.y, 12, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'white'
    ctx.font = '20px Arial'
    ctx.fillText('🚶', playerPos.x - 10, playerPos.y + 7)

  }, [playerPos, treasurePos, traps])

  return (
    <div className="h-full flex flex-col items-center justify-center p-4">
      {/* Vidas */}
      <motion.div 
        className="mb-2 flex items-center gap-2 bg-gray-800/80 px-6 py-3 rounded-lg border border-red-500/50"
        animate={health === 1 ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.5, repeat: health === 1 ? Infinity : 0 }}
        >
        <span className="text-lg font-bold text-white">VIDAS:</span>
        <div className="flex gap-1">
        {[...Array(3)].map((_, i) => (
        <span 
            key={i} 
            className={`text-2xl ${i < health ? '' : 'opacity-20 grayscale'}`}
        >
        {i < health ? '❤️' : '🖤'}
            </span>
        ))}
        </div>
    </motion.div>

      <HUD 
        distance={distance} 
        playerPos={playerPos} 
        treasurePos={treasurePos}
      />
      
      <div 
        ref={containerRef} 
        className={`relative ${screenShake ? 'vibrate' : ''}`}
      >
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="border-4 border-green-600 rounded-lg shadow-2xl"
        />
        
        {/* Partículas de olor */}
        <SmellParticles 
          treasurePos={treasurePos}
          playerPos={playerPos}
          canvasWidth={800}
          canvasHeight={600}
        />
        
        {/* Ondas de audio */}
        <AudioWaves 
          treasurePos={treasurePos}
          distance={distance}
          canvasWidth={800}
          canvasHeight={600}
        />

        {/* Botón activar audio */}
        {!audioEnabled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-black/70 rounded-lg"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={enableAudio}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg text-white font-bold text-xl shadow-lg"
            >
              🔊 Activar Audio
            </motion.button>
          </motion.div>
        )}

        {/* Popup educativo */}
        {showEducationalPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-lg p-8"
            onClick={() => setShowEducationalPopup(null)}
          >
            <div className="bg-gray-800 p-6 rounded-lg max-w-md border-2 border-cyan-500">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                🎓 ¡Descubrimiento!
              </h3>
              {showEducationalPopup === 'dolor' && (
                <div>
                  <p className="text-white mb-2">
                    <strong>Receptores Nociceptivos Activados</strong>
                  </p>
                  <p className="text-gray-300 text-sm">
                    El dolor es una señal de alerta que te indica un daño en tu organismo. 
                    Los nociceptores son receptores especializados que detectan estímulos nocivos.
                  </p>
                </div>
              )}
              {showEducationalPopup === 'olfato' && (
                <div>
                  <p className="text-white mb-2">
                    <strong>Aroma Nauseabundo Detectado</strong>
                  </p>
                  <p className="text-gray-300 text-sm">
                    Tu sistema olfativo te alerta de peligros como gases tóxicos o comida en mal estado.
                    Las células receptoras del olfato se adaptan tras exposición prolongada.
                  </p>
                </div>
              )}
              <button
                onClick={() => setShowEducationalPopup(null)}
                className="mt-4 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded text-white"
              >
                Continuar
              </button>
            </div>
          </motion.div>
        )}
        
        {/* Mensaje de victoria */}
        {/* Mensaje de victoria o derrota */}
{gameWon && (
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    className="absolute inset-0 flex items-center justify-center bg-black/95 rounded-lg backdrop-blur-sm z-50"
  >
    <div className="text-center p-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl border-4 border-yellow-500 shadow-2xl max-w-lg">
      {gameWon === 'won' ? (
        <>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.5, repeat: 3 }}
          >
            <h2 className="text-6xl font-bold text-yellow-400 mb-4 drop-shadow-lg">
              🎉 VICTORIA 🎉
            </h2>
          </motion.div>
          <div className="text-7xl mb-4">🏆</div>
          <p className="text-2xl text-white mb-4 font-semibold">
            ¡Tesoro Encontrado!
          </p>
          <div className="bg-gray-700/50 rounded-lg p-4 mb-6">
            <p className="text-lg text-cyan-400 mb-2">
              Has completado la aventura sensorial
            </p>
            <div className="flex justify-center gap-6 text-2xl">
              <span title="Audición">🎧</span>
              <span title="Olfato">👃</span>
              <span title="Tacto">✋</span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg text-white font-bold text-xl shadow-lg hover:shadow-green-500/50"
          >
            🔄 Jugar de Nuevo
          </motion.button>
        </>
      ) : (
        <>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.5, repeat: 2 }}
          >
            <h2 className="text-6xl font-bold text-red-500 mb-4 drop-shadow-lg">
              💀 GAME OVER 💀
            </h2>
          </motion.div>
          <div className="text-7xl mb-4">😵</div>
          <p className="text-2xl text-white mb-4 font-semibold">
            Te quedaste sin vidas
          </p>
          <div className="bg-gray-700/50 rounded-lg p-4 mb-6">
            <p className="text-lg text-red-400 mb-2">
              Las trampas del bosque fueron demasiado peligrosas
            </p>
            <p className="text-sm text-gray-400">
              💡 Consejo: Evita las zonas de peligro (🌵 y 💀)
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg text-white font-bold text-xl shadow-lg hover:shadow-red-500/50"
          >
            🔄 Intentar de Nuevo
          </motion.button>
        </>
      )}
    </div>
  </motion.div>
)}{/* Mensaje de victoria o derrota */}
{gameWon && (
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    className="absolute inset-0 flex items-center justify-center bg-black/95 rounded-lg backdrop-blur-sm z-50"
  >
    <div className="text-center p-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl border-4 border-yellow-500 shadow-2xl max-w-lg">
      {gameWon === 'won' ? (
        <>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.5, repeat: 3 }}
          >
            <h2 className="text-6xl font-bold text-yellow-400 mb-4 drop-shadow-lg">
              🎉 VICTORIA 🎉
            </h2>
          </motion.div>
          <div className="text-7xl mb-4">🏆</div>
          <p className="text-2xl text-white mb-4 font-semibold">
            ¡Tesoro Encontrado!
          </p>
          <div className="bg-gray-700/50 rounded-lg p-4 mb-6">
            <p className="text-lg text-cyan-400 mb-2">
              Has completado la aventura sensorial
            </p>
            <div className="flex justify-center gap-6 text-2xl">
              <span title="Audición">🎧</span>
              <span title="Olfato">👃</span>
              <span title="Tacto">✋</span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg text-white font-bold text-xl shadow-lg hover:shadow-green-500/50"
          >
            🔄 Jugar de Nuevo
          </motion.button>
        </>
      ) : (
        <>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.5, repeat: 2 }}
          >
            <h2 className="text-6xl font-bold text-red-500 mb-4 drop-shadow-lg">
              💀 GAME OVER 💀
            </h2>
          </motion.div>
          <div className="text-7xl mb-4">😵</div>
          <p className="text-2xl text-white mb-4 font-semibold">
            Te quedaste sin vidas
          </p>
          <div className="bg-gray-700/50 rounded-lg p-4 mb-6">
            <p className="text-lg text-red-400 mb-2">
              Las trampas del bosque fueron demasiado peligrosas
            </p>
            <p className="text-sm text-gray-400">
              💡 Consejo: Evita las zonas de peligro (🌵 y 💀)
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg text-white font-bold text-xl shadow-lg hover:shadow-red-500/50"
          >
            🔄 Intentar de Nuevo
          </motion.button>
        </>
      )}
    </div>
  </motion.div>
)}
      </div>

      <button
        onClick={onExit}
        className="mt-4 btn-danger"
      >
        🚪 Salir
      </button>
    </div>
  )
}

export default Game