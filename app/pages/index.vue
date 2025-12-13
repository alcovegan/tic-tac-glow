<script setup lang="ts">
// Initialize theme
const { initTheme } = useTheme()
const { checkReducedMotion, prefersReducedMotion } = useReducedMotion()
const { playSound, fadeBackgroundMusic } = useAudio()

// Initialize game
const {
  state,
  showToast,
  toastMessage,
  showModal,
  handleCellClick,
  resetGame,
  closeModal,
  displayToast
} = useGame()

// Track if confetti should trigger
const triggerConfetti = ref(false)

// Handle cell click with sound
const onCellClick = (index: number) => {
  playSound('click')
  handleCellClick(index)
}

// Handle play again
const onPlayAgain = () => {
  resetGame()
  triggerConfetti.value = false
}

// Watch for game end to play sounds and trigger effects
watch(() => state.value.gameStatus, (newStatus) => {
  if (newStatus === 'win') {
    fadeBackgroundMusic(0.1, 500)
    setTimeout(() => playSound('win'), 300)
    triggerConfetti.value = true
  } else if (newStatus === 'lose') {
    fadeBackgroundMusic(0.1, 500)
    setTimeout(() => playSound('lose'), 300)
  } else if (newStatus === 'draw') {
    playSound('draw')
  } else if (newStatus === 'playing') {
    fadeBackgroundMusic(0.3, 500)
  }
})

onMounted(() => {
  initTheme()
  checkReducedMotion()
})

// Page meta
useHead({
  title: 'TicTacGlow - Крестики-нолики',
  meta: [
    { name: 'description', content: 'Премиальная игра в крестики-нолики с красивым дизайном и промокодами' }
  ]
})
</script>

<template>
  <div :class="$style.page">
    <!-- Live background -->
    <EffectsBlobBackground />

    <!-- Header -->
    <header :class="$style.header">
      <h1 :class="$style.title">TicTacGlow</h1>
      <div :class="$style.controls">
        <AudioSoundControl />
        <UIThemeToggle />
      </div>
    </header>

    <!-- Main game area -->
    <main :class="$style.main">
      <GameStatus
        :status="state.gameStatus"
        :is-computer-thinking="state.isComputerThinking"
      />

      <GameBoard
        :board="state.board"
        :winning-line="state.winningLine"
        :disabled="state.gameStatus !== 'playing' || state.isComputerThinking"
        @cell-click="onCellClick"
      />

      <!-- Reset button (only show when game is over) -->
      <UIButton
        v-if="state.gameStatus !== 'playing'"
        :class="$style.resetButton"
        variant="secondary"
        @click="onPlayAgain"
      >
        🔄 Новая игра
      </UIButton>
    </main>

    <!-- Footer -->
    <footer :class="$style.footer">
      <p :class="$style.footerText">Выиграй и получи промокод! 🎁</p>
    </footer>

    <!-- Win/Lose/Draw Modal -->
    <UIWinModal
      v-model="showModal"
      :game-status="state.gameStatus === 'playing' ? 'draw' : state.gameStatus"
      :promo-code="state.promoCode"
      @play-again="onPlayAgain"
    />

    <!-- Toast notification -->
    <UIToast
      :show="showToast"
      :message="toastMessage"
    />

    <!-- Confetti effect -->
    <EffectsConfetti :trigger="triggerConfetti" />
  </div>
</template>

<style module>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--spacing-m);
  position: relative;
  z-index: 1;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 500px;
  margin-bottom: var(--spacing-l);
}

.title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text);
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.controls {
  display: flex;
  align-items: center;
  gap: var(--spacing-s);
}

.main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-m);
}

.resetButton {
  margin-top: var(--spacing-m);
}

.footer {
  margin-top: var(--spacing-l);
  text-align: center;
}

.footerText {
  font-size: 0.875rem;
  color: var(--muted);
}

/* Responsive */
@media (max-width: 480px) {
  .header {
    flex-direction: column;
    gap: var(--spacing-s);
  }

  .title {
    font-size: 1.5rem;
  }
}
</style>

