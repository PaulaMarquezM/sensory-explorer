import { useEffect, useState } from 'react'

function SmellParticles({ treasurePos, playerPos, canvasWidth, canvasHeight }) {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    // Generar partículas alrededor del tesoro
    const generateParticles = () => {
      const newParticles = []
      const numParticles = 20
      
      for (let i = 0; i < numParticles; i++) {
        const angle = (Math.PI * 2 * i) / numParticles
        const radius = 80 + Math.random() * 100
        
        newParticles.push({
          id: i,
          x: treasurePos.x + Math.cos(angle) * radius,
          y: treasurePos.y + Math.sin(angle) * radius,
          size: 4 + Math.random() * 8,
          opacity: 0.3 + Math.random() * 0.5,
          color: `hsl(${120 + Math.random() * 40}, 70%, 60%)`, // Verde/amarillo
          delay: Math.random() * 2
        })
      }
      
      setParticles(newParticles)
    }

    generateParticles()
  }, [treasurePos])

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ width: canvasWidth, height: canvasHeight }}>
      {particles.map(particle => {
        const distance = Math.sqrt(
          Math.pow(playerPos.x - particle.x, 2) + 
          Math.pow(playerPos.y - particle.y, 2)
        )
        
        // Adaptación olfativa: partículas se desvanecen si estás muy cerca por mucho tiempo
        const adaptationFade = distance < 100 ? 0.3 : 1
        
        return (
          <div
            key={particle.id}
            className="smell-particle"
            style={{
              left: `${particle.x}px`,
              top: `${particle.y}px`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              opacity: particle.opacity * adaptationFade,
              animationDelay: `${particle.delay}s`,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`
            }}
          />
        )
      })}
    </div>
  )
}

export default SmellParticles