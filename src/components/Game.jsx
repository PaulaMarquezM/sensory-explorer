//src/components/Game.jsx
import { useEffect, useRef, useState } from 'react'
import HUD from './HUD.jsx'
import SmellParticles from './SmellParticles.jsx'
import AudioWaves from './AudioWaves.jsx'
import GameOverScreen from './GameOverScreen.jsx' 
import VictoryScreen from './VictoryScreen.jsx' 
import audioManager from '../utils/audioManager.js'
import { useVibration } from '../hooks/useVibration.js'
import { motion } from 'framer-motion'
import FacilitatorInstructions from './FacilitatorInstructions.jsx'
import trapSpikesImage from '../assets/espinas-icono.png';   // <--- ¡NUEVO!
import trapSwampImage from '../assets/pantano-icono.png';     // <--- ¡NUEVO!
import playerImage from '../assets/player-icon.png';         // <--- ¡NUEVO!
import treasureImage from '../assets/treasure-icon.png';     // <--- ¡NUEVO!
import mapBackgroundImage from '../assets/mapa-bosque-textura.png';

const ENABLE_EDUCATIONAL_POPUPS = false;
const ENABLE_SMELL_PARTICLES = false;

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
  const [gameWon, setGameWon] = useState(null)
  const [audioEnabled, setAudioEnabled] = useState(false)
  const [showEducationalPopup, setShowEducationalPopup] = useState(null)
  const [health, setHealth] = useState(3)
  const [screenShake, setScreenShake] = useState(false)
  const keysPressed = useRef({})
  const[facilitatorMessage, setFacilitatorMessage] = useState(null)
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const playerImg = useRef(new Image());
  const treasureImg = useRef(new Image());
  const spikeTrapImg = useRef(new Image());
  const swampTrapImg = useRef(new Image());
  const mapBgImg = useRef(new Image());

  useEffect(() => {
    let loadedCount = 0;
    const totalImages = 5; // player, treasure, spike, swamp, mapBg

    const onImageLoad = () => {
      loadedCount++;
      if (loadedCount === totalImages) {
        setImagesLoaded(true);
      }
    };

    playerImg.current.src = playerImage;
    playerImg.current.onload = onImageLoad;
    playerImg.current.onerror = () => console.error("Error loading player image");

    treasureImg.current.src = treasureImage;
    treasureImg.current.onload = onImageLoad;
    treasureImg.current.onerror = () => console.error("Error loading treasure image");

    spikeTrapImg.current.src = trapSpikesImage;
    spikeTrapImg.current.onload = onImageLoad;
    spikeTrapImg.current.onerror = () => console.error("Error loading spike trap image");

    swampTrapImg.current.src = trapSwampImage;
    swampTrapImg.current.onload = onImageLoad;
    swampTrapImg.current.onerror = () => console.error("Error loading swamp trap image");

    mapBgImg.current.src = mapBackgroundImage;
    mapBgImg.current.onload = onImageLoad;
    mapBgImg.current.onerror = () => console.error("Error loading map background image");

  }, []);


  // Activar audio con click del usuario
  const enableAudio = async () => {
    await audioManager.init()
    setAudioEnabled(true)
  }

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
        traps.forEach(trap => {
          const distToTrap = Math.sqrt(
            Math.pow(newX - trap.x, 2) + Math.pow(newY - trap.y, 2)
          )
          
          // SONIDO DE ADVERTENCIA cuando estás cerca (50-100px)
          if (distToTrap > 50 && distToTrap < 100) {
            const intensity = 1 - ((distToTrap - 50) / 50)
            if (Math.random() > 0.95) {
              audioManager.playWarningSound(intensity)
            }
          }
          
          // COLISIÓN directa con trampa
          if (distToTrap < 40) {
            if (!trap.activated) {
              trap.activated = true
              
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
                if (ENABLE_EDUCATIONAL_POPUPS) setShowEducationalPopup('dolor')
                setFacilitatorMessage({
                  type: 'touch',
                  message: '¡Cuidado! Has activado una trampa de espinas. Tus receptores táctiles están enviando señales de dolor al cerebro para alertarte del daño.'
                })
              } else if (trap.type === 'pantano') {
                setHealth(h => {
                  const newHealth = Math.max(0, h - 1)
                  if (newHealth === 0) {
                    setTimeout(() => setGameWon('lost'), 100)
                  }
                  return newHealth
                })
                audioManager.playDangerSound()
                if (ENABLE_EDUCATIONAL_POPUPS) setShowEducationalPopup('olfato')
                setFacilitatorMessage({
                  type: 'smell',
                  message: '¡Alerta! Has entrado en un pantano peligroso. Tu sistema olfativo detecta un aroma nauseabundo que te advierte del riesgo.'
                });
              }
              
              setTimeout(() => {
                trap.activated = false
                setFacilitatorMessage(null)
              }, 2000)
            }
          }
        })

        return { x: newX, y: newY }
      })
    }, 1000 / 60)

    return () => clearInterval(gameLoop)
  }, [gameWon, traps])

  // Calcular distancia y actualizar audio
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imagesLoaded) return; // No dibujar hasta que todo esté cargado
    const ctx = canvas.getContext('2d');
    
    // 1. Dibujar fondo del mapa
    const pattern = ctx.createPattern(mapBgImg.current, 'repeat');
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Dibujar trampas con imágenes
    traps.forEach(trap => {
        let trapImage;
        if (trap.type === 'espinas') {
          trapImage = spikeTrapImg.current;
        } else if (trap.type === 'pantano') {
          trapImage = swampTrapImg.current;
        }
        if (trapImage) {
            const size = 50;
            ctx.drawImage(trapImage, trap.x - size / 2, trap.y - size / 2, size, size);
        }
    });

    // 3. Dibujar resplandor del tesoro
    const gradient = ctx.createRadialGradient(
      treasurePos.x, treasurePos.y, 10,
      treasurePos.x, treasurePos.y, 30
    );
    gradient.addColorStop(0, '#ffd700');
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(treasurePos.x - 30, treasurePos.y - 30, 60, 60);
    
    // 4. Dibujar tesoro con imagen
    const treasureSize = 40;
    ctx.drawImage(treasureImg.current, treasurePos.x - treasureSize / 2, treasurePos.y - treasureSize / 2, treasureSize, treasureSize);

    // 5. Dibujar jugador con imagen
    const playerSize = 30;
    ctx.drawImage(playerImg.current, playerPos.x - playerSize / 2, playerPos.y - playerSize / 2, playerSize, playerSize);

  }, [playerPos, treasurePos, traps, imagesLoaded]);

  

  return (
    // Contenedor principal que organiza el juego y el panel de instrucciones en dos columnas
    <div className="w-full min-h-screen flex flex-col lg:flex-row items-center justify-center p-4 gap-6">

      {/* --- COLUMNA IZQUIERDA: ÁREA DE JUEGO --- */}
      <div className="flex flex-col items-center justify-center gap-4">
        
        {/* SECCIÓN SUPERIOR: Vidas y HUD */}
        <div className="w-full max-w-4xl flex flex-col items-center gap-4">
          <div className="flex items-center gap-3 bg-gray-800/90 px-6 py-3 rounded-lg border-2 border-red-500/50 shadow-lg">
            <span className="text-lg font-bold text-white">❤️ VIDAS:</span>
            <div className="flex gap-2">
              {[...Array(3)].map((_, i) => (
                <span 
                  key={i} 
                  className={`text-3xl transition-all duration-300 ${i < health ? 'opacity-100' : 'opacity-20 grayscale'}`}
                >
                  {i < health ? '❤️' : '🖤'}
                </span>
              ))}
            </div>
            {health === 1 && (
              <span className="text-yellow-400 text-sm font-bold ml-2 animate-pulse">
                ⚠️ ¡CUIDADO!
              </span>
            )}
          </div>
          <HUD 
            distance={distance} 
            playerPos={playerPos} 
            treasurePos={treasurePos}
          />
        </div>
        
        {/* SECCIÓN CENTRAL: Canvas y capas superpuestas */}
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
          
          {ENABLE_SMELL_PARTICLES && (
            <SmellParticles 
            treasurePos={treasurePos}
            playerPos={playerPos}
            canvasWidth={800}
            canvasHeight={600}
          />
          )}
          
          
          <AudioWaves 
            treasurePos={treasurePos}
            distance={distance}
            canvasWidth={800}
            canvasHeight={600}
          />

          {!audioEnabled && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-black/70 rounded-lg z-40"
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

          {showEducationalPopup && !gameWon && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-lg p-8 z-40"
              onClick={() => {
                  setShowEducationalPopup(null);
                  setFacilitatorMessage(null); // También oculta el mensaje del facilitador
              }}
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
                  onClick={() => {
                    setShowEducationalPopup(null);
                    setFacilitatorMessage(null); // También oculta el mensaje del facilitador
                  }}
                  className="mt-4 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded text-white"
                >
                  Continuar
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* SECCIÓN INFERIOR: Botón de Salir */}
        <button
          onClick={onExit}
          className="btn-danger"
        >
          🚪 Salir al Menú
        </button>
      </div>

      {/* --- COLUMNA DERECHA: PANEL DEL FACILITADOR --- */}
      <div className="w-full lg:w-auto lg:h-[800px]">
        <FacilitatorInstructions instruction={facilitatorMessage} />
      </div>

      {/* --- CAPA SUPERPUESTA GLOBAL: Popups de Victoria o Game Over --- */}
      {gameWon && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/95 backdrop-blur-sm z-50"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl border-4 border-yellow-500 shadow-2xl max-w-lg mx-4"
          >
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
            ) : gameWon === 'lost' ? (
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
            ) : null}
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Game