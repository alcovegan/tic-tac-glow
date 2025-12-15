import { Howl } from 'howler'

const AUDIO_MUTED_KEY = 'tic-tac-glow-audio-muted'

// Background music tracks (add more files as needed)
const BACKGROUND_TRACKS = [
  '/sounds/background-music-1.mp3',
  '/sounds/background-music-2.mp3',
  '/sounds/background-music-3.mp3'
]

export const useAudio = () => {
  const sounds = useState<Map<string, Howl>>('sounds', () => new Map())
  const backgroundMusic = useState<Howl | null>('bgMusic', () => null)
  const isMuted = useState('audioMuted', () => false)
  const isPreloaded = useState('audioPreloaded', () => false)
  const isInitialized = useState('audioInitialized', () => false)
  const musicWasStarted = useState('musicWasStarted', () => false)
  const currentTrackIndex
   = useState('currentTrackIndex', () => -1)

  const musicVolume = ref(0.3)
  const sfxVolume = ref(0.6)

  // Preload all audio files (call on page load)
  const preload = () => {
    if (isPreloaded.value || !import.meta.client) return

    // Load muted state from localStorage first
    const savedMuted = localStorage.getItem(AUDIO_MUTED_KEY)
    isMuted.value = savedMuted === 'true'

    // Preload sound effects
    sounds.value.set('click', new Howl({
      src: ['/sounds/click.mp3'],
      volume: sfxVolume.value,
      preload: true
    }))
    sounds.value.set('win', new Howl({
      src: ['/sounds/win.mp3'],
      volume: sfxVolume.value,
      preload: true
    }))
    sounds.value.set('lose', new Howl({
      src: ['/sounds/lose.mp3'],
      volume: sfxVolume.value,
      preload: true
    }))
    sounds.value.set('draw', new Howl({
      src: ['/sounds/draw.mp3'],
      volume: sfxVolume.value,
      preload: true
    }))
    sounds.value.set('tap', new Howl({
      src: ['/sounds/tap.mp3'],
      volume: sfxVolume.value,
      preload: true
    }))

    // Select random background music track
    const availableTracks = BACKGROUND_TRACKS.filter(track => {
      // We'll try to load all, but only use ones that exist
      return true
    })

    // Pick a random track
    const randomIndex = Math.floor(Math.random() * availableTracks.length)
    currentTrackIndex.value = randomIndex

    const selectedTrack = availableTracks[randomIndex] ?? BACKGROUND_TRACKS[0]
    const fallbackTrack = BACKGROUND_TRACKS[0]

    if (!selectedTrack) return

    // Preload the selected background music
    backgroundMusic.value = new Howl({
      src: [selectedTrack],
      loop: true,
      volume: musicVolume.value,
      preload: true,
      onloaderror: () => {
        // If this track fails, try the first one as fallback
        if (randomIndex !== 0 && fallbackTrack) {
          backgroundMusic.value = new Howl({
            src: [fallbackTrack],
            loop: true,
            volume: musicVolume.value,
            preload: true
          })
        }
      }
    })

    isPreloaded.value = true
  }

  // Initialize audio (kept for compatibility, but preload does the work now)
  const init = () => {
    if (!import.meta.client) return

    // Preload if not already done
    if (!isPreloaded.value) {
      preload()
    }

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
    musicWasStarted.value = true
  }

  const stopBackgroundMusic = () => {
    if (!import.meta.client) return
    backgroundMusic.value?.stop()
    musicWasStarted.value = false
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
        // Muting - pause music
        backgroundMusic.value?.pause()
      } else {
        // Unmuting - resume music if it was playing before mute
        // Only resume if music was started at least once (not on first page load)
        if (backgroundMusic.value && musicWasStarted.value && backgroundMusic.value.state() === 'loaded') {
          backgroundMusic.value.play()
        }
      }
    }
  }

  const setMuted = (muted: boolean) => {
    isMuted.value = muted

    if (import.meta.client) {
      localStorage.setItem(AUDIO_MUTED_KEY, String(muted))

      if (muted) {
        // Muting - pause music
        backgroundMusic.value?.pause()
      } else {
        // Unmuting - resume music if it was playing before mute
        // Only resume if music was started at least once
        if (backgroundMusic.value && musicWasStarted.value && backgroundMusic.value.state() === 'loaded') {
          backgroundMusic.value.play()
        }
      }
    }
  }

  return {
    preload,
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
    isPreloaded: readonly(isPreloaded),
    musicVolume,
    sfxVolume
  }
}
