<script setup lang="ts">
// Initialize theme
const { initTheme } = useTheme()
const { checkReducedMotion } = useReducedMotion()
const { playSound, fadeBackgroundMusic, init: initAudio, playBackgroundMusic } = useAudio()

// Game state
const gameStarted = ref(false)

// Initialize game
const {
  state,
  showToast,
  toastMessage,
  showModal,
  handleCellClick,
  resetGame,
  initDifficulty
} = useGame()

// Track if confetti should trigger
const triggerConfetti = ref(false)

// Start game
const startGame = () => {
  initAudio()
  playBackgroundMusic()
  gameStarted.value = true
}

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
  initDifficulty()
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

    <!-- Start Screen -->
    <template v-if="!gameStarted">
      <div :class="$style.startScreen">
        <h1 :class="$style.logo">TicTacGlow</h1>
        <p :class="$style.tagline">Выиграй и получи промокод! 🎁</p>

        <button :class="$style.startButton" @click="startGame">
          🎮 Начать игру
        </button>
      </div>
    </template>

    <!-- Game Screen -->
    <template v-else>
      <main :class="$style.gameScreen">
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

        <p :class="$style.prizeHint">Выиграй и получи промокод! 🎁</p>
      </main>
    </template>

    <!-- Win/Lose/Draw Modal -->
    <UIWinModal
      v-model="showModal"
      :game-status="state.gameStatus === 'playing' ? 'draw' : state.gameStatus"
      :promo-code="state.promoCode"
      @play-again="onPlayAgain"
    />

    <!-- Toast notification -->
    <ClientOnly>
      <UIToast
        :show="showToast"
        :message="toastMessage"
      />
    </ClientOnly>

    <!-- Confetti effect -->
    <EffectsConfetti :trigger="triggerConfetti" />

    <!-- Settings FAB -->
    <UISettingsToggle />
  </div>
</template>

<style module>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-m);
  position: relative;
  z-index: 1;
}

/* ========== Start Screen ========== */
.startScreen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-l);
  text-align: center;
}

.logo {
  font-size: 3rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transition: all 0.4s ease-out;
}

.tagline {
  font-size: 1.125rem;
  color: var(--muted);
  transition: color 0.4s ease-out;
}

.startButton {
  padding: var(--spacing-m) var(--spacing-xl);
  font-size: 1.25rem;
  font-weight: 600;
  font-family: inherit;
  color: var(--button-text, #FFFFFF);
  background-color: var(--primary);
  border: none;
  border-radius: var(--radius-l);
  cursor: pointer;
  box-shadow: var(--shadow-m);
  transition: all 0.3s var(--ease-standard);
  min-height: 56px;
}

.startButton:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-l);
  filter: brightness(1.05);
}

.startButton:active {
  transform: translateY(0);
  box-shadow: var(--shadow-s);
}

.startButton:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 4px;
}

/* ========== Game Screen ========== */
.gameScreen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-m);
}

.prizeHint {
  font-size: 0.875rem;
  color: var(--muted);
  margin-top: var(--spacing-m);
  transition: color 0.4s ease-out;
}

/* ========== Responsive ========== */
@media (max-width: 480px) {
  .logo {
    font-size: 2.25rem;
  }

  .startButton {
    padding: var(--spacing-s) var(--spacing-l);
    font-size: 1.125rem;
  }
}

/* ========== DEBUG ========== */
.debugPanel {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.85);
  color: #0f0;
  font-family: monospace;
  font-size: 10px;
  padding: 8px;
  z-index: 9999;
  max-height: 30vh;
  overflow-y: auto;
}

.debugLine {
  padding: 2px 0;
  border-bottom: 1px solid rgba(0, 255, 0, 0.2);
}
</style>
