<script setup lang="ts">
interface Props {
  winningLine: number[] | null
  cellSize?: number
  gap?: number
}

const props = withDefaults(defineProps<Props>(), {
  cellSize: 100,
  gap: 8
})

// Calculate line coordinates based on winning line indices
const lineCoordinates = computed(() => {
  if (!props.winningLine || props.winningLine.length !== 3) {
    return null
  }

  const [start, , end] = props.winningLine
  const totalSize = props.cellSize * 3 + props.gap * 2

  // Get center coordinates for a cell
  const getCellCenter = (index: number) => {
    const row = Math.floor(index / 3)
    const col = index % 3
    return {
      x: col * (props.cellSize + props.gap) + props.cellSize / 2,
      y: row * (props.cellSize + props.gap) + props.cellSize / 2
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
    <line
      :class="$style.line"
      :x1="lineCoordinates.x1"
      :y1="lineCoordinates.y1"
      :x2="lineCoordinates.x2"
      :y2="lineCoordinates.y2"
      stroke="var(--win)"
      stroke-width="6"
      stroke-linecap="round"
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

.line {
  stroke-dasharray: 500;
  stroke-dashoffset: 500;
  animation: drawLine 400ms var(--ease-out) forwards;
}

@keyframes drawLine {
  to {
    stroke-dashoffset: 0;
  }
}
</style>

