<script setup lang="ts">
interface Props {
  winningLine: number[] | null
  cellSize?: number
  gap?: number
  padding?: number
}

const props = withDefaults(defineProps<Props>(), {
  cellSize: 100,
  gap: 8,
  padding: 8 // matches --spacing-xs
})

// Calculate line coordinates based on winning line indices
const lineCoordinates = computed(() => {
  if (!props.winningLine || props.winningLine.length !== 3) {
    return null
  }

  const [start, , end] = props.winningLine
  const totalSize = props.cellSize * 3 + props.gap * 2 + props.padding * 2

  // Get center coordinates for a cell (accounting for padding)
  const getCellCenter = (index: number) => {
    const row = Math.floor(index / 3)
    const col = index % 3
    return {
      x: props.padding + col * (props.cellSize + props.gap) + props.cellSize / 2,
      y: props.padding + row * (props.cellSize + props.gap) + props.cellSize / 2
    }
  }

  const startPos = getCellCenter(start)
  const endPos = getCellCenter(end)

  return {
    x1: startPos.x,
    y1: startPos.y,
    x2: endPos.x,
    y2: endPos.y,
    width: totalSize,
    height: totalSize
  }
})

// Generate unique ID for gradient
const gradientId = `winning-gradient-${Math.random().toString(36).slice(2, 9)}`
const glowId = `winning-glow-${Math.random().toString(36).slice(2, 9)}`
</script>

<template>
  <svg
    v-if="lineCoordinates"
    :class="$style.svg"
    :width="lineCoordinates.width"
    :height="lineCoordinates.height"
    :viewBox="`0 0 ${lineCoordinates.width} ${lineCoordinates.height}`"
  >
    <defs>
      <!-- Gradient for line -->
      <linearGradient :id="gradientId" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="var(--primary)" />
        <stop offset="50%" stop-color="var(--win)" />
        <stop offset="100%" stop-color="var(--secondary)" />
      </linearGradient>

      <!-- Glow filter -->
      <filter :id="glowId" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <!-- Glow layer (behind) -->
    <line
      :class="$style.glowLine"
      :x1="lineCoordinates.x1"
      :y1="lineCoordinates.y1"
      :x2="lineCoordinates.x2"
      :y2="lineCoordinates.y2"
      stroke="var(--win)"
      stroke-width="12"
      stroke-linecap="round"
      :filter="`url(#${glowId})`"
    />

    <!-- Main gradient line -->
    <line
      :class="$style.line"
      :x1="lineCoordinates.x1"
      :y1="lineCoordinates.y1"
      :x2="lineCoordinates.x2"
      :y2="lineCoordinates.y2"
      :stroke="`url(#${gradientId})`"
      stroke-width="6"
      stroke-linecap="round"
    />

    <!-- Sparkle dots at ends -->
    <circle
      :class="$style.sparkle"
      :cx="lineCoordinates.x1"
      :cy="lineCoordinates.y1"
      r="8"
      fill="var(--win)"
    />
    <circle
      :class="[$style.sparkle, $style.sparkleEnd]"
      :cx="lineCoordinates.x2"
      :cy="lineCoordinates.y2"
      r="8"
      fill="var(--win)"
    />
  </svg>
</template>

<style module>
.svg {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 10;
}

.glowLine {
  opacity: 0;
  stroke-dasharray: 500;
  stroke-dashoffset: 500;
  animation: 
    drawLine 400ms var(--ease-out) forwards,
    pulseGlow 1.5s ease-in-out 400ms infinite;
}

.line {
  stroke-dasharray: 500;
  stroke-dashoffset: 500;
  animation: drawLine 400ms var(--ease-out) forwards;
}

.sparkle {
  opacity: 0;
  transform-origin: center;
  animation: sparkleIn 300ms var(--ease-out) 200ms forwards;
}

.sparkleEnd {
  animation-delay: 350ms;
}

@keyframes drawLine {
  to {
    stroke-dashoffset: 0;
    opacity: 1;
  }
}

@keyframes pulseGlow {
  0%, 100% {
    opacity: 0.4;
  }
  50% {
    opacity: 0.8;
  }
}

@keyframes sparkleIn {
  0% {
    opacity: 0;
    transform: scale(0);
  }
  50% {
    opacity: 1;
    transform: scale(1.5);
  }
  100% {
    opacity: 0.8;
    transform: scale(1);
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .line,
  .glowLine {
    animation: simpleFadeIn 200ms ease-out forwards;
    stroke-dasharray: none;
    stroke-dashoffset: 0;
  }

  .sparkle {
    animation: simpleFadeIn 200ms ease-out forwards;
  }

  @keyframes simpleFadeIn {
    from { opacity: 0; }
    to { opacity: 0.8; }
  }
}
</style>
