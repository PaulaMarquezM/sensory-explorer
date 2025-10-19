import * as Tone from 'tone'

class AudioManager {
  constructor() {
    this.isInitialized = false
    this.treasureSynth = null
    this.dangerOscillator = null
    this.reverb = null
    this.volume = null
    this.loop = null
  }

  async init() {
    if (this.isInitialized) return
    
    try {
      await Tone.start()
      console.log('🔊 Audio iniciado')
      
      // Crear efectos
      this.reverb = new Tone.Reverb({
        decay: 3,
        wet: 0.4
      }).toDestination()
      
      this.volume = new Tone.Volume(-15).connect(this.reverb)
      
      // Usar un sintetizador más suave para el tesoro
      this.treasureSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: {
          type: 'sine'
        },
        envelope: {
          attack: 0.5,
          decay: 0.3,
          sustain: 0.4,
          release: 1.5
        }
      }).connect(this.volume)
      
      // Oscilador para peligro (sonido inquietante)
      this.dangerOscillator = new Tone.Oscillator({
        frequency: 200,
        type: 'sawtooth'
      }).connect(this.volume)
      
      this.isInitialized = true
    } catch (error) {
      console.error('Error inicializando audio:', error)
    }
  }

  // Actualizar audio basado en distancia - SONIDO CALMADO
  updateTreasureAudio(distance, playerPos, treasurePos) {
    if (!this.isInitialized || !this.treasureSynth) return

    const maxDistance = 600
    const normalizedDistance = Math.max(0, Math.min(1, distance / maxDistance))
    
    try {
      // Detener loop anterior si existe
      if (this.loop) {
        this.loop.stop()
        this.loop.dispose()
        this.loop = null
      }

      // Solo tocar notas si estamos cerca
      if (distance < maxDistance) {
        // Volumen basado en distancia
        const volumeDb = -40 + ((1 - normalizedDistance) * 30)
        this.volume.volume.rampTo(volumeDb, 0.5)
        
        // Melodía suave y relajante (pentatónica)
        const notes = ['C4', 'D4', 'E4', 'G4', 'A4']
        let noteIndex = 0
        
        // Velocidad de las notas basada en distancia (más cerca = más rápido)
        const speed = 2 - (normalizedDistance * 1.5) // Entre 0.5s y 2s
        
        this.loop = new Tone.Loop((time) => {
          // Solo tocar si estamos cerca
          if (distance < maxDistance) {
            this.treasureSynth.triggerAttackRelease(
              notes[noteIndex % notes.length], 
              '8n', 
              time,
              0.3 + ((1 - normalizedDistance) * 0.4) // Velocity aumenta al acercarse
            )
            noteIndex++
          }
        }, `${speed}s`).start(0)
        
        Tone.Transport.start()
      } else {
        // Detener audio si estamos muy lejos
        Tone.Transport.stop()
      }
      
    } catch (error) {
      console.error('Error actualizando audio:', error)
    }
  }

  // Sonido de peligro
  playDangerSound() {
    if (!this.isInitialized) return
    
    try {
      // Sonido de peligro más dramático
      const noiseSynth = new Tone.NoiseSynth({
        noise: { type: 'brown' },
        envelope: {
          attack: 0.01,
          decay: 0.2,
          sustain: 0
        }
      }).toDestination()
      
      noiseSynth.triggerAttackRelease('8n')
      
      // Tono bajo simultáneo
      const bass = new Tone.Synth({
        oscillator: { type: 'sawtooth' }
      }).toDestination()
      
      bass.triggerAttackRelease('C2', '16n')
      
      setTimeout(() => {
        noiseSynth.dispose()
        bass.dispose()
      }, 300)
      
    } catch (error) {
      console.error('Error en sonido de peligro:', error)
    }
  }

  // Sonido de victoria - ¡MEJORADO!
  playVictorySound() {
    if (!this.isInitialized) return
    
    try {
      // Detener el loop del tesoro
      if (this.loop) {
        this.loop.stop()
        this.loop.dispose()
        this.loop = null
      }
      Tone.Transport.stop()
      
      const victorySynth = new Tone.Synth({
        oscillator: { type: 'triangle' },
        envelope: {
          attack: 0.05,
          decay: 0.1,
          sustain: 0.3,
          release: 0.5
        }
      }).toDestination()
      
      // Melodía de victoria alegre
      const now = Tone.now()
      const melody = [
        { note: 'G4', time: 0, duration: '16n' },
        { note: 'C5', time: 0.15, duration: '16n' },
        { note: 'E5', time: 0.3, duration: '16n' },
        { note: 'G5', time: 0.45, duration: '8n' },
        { note: 'E5', time: 0.7, duration: '16n' },
        { note: 'G5', time: 0.85, duration: '4n' }
      ]
      
      melody.forEach(({ note, time, duration }) => {
        victorySynth.triggerAttackRelease(note, duration, now + time)
      })
      
      setTimeout(() => victorySynth.dispose(), 2000)
      
    } catch (error) {
      console.error('Error en sonido de victoria:', error)
    }
  }

  cleanup() {
    try {
      if (this.loop) {
        this.loop.stop()
        this.loop.dispose()
      }
      Tone.Transport.stop()
      
      if (this.treasureSynth) {
        this.treasureSynth.dispose()
      }
      if (this.dangerOscillator) {
        if (this.dangerOscillator.state === 'started') {
          this.dangerOscillator.stop()
        }
        this.dangerOscillator.dispose()
      }
      if (this.reverb) this.reverb.dispose()
      if (this.volume) this.volume.dispose()
      this.isInitialized = false
    } catch (error) {
      console.error('Error limpiando audio:', error)
    }
  }
}

export default new AudioManager()