import { useEffect } from 'react'

export function useVibration(distance) {
  useEffect(() => {
    // Verificar si el dispositivo soporta vibración
    if (!navigator.vibrate) return

    let vibrationInterval

    if (distance < 100) {
      // Muy cerca: vibración constante
      vibrationInterval = setInterval(() => {
        navigator.vibrate(50)
      }, 200)
    } else if (distance < 200) {
      // Cerca: vibración intermitente
      vibrationInterval = setInterval(() => {
        navigator.vibrate(30)
      }, 500)
    } else if (distance < 350) {
      // Media distancia: vibración ocasional
      vibrationInterval = setInterval(() => {
        navigator.vibrate(20)
      }, 1000)
    }

    return () => {
      if (vibrationInterval) clearInterval(vibrationInterval)
      navigator.vibrate(0) // Detener vibración
    }
  }, [distance])
}