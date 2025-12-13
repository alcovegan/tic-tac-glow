<script setup lang="ts">
import confetti from 'canvas-confetti'

interface Props {
  trigger: boolean
}

const props = defineProps<Props>()

const { prefersReducedMotion } = useReducedMotion()

// Get theme colors from CSS variables
const getThemeColors = (): string[] => {
  if (!import.meta.client) return ['#F4B6C2', '#A7C7B5', '#FFD27A']
  
  const style = getComputedStyle(document.documentElement)
  return [
    style.getPropertyValue('--primary').trim() || '#F4B6C2',
    style.getPropertyValue('--secondary').trim() || '#A7C7B5',
    style.getPropertyValue('--win').trim() || '#FFD27A'
  ]
}

const fireConfetti = () => {
  // Don't fire if user prefers reduced motion
  if (prefersReducedMotion.value) return
  
  const colors = getThemeColors()
  
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors
  })
}

watch(() => props.trigger, (newValue) => {
  if (newValue) {
    fireConfetti()
  }
})
</script>

<template>
  <!-- This component doesn't render anything, it just triggers confetti -->
</template>

