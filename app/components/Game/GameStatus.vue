<script setup lang="ts">
import type { GameStatus } from '~/utils/game/types'

interface Props {
  status: GameStatus
  isComputerThinking: boolean
}

defineProps<Props>()

const statusText = computed(() => {
  return {
    playing: 'Ваш ход',
    win: 'Победа!',
    lose: 'Проигрыш',
    draw: 'Ничья'
  }
})
</script>

<template>
  <div :class="$style.status" role="status" aria-live="polite" aria-atomic="true">
    <template v-if="isComputerThinking">
      <span :class="[$style.text, 'pulse']">Компьютер думает...</span>
    </template>
    <template v-else>
      <span :class="$style.text">{{ statusText[status] }}</span>
    </template>
  </div>
</template>

<style module>
.status {
  text-align: center;
  padding: var(--spacing-s);
}

.text {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text);
}
</style>

