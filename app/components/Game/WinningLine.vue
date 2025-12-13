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
  padding: 8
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
</script>

<template>
  <svg
    v-if="lineCoordinates"
    :class="$style.svg"
    :width="lineCoordinates.width"
    :height="lineCoordinates.height"
    :viewBox="`0 0 ${lineCoordinates.width} ${lineCoordinates.height}`"
  >
    <!-- Glow layer (behind) -->
    <line
      :class="$style.glowLine"
      :x1="lineCoordinates.x1"
      :y1="lineCoordinates.y1"
      :x2="lineCoordinates.x2"
      :y2="lineCoordinates.y2"
    />

    <!-- Main line -->
    <line
      :class="$style.line"
      :x1="lineCoordinates.x1"
      :y1="lineCoordinates.y1"
      :x2="lineCoordinates.x2"
      :y2="lineCoordinates.y2"
    />

    <!-- Sparkle dots at ends -->
    <circle
      :class="$style.sparkle"
      :cx="lineCoordinates.x1"
      :cy="lineCoordinates.y1"
      r="12"
    />
    <circle
      :class="[$style.sparkle, $style.sparkleEnd]"
      :cx="lineCoordinates.x2"
      :cy="lineCoordinates.y2"
      r="12"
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
  overflow: visible;
}

.glowLine {
  stroke: var(--win);
  stroke-width: 20;
  stroke-linecap: round;
  opacity: 0.4;
  filter: blur(8px);
  stroke-dasharray: 500;
  stroke-dashoffset: 500;
  animation: drawLine 500ms var(--ease-out) forwards;
}

.line {
  stroke: var(--win);
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 500;
  stroke-dashoffset: 500;
  animation: drawLine 500ms var(--ease-out) forwards;
}

.sparkle {
  fill: var(--win);
  opacity: 0;
  animation: sparkleIn 400ms var(--ease-out) 300ms forwards;
}

.sparkleEnd {
  animation-delay: 400ms;
}

@keyframes drawLine {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes sparkleIn {
  0% {
    opacity: 0;
    r: 0;
  }
  60% {
    opacity: 1;
    r: 16;
  }
  100% {
    opacity: 0.9;
    r: 12;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .line,
  .glowLine {
    stroke-dasharray: none;
    stroke-dashoffset: 0;
    animation: none;
  }

  .sparkle {
    animation: none;
    opacity: 0.9;
  }
}
</style>
