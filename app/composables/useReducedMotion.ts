/**
 * Composable to detect if user prefers reduced motion
 */
export const useReducedMotion = () => {
  const prefersReducedMotion = useState('reducedMotion', () => false)

  const checkReducedMotion = () => {
    if (import.meta.client) {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      prefersReducedMotion.value = mediaQuery.matches

      // Listen for changes
      mediaQuery.addEventListener('change', (e) => {
        prefersReducedMotion.value = e.matches
      })
    }
  }

  return {
    prefersReducedMotion: readonly(prefersReducedMotion),
    checkReducedMotion
  }
}

