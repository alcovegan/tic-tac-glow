<script setup lang="ts">
import { copyToClipboard } from '~/utils/clipboard'

interface Props {
  modelValue: boolean
  gameStatus: 'win' | 'lose' | 'draw'
  promoCode?: string | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  playAgain: []
}>()

const { displayToast } = useGame()

// Prevent double-click
const isCopying = ref(false)

const handleCopy = async () => {
  if (props.promoCode && !isCopying.value) {
    isCopying.value = true
    await copyToClipboard(props.promoCode)
    displayToast('Скопировано!')
    
    // Reset after a short delay
    setTimeout(() => {
      isCopying.value = false
    }, 500)
  }
}

const handlePlayAgain = () => {
  emit('playAgain')
}

const title = computed(() => {
  switch (props.gameStatus) {
    case 'win': return '🎉 Победа!'
    case 'lose': return 'В этот раз не вышло'
    case 'draw': return '🤝 Ничья'
    default: return ''
  }
})

const subtitle = computed(() => {
  switch (props.gameStatus) {
    case 'win': return 'Поздравляем! Вот ваш промокод:'
    case 'lose': return 'Попробуйте ещё раз — удача на вашей стороне!'
    case 'draw': return 'Достойная игра! Попробуете ещё?'
    default: return ''
  }
})
</script>

<template>
  <UIModal
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <div :class="$style.content">
      <h2 :class="$style.title">{{ title }}</h2>
      <p :class="$style.subtitle">{{ subtitle }}</p>

      <!-- Promo code for win -->
      <div v-if="gameStatus === 'win' && promoCode" :class="$style.promoSection">
        <div :class="$style.promoCode">{{ promoCode }}</div>
        <UIButton
          variant="secondary"
          size="sm"
          @click="handleCopy"
        >
          📋 Скопировать
        </UIButton>
      </div>

      <UIButton
        variant="primary"
        size="lg"
        :class="$style.playAgainButton"
        @click="handlePlayAgain"
      >
        🎮 Сыграть ещё раз
      </UIButton>
    </div>
  </UIModal>
</template>

<style module>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-width: 280px;
  max-width: 360px;
  width: 100%;
}

.title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: var(--spacing-s);
  width: 100%;
}

.subtitle {
  font-size: 1rem;
  color: var(--muted);
  margin-bottom: var(--spacing-l);
  line-height: 1.5;
  width: 100%;
}

.promoSection {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-s);
  margin-bottom: var(--spacing-l);
  padding: var(--spacing-m);
  background-color: var(--cellHover);
  border-radius: var(--radius-m);
}

.promoCode {
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: var(--primary);
}

.playAgainButton {
  width: 100%;
}
</style>

