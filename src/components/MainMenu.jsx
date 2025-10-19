import { motion } from 'framer-motion'
import audioManager from '../utils/audioManager'

function MainMenu({ onStart }) {
  const handleStart = async () => {
    // Iniciar audio con el click del usuario (requerido por navegadores)
    await audioManager.init()
    onStart()
  }

  return (
    <div className="flex items-center justify-center h-full">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.h1 
          className="text-6xl font-bold mb-4 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600 bg-clip-text text-transparent"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🌲 Explorador Sensorial 🌲
        </motion.h1>
        
        <p className="text-xl text-gray-300 mb-8">
          Aventura Multisensorial en el Bosque Misterioso
        </p>

        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-center gap-4 text-gray-400">
            <span className="flex items-center gap-2">
              <span className="text-2xl">🎧</span> Audición
            </span>
            <span className="flex items-center gap-2">
              <span className="text-2xl">👃</span> Olfato
            </span>
            <span className="flex items-center gap-2">
              <span className="text-2xl">✋</span> Tacto
            </span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStart}
          className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg text-white font-bold text-xl shadow-lg hover:shadow-green-500/50 transition-all"
        >
          🎮 Comenzar Aventura
        </motion.button>

        <div className="mt-8 text-sm text-gray-500">
          <p>Usa las teclas ⬆️ ⬇️ ⬅️ ➡️ para moverte</p>
          <p className="text-xs mt-2 text-yellow-400">
            🔊 El audio se activará al iniciar
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default MainMenu