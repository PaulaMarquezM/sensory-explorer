//src/utils/audioManager.js
import * as Tone from 'tone'

class AudioManager {
  constructor() {
    this.isInitialized = false
    this.synth = null
    this.loop = null
    this.panner = null
    this.volume = null
    this.reverb = null
  }

  async init() {
    if (this.isInitialized) return
    
    try {
      await Tone.start()
      console.log('🔊 Audio iniciado')
      
      // Crear cadena de efectos
      this.reverb = new Tone.Reverb({
        decay: 2,
        wet: 0.4
      }).toDestination()
      
      this.volume = new Tone.Volume(-8).connect(this.reverb)
      this.panner = new Tone.Panner(0).connect(this.volume)
      
      // Sintetizador suave para melodía
      this.synth = new Tone.PolySynth(Tone.Synth, {
        oscillator: {
          type: 'sine'
        },
        envelope: {
          attack: 0.3,
          decay: 0.4,
          sustain: 0.3,
          release: 1
        }
      }).connect(this.panner)
      
      this.isInitialized = true
    } catch (error) {
      console.error('Error inicializando audio:', error)
    }
  }

  updateTreasureAudio(distance, playerPos, treasurePos) {
  if (!this.isInitialized || !this.synth) return

  const maxDistance = 600
  
  try {
    const normalizedDistance = Math.max(0, Math.min(1, distance / maxDistance))
    const volumeDb = -35 + ((1 - normalizedDistance) * 20)
    
    const deltaX = treasurePos.x - playerPos.x
    const panValue = Math.max(-1, Math.min(1, deltaX / 400))
    
    this.volume.volume.rampTo(volumeDb, 0.5)
    this.panner.pan.rampTo(panValue, 0.5)
    
    if (distance < maxDistance) {
      if (!this.loop) {
        // Melodía inspirada en "Zelda's Lullaby"
        const melodyPattern = [
          { note: 'E4', duration: '4n', time: 0 },
          { note: 'D4', duration: '4n', time: 0.5 },
          { note: 'C4', duration: '2n', time: 1.0 },
          
          { note: 'E4', duration: '4n', time: 2.0 },
          { note: 'D4', duration: '4n', time: 2.5 },
          { note: 'C4', duration: '2n', time: 3.0 },
          
          { note: 'E4', duration: '4n', time: 4.0 },
          { note: 'D4', duration: '4n', time: 4.5 },
          { note: 'A4', duration: '4n', time: 5.0 },
          { note: 'G4', duration: '4n', time: 5.5 },
          { note: 'D4', duration: '2n', time: 6.0 }
        ]
        
        this.loop = new Tone.Loop((time) => {
          melodyPattern.forEach(({ note, duration, time: noteTime }) => {
            const adjustedTime = time + noteTime
            const velocity = 0.35 + ((1 - normalizedDistance) * 0.3)
            this.synth.triggerAttackRelease(note, duration, adjustedTime, velocity)
          })
        }, '8s') // Se repite cada 8 segundos
        
        this.loop.start(0)
        Tone.Transport.start()
      }
    } else {
      if (this.loop) {
        this.loop.stop()
        this.loop.dispose()
        this.loop = null
        Tone.Transport.stop()
      }
    }
    
  } catch (error) {
    console.error('Error actualizando audio:', error)
  }
}

  // Sonido de peligro - MÁS INTENSO
  playDangerSound() {
    if (!this.isInitialized) return
    
    try {
      // Ruido blanco agresivo
      const noiseSynth = new Tone.NoiseSynth({
        noise: { type: 'white' },
        envelope: {
          attack: 0.005,
          decay: 0.3,
          sustain: 0
        },
        volume: -5
      }).toDestination()
      
      noiseSynth.triggerAttackRelease('16n')
      
      // Tono grave y agresivo
      const bass = new Tone.Synth({
        oscillator: { type: 'sawtooth' },
        envelope: {
          attack: 0.01,
          decay: 0.2,
          sustain: 0
        },
        volume: -8
      }).toDestination()
      
      bass.triggerAttackRelease('C1', '16n')
      
      // Tono metálico
      const metal = new Tone.MetalSynth({
        frequency: 200,
        envelope: {
          attack: 0.001,
          decay: 0.2,
          release: 0.3
        },
        volume: -15
      }).toDestination()
      
      metal.triggerAttackRelease('16n')
      
      setTimeout(() => {
        noiseSynth.dispose()
        bass.dispose()
        metal.dispose()
      }, 500)
      
    } catch (error) {
      console.error('Error en sonido de peligro:', error)
    }
  }

  // Sonido de PELIGRO CERCANO
  playWarningSound(intensity) {
    if (!this.isInitialized) return
    
    try {
      const synth = new Tone.Synth({
        oscillator: { type: 'sawtooth' },
        envelope: {
          attack: 0.05,
          decay: 0.1,
          sustain: 0.3,
          release: 0.2

        },
        volume: -20 + (intensity * 10)
      }).toDestination()
      
      synth.triggerAttackRelease('G2', '32n')
      
      setTimeout(() => synth.dispose(), 300)
    } catch (error) {
      console.error('Error en sonido de advertencia:', error)
    }
  }

  // Sonido de victoria - MEJORADO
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
      
      const victorySynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'sine' },
        envelope: {
          attack: 0.02,
          decay: 0.1,
          sustain: 0.3,
          release: 1
        },
        volume: -5
      }).toDestination()
      
      // Fanfarria de victoria alegre
      const now = Tone.now()
      const fanfare = [
        { notes: ['C4', 'E4', 'G4'], time: 0, duration: '8n' },
        { notes: ['D4', 'F4', 'A4'], time: 0.2, duration: '8n' },
        { notes: ['E4', 'G4', 'B4'], time: 0.4, duration: '8n' },
        { notes: ['C5', 'E5', 'G5'], time: 0.6, duration: '4n' },
        { notes: ['G4', 'B4', 'D5'], time: 1.0, duration: '8n' },
        { notes: ['C5', 'E5', 'G5', 'C6'], time: 1.3, duration: '2n' }
      ]
      
      fanfare.forEach(({ notes, time, duration }) => {
        victorySynth.triggerAttackRelease(notes, duration, now + time)
      })
      
      setTimeout(() => victorySynth.dispose(), 3000)
      
    } catch (error) {
      console.error('Error en sonido de victoria:', error)
    }
  }

  cleanup() {
    try {
      if (this.loop) {
        this.loop.stop()
        this.loop.dispose()
        this.loop = null
      }
      Tone.Transport.stop()
      
      if (this.synth) {
        this.synth.dispose()
      }
      if (this.panner) this.panner.dispose()
      if (this.reverb) this.reverb.dispose()
      if (this.volume) this.volume.dispose()
      this.isInitialized = false
    } catch (error) {
      console.error('Error limpiando audio:', error)
    }
  }
}

export default new AudioManager()