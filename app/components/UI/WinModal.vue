<script setup lang="ts">
import { copyToClipboard } from '~/utils/clipboard'

interface Props {
  modelValue: boolean
  gameStatus: 'win' | 'lose' | 'draw'
  promoCode?: string | null
}

const props = defineProps<Props>()
const { t } = useI18n()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  playAgain: []
}>()

const { displayToast } = useGame()
const { playSound } = useAudio()

// Prevent double-click
const isCopying = ref(false)

const handleCopy = async () => {
  if (props.promoCode && !isCopying.value) {
    isCopying.value = true
    await copyToClipboard(props.promoCode)
    playSound('tap')
    displayToast(t('modal.copied'))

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
    case 'win': return t('modal.winTitle')
    case 'lose': return t('modal.loseTitle')
    case 'draw': return t('modal.drawTitle')
    default: return ''
  }
})

const subtitle = computed(() => {
  switch (props.gameStatus) {
    case 'win': return t('modal.winSubtitle')
    case 'lose': return t('modal.loseSubtitle')
    case 'draw': return t('modal.drawSubtitle')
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
          {{ t('modal.copy') }}
        </UIButton>
      </div>

      <UIButton
        variant="primary"
        size="lg"
        :class="$style.playAgainButton"
        @click="handlePlayAgain"
      >
        {{ t('game.playAgain') }}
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
