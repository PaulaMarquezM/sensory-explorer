function HUD({ distance, playerPos, treasurePos }) {
  const audioLevel = Math.max(0, 100 - (distance / 5))
  const smellLevel = Math.max(0, 100 - (distance / 4))
  const touchLevel = Math.max(0, 100 - (distance / 6))

  return (
    <div className="w-full max-w-4xl mb-4 grid grid-cols-3 gap-4">
      {/* Audio */}
      <div className="sensor-panel">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">🎧</span>
          <span className="font-bold text-sense-audio">AUDITIVO</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill bg-sense-audio" 
            style={{ width: `${audioLevel}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">{Math.round(audioLevel)}% intensidad</p>
      </div>

      {/* Olfato */}
      <div className="sensor-panel">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">👃</span>
          <span className="font-bold text-sense-smell">OLFATO</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill bg-sense-smell" 
            style={{ width: `${smellLevel}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">{Math.round(smellLevel)}% aroma</p>
      </div>

      {/* Tacto */}
      <div className="sensor-panel">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">✋</span>
          <span className="font-bold text-sense-touch">TACTO</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill bg-sense-touch" 
            style={{ width: `${touchLevel}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">{Math.round(touchLevel)}% sensación</p>
      </div>
    </div>
  )
}

export default HUD