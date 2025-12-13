import { Howl } from 'howler'

const AUDIO_MUTED_KEY = 'tic-tac-glow-audio-muted'

export const useAudio = () => {
  const sounds = useState<Map<string, Howl>>('sounds', () => new Map())
  const backgroundMusic = useState<Howl | null>('bgMusic', () => null)
  const isMuted = useState('audioMuted', () => false)
  const isInitialized = useState('audioInitialized', () => false)

  const musicVolume = ref(0.3)
  const sfxVolume = ref(0.6)

  const init = () => {
    if (isInitialized.value || !import.meta.client) return

    // Load sound effects
    sounds.value.set('click', new Howl({
      src: ['/sounds/click.mp3'],
      volume: sfxVolume.value
    }))
    sounds.value.set('win', new Howl({
      src: ['/sounds/win.mp3'],
      volume: sfxVolume.value
    }))
    sounds.value.set('lose', new Howl({
      src: ['/sounds/lose.mp3'],
      volume: sfxVolume.value
    }))
    sounds.value.set('draw', new Howl({
      src: ['/sounds/draw.mp3'],
      volume: sfxVolume.value
    }))

    // Load background music
    backgroundMusic.value = new Howl({
      src: ['/sounds/background-music.mp3'],
      loop: true,
      volume: musicVolume.value
    })

    // Load muted state from localStorage
    const savedMuted = localStorage.getItem(AUDIO_MUTED_KEY)
    isMuted.value = savedMuted === 'true'

    isInitialized.value = true
  }

  const playSound = (name: string) => {
    if (!import.meta.client || isMuted.value) return

    const sound = sounds.value.get(name)
    if (sound) {
      sound.volume(sfxVolume.value)
      sound.play()
    }
  }

  const playBackgroundMusic = () => {
    if (!import.meta.client || isMuted.value) return
    backgroundMusic.value?.play()
  }

  const stopBackgroundMusic = () => {
    if (!import.meta.client) return
    backgroundMusic.value?.stop()
  }

  const pauseBackgroundMusic = () => {
    if (!import.meta.client) return
    backgroundMusic.value?.pause()
  }

  const fadeBackgroundMusic = (targetVolume: number, duration = 1000) => {
    if (!import.meta.client || !backgroundMusic.value) return
    backgroundMusic.value.fade(backgroundMusic.value.volume(), targetVolume, duration)
  }

  const toggleMute = () => {
    isMuted.value = !isMuted.value

    if (import.meta.client) {
      localStorage.setItem(AUDIO_MUTED_KEY, String(isMuted.value))

      if (isMuted.value) {
        backgroundMusic.value?.pause()
      } else {
        backgroundMusic.value?.play()
      }
    }
  }

  const setMuted = (muted: boolean) => {
    isMuted.value = muted

    if (import.meta.client) {
      localStorage.setItem(AUDIO_MUTED_KEY, String(muted))

      if (muted) {
        backgroundMusic.value?.pause()
      }
    }
  }

  return {
    init,
    playSound,
    playBackgroundMusic,
    stopBackgroundMusic,
    pauseBackgroundMusic,
    fadeBackgroundMusic,
    toggleMute,
    setMuted,
    isMuted: readonly(isMuted),
    isInitialized: readonly(isInitialized),
    musicVolume,
    sfxVolume,
    // DEBUG
    debugLog: readonly(debugLog)
  }
}
