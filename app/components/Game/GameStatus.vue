<script setup lang="ts">
import type { GameStatus } from '~/utils/game/types'

interface Props {
  status: GameStatus
  isComputerThinking: boolean
}

const props = defineProps<Props>()
const { t } = useI18n()

const statusText = computed(() => {
  const map: Record<GameStatus, string> = {
    playing: t('game.yourTurn'),
    win: t('game.win'),
    lose: t('game.lose'),
    draw: t('game.draw')
  }
  return map[props.status]
})
</script>

<template>
  <div :class="$style.status" role="status" aria-live="polite" aria-atomic="true">
    <template v-if="isComputerThinking">
      <span :class="[$style.text, 'pulse']">{{ t('game.computerThinking') }}</span>
    </template>
    <template v-else>
      <span :class="$style.text">{{ statusText }}</span>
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
