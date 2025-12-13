import type { GameState, Difficulty } from '~/utils/game/types'
import { checkWinner, checkDraw, createEmptyBoard, getRandomMove } from '~/utils/game/gameLogic'
import { getBestMove } from '~/utils/game/minimax'
import { generatePromoCode } from '~/utils/promo/generatePromo'

// Global state (shared across all useGame() calls)
const difficulty = ref<Difficulty>('easy')
const showToast = ref(false)
const toastMessage = ref('')
const showModal = ref(false)
let toastTimeout: ReturnType<typeof setTimeout> | null = null
const state = ref<GameState>({
  board: createEmptyBoard(),
  currentPlayer: 'X',
  gameStatus: 'playing',
  winner: null,
  winningLine: null,
  promoCode: null,
  isComputerThinking: false
})

export const useGame = () => {

  // Initialize difficulty from localStorage
  const initDifficulty = () => {
    if (import.meta.client) {
      const saved = localStorage.getItem('difficulty')
      if (saved === 'easy' || saved === 'hard') {
        difficulty.value = saved
      }
    }
  }

  const setDifficulty = (newDifficulty: Difficulty) => {
    difficulty.value = newDifficulty
    if (import.meta.client) {
      localStorage.setItem('difficulty', newDifficulty)
    }
  }

  const displayToast = (message: string, duration = 1200) => {
    // Clear existing timeout to prevent double toast
    if (toastTimeout) {
      clearTimeout(toastTimeout)
    }

    toastMessage.value = message
    showToast.value = true

    toastTimeout = setTimeout(() => {
      showToast.value = false
      toastTimeout = null
    }, duration)
  }

  const sendTelegramMessage = async (event: 'win' | 'lose', promoCode?: string) => {
    try {
      await $fetch('/api/telegram', {
        method: 'POST',
        body: {
          event,
          promoCode
        }
      })
    } catch (error) {
      console.error('Failed to send telegram message:', error)
    }
  }

  // Get computer move based on difficulty
  const getComputerMove = (board: (string | null)[]) => {
    if (difficulty.value === 'easy') {
      return getRandomMove(board)
    }
    return getBestMove(board)
  }

  const handleCellClick = async (index: number) => {
    // Guards
    if (state.value.board[index]) return
    if (state.value.isComputerThinking) return
    if (state.value.gameStatus !== 'playing') return

    // Player move
    state.value.board[index] = 'X'

    // Check for player win
    const playerResult = checkWinner(state.value.board)
    if (playerResult.winner === 'X') {
      state.value.gameStatus = 'win'
      state.value.winner = 'X'
      state.value.winningLine = playerResult.winningLine
      state.value.promoCode = generatePromoCode()
      // Show winning line for 1.2s before modal
      setTimeout(() => {
        showModal.value = true
      }, 1200)
      sendTelegramMessage('win', state.value.promoCode)
      return
    }

    // Check for draw
    if (checkDraw(state.value.board)) {
      state.value.gameStatus = 'draw'
      setTimeout(() => {
        showModal.value = true
      }, 800)
      return
    }

    // Computer's turn
    state.value.isComputerThinking = true
    state.value.currentPlayer = 'O'

    // Random delay for natural feel (500-800ms) - gives time for player symbol animation
    const delay = Math.random() * 300 + 500

    setTimeout(async () => {
      const computerMove = getComputerMove(state.value.board)
      state.value.board[computerMove] = 'O'

      // Check for computer win
      const computerResult = checkWinner(state.value.board)
      if (computerResult.winner === 'O') {
        state.value.gameStatus = 'lose'
        state.value.winner = 'O'
        state.value.winningLine = computerResult.winningLine
        // Show winning line for 1.2s before modal
        setTimeout(() => {
          showModal.value = true
        }, 1200)
        sendTelegramMessage('lose')
      } else if (checkDraw(state.value.board)) {
        state.value.gameStatus = 'draw'
        setTimeout(() => {
          showModal.value = true
        }, 800)
      }

      state.value.isComputerThinking = false
      state.value.currentPlayer = 'X'
    }, delay)
  }

  const resetGame = () => {
    state.value = {
      board: createEmptyBoard(),
      currentPlayer: 'X',
      gameStatus: 'playing',
      winner: null,
      winningLine: null,
      promoCode: null,
      isComputerThinking: false
    }
    showModal.value = false
  }

  const closeModal = () => {
    showModal.value = false
  }

  return {
    state: readonly(state),
    difficulty: readonly(difficulty),
    showToast: readonly(showToast),
    toastMessage: readonly(toastMessage),
    showModal: readonly(showModal),
    handleCellClick,
    resetGame,
    closeModal,
    displayToast,
    initDifficulty,
    setDifficulty
  }
}
