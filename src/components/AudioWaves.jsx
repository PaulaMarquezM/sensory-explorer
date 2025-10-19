import { useEffect, useState } from 'react'

function AudioWaves({ treasurePos, distance, canvasWidth, canvasHeight }) {
  const [waves, setWaves] = useState([])

  useEffect(() => {
    if (distance > 400) return

    const interval = setInterval(() => {
      setWaves(prev => [
        ...prev.slice(-2), // Mantener solo 3 ondas
        {
          id: Date.now(),
          size: 0,
          opacity: 0.8
        }
      ])
    }, 1000)

    return () => clearInterval(interval)
  }, [distance])

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ width: canvasWidth, height: canvasHeight }}>
      {waves.map(wave => (
        <div
          key={wave.id}
          className="audio-wave"
          style={{
            left: `${treasurePos.x}px`,
            top: `${treasurePos.y}px`,
            width: '100px',
            height: '100px',
            marginLeft: '-50px',
            marginTop: '-50px',
            borderColor: `rgba(0, 255, 255, ${0.6 - (distance / 600)})`
          }}
        />
      ))}
    </div>
  )
}

export default AudioWaves