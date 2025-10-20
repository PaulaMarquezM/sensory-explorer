// src/components/HUD.jsx

function HUD({ distance, playerPos, treasurePos }) {
  // La lógica para calcular los porcentajes se queda igual
  const audioLevel = Math.max(0, 100 - (distance / 5));
  const smellLevel = Math.max(0, 100 - (distance / 4));
  const touchLevel = Math.max(0, 100 - (distance / 6));

  return (
    <div className="w-full max-w-4xl mb-4 grid grid-cols-3 gap-4">
      {/* --- Panel Auditivo --- */}
      <div className="sensor-panel">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">🎧</span>
          <span className="font-bold text-white">AUDITIVO</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill bg-gradient-to-r from-green-400 to-green-600" 
            style={{ width: `${audioLevel}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">{Math.round(audioLevel)}% intensidad</p>
      </div>

      {/* --- Panel Olfato --- */}
      <div className="sensor-panel">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">👃</span>
          <span className="font-bold text-white">OLFATO</span>
        </div>
        <div className="progress-bar">
          <div 
            // --- CAMBIO ---
            // Reemplazamos 'bg-sense-smell' por el mismo degradado verde
            className="progress-fill bg-gradient-to-r from-green-400 to-green-600" 
            style={{ width: `${smellLevel}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">{Math.round(smellLevel)}% aroma</p>
      </div>

      {/* --- Panel Tacto --- */}
      <div className="sensor-panel">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">✋</span>
          <span className="font-bold text-white">TACTO</span>
        </div>
        <div className="progress-bar">
          <div 
            // --- CAMBIO ---
            // Reemplazamos 'bg-sense-touch' por el mismo degradado verde
            className="progress-fill bg-gradient-to-r from-green-400 to-green-600" 
            style={{ width: `${touchLevel}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">{Math.round(touchLevel)}% sensación</p>
      </div>
    </div>
  )
}

export default HUD;