<script setup lang="ts">
import type { Board, WinningLine } from '~/utils/game/types'

interface Props {
  board: Board
  winningLine: WinningLine
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false
})

const { t } = useI18n()

const emit = defineEmits<{
  cellClick: [index: number]
}>()

const handleCellClick = (index: number) => {
  emit('cellClick', index)
}

const isWinningCell = (index: number) => {
  return props.winningLine?.includes(index) ?? false
}

// Responsive cell size
const cellSize = ref(100)
const gap = ref(8)

const updateCellSize = () => {
  if (import.meta.client) {
    const width = window.innerWidth
    if (width <= 360) {
      cellSize.value = 70
      gap.value = 6
    } else if (width <= 480) {
      cellSize.value = 80
      gap.value = 6
    } else {
      cellSize.value = 100
      gap.value = 8
    }
  }
}

onMounted(() => {
  updateCellSize()
  if (import.meta.client) {
    window.addEventListener('resize', updateCellSize)
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    window.removeEventListener('resize', updateCellSize)
  }
})
</script>

<template>
  <div :class="$style.boardWrapper">
    <div
      :class="$style.board"
      :style="{ gap: `${gap}px` }"
      role="grid"
      :aria-label="t('a11y.gameBoard')"
    >
      <GameCell
        v-for="(cell, index) in board"
        :key="index"
        :value="cell"
        :index="index"
        :disabled="disabled"
        :is-winning-cell="isWinningCell(index)"
        @click="handleCellClick"
      />
    </div>

    <!-- Winning line overlay -->
    <GameWinningLine
      v-if="winningLine"
      :winning-line="winningLine"
      :cell-size="cellSize"
      :gap="gap"
      :padding="8"
    />
  </div>
</template>

<style module>
.boardWrapper {
  position: relative;
  display: inline-block;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background-color: var(--grid);
  padding: var(--spacing-xs);
  border-radius: var(--radius-l);
  box-shadow: var(--shadow-m);
  /* Smooth theme transition */
  transition: background-color 0.4s ease-out, box-shadow 0.4s ease-out;
}
</style>

