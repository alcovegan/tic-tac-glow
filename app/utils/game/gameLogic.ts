import type { Board, Player, WinResult, CellValue } from './types'
import { WINNING_LINES } from './types'

/**
 * Check if there's a winner on the board
 */
export function checkWinner(board: Board): WinResult {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a] as Player,
        winningLine: line
      }
    }
  }
  return { winner: null, winningLine: null }
}

/**
 * Check if the game is a draw (all cells filled, no winner)
 */
export function checkDraw(board: Board): boolean {
  return board.every(cell => cell !== null)
}

/**
 * Get all empty cell indices
 */
export function getEmptyCells(board: Board): number[] {
  return board
    .map((cell, index) => (cell === null ? index : -1))
    .filter(index => index !== -1)
}

/**
 * Create initial empty board
 */
export function createEmptyBoard(): Board {
  return Array(9).fill(null)
}

/**
 * Make a move on the board (returns new board, doesn't mutate)
 */
export function makeMove(board: Board, index: number, player: Player): Board {
  if (board[index] !== null) return board
  const newBoard = [...board]
  newBoard[index] = player
  return newBoard
}

/**
 * Check if game is over
 */
export function isGameOver(board: Board): boolean {
  return checkWinner(board).winner !== null || checkDraw(board)
}

/**
 * Get a random empty cell (for Easy mode)
 */
export function getRandomMove(board: Board): number {
  const emptyCells = getEmptyCells(board)
  const randomIndex = Math.floor(Math.random() * emptyCells.length)
  return emptyCells[randomIndex]
}

