// src/components/MainMenu.jsx

import { motion } from 'framer-motion'
// Asegúrate de que la ruta sea correcta según tu estructura de archivos
import audioManager from '../utils/audioManager.js' 

function MainMenu({ onStart }) {
  const handleStart = async () => {
    await audioManager.init()
    onStart()
  }

  return (
    // Este div principal centra todo en la pantalla
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      
      {/* ESTE ES EL CAMBIO PRINCIPAL: El contenedor que crea el efecto de "tarjeta" */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        // Clases nuevas para el fondo, borde y sombra
        className="text-center bg-black/40 backdrop-blur-sm p-8 md:p-12 rounded-2xl border border-white/10 shadow-2xl max-w-2xl" 
      >
        <motion.h1 
          className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600 bg-clip-text text-transparent"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          🌲 Explorador Sensorial 🌲
        </motion.h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-8">
          Una aventura multisensorial en el corazón de un bosque misterioso.
        </p>

        <div className="flex items-center justify-center gap-4 md:gap-8 text-gray-400 mb-10">
          <span className="flex items-center gap-2 text-sm md:text-base">
            <span className="text-2xl">🎧</span> Audición
          </span>
          <span className="flex items-center gap-2 text-sm md:text-base">
            <span className="text-2xl">👃</span> Olfato
          </span>
          <span className="flex items-center gap-2 text-sm md:text-base">
            <span className="text-2xl">✋</span> Tacto
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStart}
          className="px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg text-white font-bold text-xl shadow-lg hover:shadow-green-500/50 transition-all"
        >
          🎮 Comenzar Aventura
        </motion.button>

        <div className="mt-8 text-sm text-gray-500">
           {/* Pequeña mejora visual para las teclas */}
          <p>Usa las teclas <kbd className="px-2 py-1 text-xs font-semibold text-gray-300 bg-gray-700 border border-gray-600 rounded-md">↑</kbd> <kbd className="px-2 py-1 text-xs font-semibold text-gray-300 bg-gray-700 border border-gray-600 rounded-md">↓</kbd> <kbd className="px-2 py-1 text-xs font-semibold text-gray-300 bg-gray-700 border border-gray-600 rounded-md">←</kbd> <kbd className="px-2 py-1 text-xs font-semibold text-gray-300 bg-gray-700 border border-gray-600 rounded-md">→</kbd> para moverte</p>
          <p className="text-xs mt-2 text-yellow-400/80">
            🔊 El audio se activará al iniciar
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default MainMenu