import { motion } from 'framer-motion'

function GameOverScreen({ onRestart }) {
  return (
    <div className="fixed inset-0 w-screen h-screen bg-gradient-to-b from-red-950/95 via-gray-900/95 to-black/95 flex items-center justify-center z-[9999]">
      <div className="text-center px-8">
        <motion.div
          initial={{ scale: 0, rotate: 180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <h1 className="text-9xl font-black text-red-500 mb-6 drop-shadow-2xl">
            GAME OVER
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="text-8xl mb-6">💀</div>
          <p className="text-3xl text-white font-bold mb-4">
            Te Quedaste Sin Vidas
          </p>
          <p className="text-xl text-red-300 mb-8">
            Las trampas del bosque fueron muy peligrosas
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-red-900/30 border-2 border-red-700/50 rounded-2xl p-6 mb-10 max-w-md mx-auto"
        >
          <p className="text-lg text-gray-300 mb-4">
            💡 <strong>Consejo:</strong>
          </p>
          <p className="text-md text-gray-400 mb-4">
            Evita las zonas de peligro para sobrevivir
          </p>
          <div className="flex justify-center gap-6 text-5xl">
            <motion.span
              animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
            >
              🌵
            </motion.span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
            >
              💀
            </motion.span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 }}
        >
          <button
            onClick={onRestart}
            className="px-12 py-5 bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl text-white font-bold text-2xl shadow-2xl hover:scale-110 hover:shadow-red-500/50 transition-all duration-300"
          >
            🔄 Intentar de Nuevo
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8"
        >
          <div className="flex justify-center gap-2 text-4xl">
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              😵
            </motion.span>
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
            >
              💔
            </motion.span>
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
            >
              ⚰️
            </motion.span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default GameOverScreen