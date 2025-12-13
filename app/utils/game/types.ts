export type Player = 'X' | 'O'
export type CellValue = Player | null
export type Board = CellValue[]
export type GameStatus = 'playing' | 'win' | 'lose' | 'draw'
export type WinningLine = number[] | null
export type Difficulty = 'easy' | 'hard'

export interface GameState {
  board: Board
  currentPlayer: Player
  gameStatus: GameStatus
  winner: Player | null
  winningLine: WinningLine
  promoCode: string | null
  isComputerThinking: boolean
}

export interface WinResult {
  winner: Player | null
  winningLine: WinningLine
}

// All possible winning combinations (8 lines)
export const WINNING_LINES: number[][] = [
  // Horizontal
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // Vertical
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // Diagonal
  [0, 4, 8],
  [2, 4, 6]
]

