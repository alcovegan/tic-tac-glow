import type { Board, Player } from './types'
import { checkWinner, checkDraw, getEmptyCells } from './gameLogic'

/**
 * Minimax algorithm with alpha-beta pruning
 * Returns the score for the current board state
 * 
 * @param board - Current board state
 * @param depth - Current depth in the game tree
 * @param isMaximizing - True if it's the maximizing player's turn (O/computer)
 * @param alpha - Alpha value for pruning
 * @param beta - Beta value for pruning
 * @returns Score: positive for O win, negative for X win, 0 for draw
 */
function minimax(
  board: Board,
  depth: number,
  isMaximizing: boolean,
  alpha: number,
  beta: number
): number {
  const { winner } = checkWinner(board)
  
  // Terminal states
  if (winner === 'O') return 10 - depth // Computer wins (prefer faster wins)
  if (winner === 'X') return depth - 10 // Player wins (prefer slower losses)
  if (checkDraw(board)) return 0 // Draw
  
  const emptyCells = getEmptyCells(board)
  
  if (isMaximizing) {
    // Computer's turn (O) - maximize score
    let maxScore = -Infinity
    
    for (const index of emptyCells) {
      const newBoard = [...board]
      newBoard[index] = 'O'
      const score = minimax(newBoard, depth + 1, false, alpha, beta)
      maxScore = Math.max(maxScore, score)
      alpha = Math.max(alpha, score)
      if (beta <= alpha) break // Alpha-beta pruning
    }
    
    return maxScore
  } else {
    // Player's turn (X) - minimize score
    let minScore = Infinity
    
    for (const index of emptyCells) {
      const newBoard = [...board]
      newBoard[index] = 'X'
      const score = minimax(newBoard, depth + 1, true, alpha, beta)
      minScore = Math.min(minScore, score)
      beta = Math.min(beta, score)
      if (beta <= alpha) break // Alpha-beta pruning
    }
    
    return minScore
  }
}

/**
 * Get the best move for the computer (O)
 * Uses minimax algorithm with alpha-beta pruning
 * 
 * @param board - Current board state
 * @returns Index of the best move
 */
export function getBestMove(board: Board): number {
  const emptyCells = getEmptyCells(board)
  
  if (emptyCells.length === 0) {
    throw new Error('No empty cells available')
  }
  
  // If board is empty, pick a strategic position (corner or center)
  if (emptyCells.length === 9) {
    // Random corner or center for variety
    const strategicMoves = [0, 2, 4, 6, 8]
    return strategicMoves[Math.floor(Math.random() * strategicMoves.length)]
  }
  
  let bestScore = -Infinity
  let bestMove = emptyCells[0]
  
  for (const index of emptyCells) {
    const newBoard = [...board]
    newBoard[index] = 'O'
    const score = minimax(newBoard, 0, false, -Infinity, Infinity)
    
    if (score > bestScore) {
      bestScore = score
      bestMove = index
    }
  }
  
  return bestMove
}

