import { useEffect, useState } from 'react'
import './App.css'

const EMPTY_BOARD = Array(9).fill(null)
const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function getGameResult(board) {
  for (const line of WINNING_LINES) {
    const [first, second, third] = line
    if (board[first] && board[first] === board[second] && board[first] === board[third]) {
      return { winner: board[first], line }
    }
  }

  return board.every(Boolean) ? { winner: null, line: [], draw: true } : null
}

function App() {
  const [board, setBoard] = useState(EMPTY_BOARD)
  const [currentPlayer, setCurrentPlayer] = useState('X')
  const [scores, setScores] = useState(() => {
    const savedScores = localStorage.getItem('tic-tac-toe-scores')

    if (!savedScores) {
      return { X: 0, O: 0, draws: 0 }
    }

    try {
      const parsedScores = JSON.parse(savedScores)
      return {
        X: Number(parsedScores.X) || 0,
        O: Number(parsedScores.O) || 0,
        draws: Number(parsedScores.draws) || 0,
      }
    } catch {
      return { X: 0, O: 0, draws: 0 }
    }
  })
  const [result, setResult] = useState(null)

  useEffect(() => {
    localStorage.setItem('tic-tac-toe-scores', JSON.stringify(scores))
  }, [scores])

  function handleCellClick(index) {
    if (board[index] || result) {
      return
    }

    const nextBoard = [...board]
    nextBoard[index] = currentPlayer
    const nextResult = getGameResult(nextBoard)

    setBoard(nextBoard)

    if (nextResult) {
      setResult(nextResult)
      setScores((currentScores) => ({
        ...currentScores,
        ...(nextResult.draw
          ? { draws: currentScores.draws + 1 }
          : { [nextResult.winner]: currentScores[nextResult.winner] + 1 }),
      }))
      return
    }

    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
  }

  function startNewRound() {
    setBoard(EMPTY_BOARD)
    setCurrentPlayer('X')
    setResult(null)
  }

  function resetScores() {
    setScores({ X: 0, O: 0, draws: 0 })
    startNewRound()
  }

  const status = result
    ? result.draw
      ? "It's a draw!"
      : `Player ${result.winner} wins!`
    : `Player ${currentPlayer}'s turn`

  return (
    <main className="game-shell">
      <section className="game-card" aria-labelledby="game-title">
        <header className="game-header">
          <div>
            <p className="eyebrow">CLASSIC TWO-PLAYER GAME</p>
            <h1 id="game-title">Tic-Tac-Toe</h1>
          </div>
          <div className="turn-badge" aria-live="polite">
            <span className={`mark mark-${result?.winner ?? currentPlayer}`}>
              {result?.winner ?? currentPlayer}
            </span>
            <span>{status}</span>
          </div>
        </header>

        <div className="scoreboard" aria-label="Scoreboard">
          <div className="score-card score-x">
            <span className="score-label"><b>X</b> Player 1</span>
            <strong>{scores.X}</strong>
            <span>Wins</span>
          </div>
          <div className="score-card score-draws">
            <span className="score-label">Draws</span>
            <strong>{scores.draws}</strong>
            <span>Rounds</span>
          </div>
          <div className="score-card score-o">
            <span className="score-label"><b>O</b> Player 2</span>
            <strong>{scores.O}</strong>
            <span>Wins</span>
          </div>
        </div>

        <div className="board" role="grid" aria-label="Tic-tac-toe board">
          {board.map((cell, index) => (
            <button
              key={index}
              type="button"
              role="gridcell"
              className={`cell${result?.line.includes(index) ? ' winning-cell' : ''}`}
              onClick={() => handleCellClick(index)}
              disabled={Boolean(cell) || Boolean(result)}
              aria-label={cell ? `Square ${index + 1}: ${cell}` : `Square ${index + 1}: empty`}
            >
              {cell && <span className={`mark mark-${cell}`}>{cell}</span>}
            </button>
          ))}
        </div>

        <div className="game-actions">
          <button type="button" className="primary-button" onClick={startNewRound}>
            {result ? 'Play again' : 'Restart round'}
          </button>
          <button type="button" className="secondary-button" onClick={resetScores}>
            Reset scores
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
