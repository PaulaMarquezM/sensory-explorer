// src/components/FacilitatorInstructions.jsx
import { motion, AnimatePresence } from 'framer-motion';

function FacilitatorInstructions({ instruction }) {
  const { type, message } = instruction || {};

  const panelColor = type === 'smell' ? 'border-indigo-500' : 'border-purple-500';
  const icon = type === 'smell' ? '👃' : type === 'touch' ? '✋' : 'ℹ️';
  const title = type === 'smell' ? 'OLFATO' : type === 'touch' ? 'TACTO' : 'INSTRUCCIÓN';
  const textColor = type === 'smell' ? 'text-indigo-300' : type === 'touch' ? 'text-purple-300' : 'text-gray-300';

  return (
    // Contenedor principal del panel lateral
    <div className="w-full lg:w-80 h-full bg-gray-800/80 backdrop-blur-sm rounded-lg p-4 border border-gray-700 shadow-lg flex flex-col">
      <h2 className="text-2xl font-bold text-center mb-4 text-white border-b-2 border-gray-600 pb-2">
        Panel del Facilitador
      </h2>

      <div className="flex-grow flex items-center justify-center">
        <AnimatePresence mode="wait">
          {message ? (
            <motion.div
              key={message} // La key asegura que la animación se dispare en cada nuevo mensaje
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={`w-full text-center p-4 rounded-lg border-2 ${panelColor} bg-black/30`}
            >
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="text-4xl">{icon}</span>
                <h3 className={`text-xl font-bold ${textColor}`}>{title}</h3>
              </div>
              <p className="text-white text-lg font-medium">
                {message}
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-gray-500"
            >
              <p className="text-5xl mb-2">🕹️</p>
              <p>Esperando acciones del jugador...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default FacilitatorInstructions;