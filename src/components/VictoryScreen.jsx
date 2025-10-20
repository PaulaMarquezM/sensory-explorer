import { motion } from 'framer-motion'

function VictoryScreen({ onRestart }) {
  return (
    <div className="fixed inset-0 w-screen h-screen bg-gradient-to-b from-yellow-900/95 via-green-900/95 to-emerald-900/95 flex items-center justify-center z-[9999]">
      <div className="text-center px-8">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <h1 className="text-9xl font-black text-yellow-300 mb-6 drop-shadow-2xl">
            WINNER
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="text-8xl mb-6">🏆</div>
          <p className="text-3xl text-white font-bold mb-4">
            ¡Tesoro Encontrado!
          </p>
          <p className="text-xl text-yellow-200 mb-8">
            Has completado la aventura sensorial
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-8 mb-10"
        >
          <div className="text-center">
            <div className="text-5xl mb-2">🎧</div>
            <p className="text-sm text-gray-300">Audición</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-2">👃</div>
            <p className="text-sm text-gray-300">Olfato</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-2">✋</div>
            <p className="text-sm text-gray-300">Tacto</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 }}
        >
          <button
            onClick={onRestart}
            className="px-12 py-5 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl text-white font-bold text-2xl shadow-2xl hover:scale-110 hover:shadow-green-500/50 transition-all duration-300"
          >
            🔄 Jugar de Nuevo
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
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.5 }}
            >
              🎉
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.5, delay: 0.2 }}
            >
              ✨
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.5, delay: 0.4 }}
            >
              🎊
            </motion.span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default VictoryScreen