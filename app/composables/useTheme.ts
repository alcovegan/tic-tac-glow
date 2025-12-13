export type ThemeId = 'A' | 'B' | 'C'

const THEME_STORAGE_KEY = 'tic-tac-glow-theme'

export const useTheme = () => {
  const currentTheme = useState<ThemeId>('theme', () => 'A')

  const setTheme = (themeId: ThemeId) => {
    currentTheme.value = themeId
    
    if (import.meta.client) {
      document.documentElement.setAttribute('data-theme', themeId)
      localStorage.setItem(THEME_STORAGE_KEY, themeId)
    }
  }

  const initTheme = () => {
    if (import.meta.client) {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null
      const validThemes: ThemeId[] = ['A', 'B', 'C']
      
      if (savedTheme && validThemes.includes(savedTheme)) {
        setTheme(savedTheme)
      } else {
        setTheme('A')
      }
    }
  }

  const themes: { id: ThemeId; name: string; color: string }[] = [
    { id: 'A', name: 'Pastel', color: '#F4B6C2' },
    { id: 'B', name: 'Patina', color: '#2F6F74' },
    { id: 'C', name: 'Night', color: '#B8A1FF' }
  ]

  return {
    currentTheme: readonly(currentTheme),
    setTheme,
    initTheme,
    themes
  }
}

