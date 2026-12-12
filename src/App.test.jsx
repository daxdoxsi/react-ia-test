import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
<<<<<<< HEAD
  it('renders the initial value and an accessible add button', () => {
    render(<App />)

    expect(screen.getByText('100')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sumar 5' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Sumar 5' })).toHaveAttribute('type', 'button')
=======
  beforeEach(() => {
    localStorage.clear()
>>>>>>> a9654e58e44afdb4c9117842d0d8bb58a41f9d96
  })

  it('starts a new game with an empty board and zero scores', () => {
    render(<App />)

    expect(screen.getByText("Player X's turn")).toBeInTheDocument()
    expect(screen.getAllByRole('gridcell')).toHaveLength(9)
    expect(screen.getAllByText('0')).toHaveLength(3)
  })

  it('alternates turns and records a winner', async () => {
    const user = userEvent.setup()
    render(<App />)

    for (const square of [1, 4, 2, 5, 3]) {
      await user.click(screen.getByRole('gridcell', { name: `Square ${square}: empty` }))
    }

    expect(screen.getByText('Player X wins!')).toBeInTheDocument()
    expect(within(screen.getByLabelText('Scoreboard')).getAllByText('1')).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Play again' })).toBeEnabled()
  })

  it('records a draw and starts a fresh round', async () => {
    const user = userEvent.setup()
    render(<App />)

    for (const square of [1, 2, 3, 5, 4, 6, 8, 7, 9]) {
      await user.click(screen.getByRole('gridcell', { name: `Square ${square}: empty` }))
    }

    expect(screen.getByText("It's a draw!")).toBeInTheDocument()
    expect(within(screen.getByLabelText('Scoreboard')).getAllByText('1')).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Play again' }))
    expect(screen.getByText("Player X's turn")).toBeInTheDocument()
  })

  it('resets both player scores and draws', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Reset scores' }))
    expect(screen.getAllByText('0')).toHaveLength(3)
  })

  it('handles repeated clicks through the functional state update', async () => {
    const user = userEvent.setup()
    render(<App />)

    const button = screen.getByRole('button', { name: 'Sumar 5' })

    await user.dblClick(button)
    await user.click(button)

    expect(screen.getByText('115')).toBeInTheDocument()
  })
})
