import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the initial value and an accessible add button', () => {
    render(<App />)

    expect(screen.getByText('100')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sumar 5' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Sumar 5' })).toHaveAttribute('type', 'button')
  })

  it('adds 5 to the current value on every click', async () => {
    const user = userEvent.setup()
    render(<App />)

    const button = screen.getByRole('button', { name: 'Sumar 5' })

    await user.click(button)
    expect(screen.getByText('105')).toBeInTheDocument()

    await user.click(button)
    expect(screen.getByText('110')).toBeInTheDocument()

    await user.click(button)
    expect(screen.getByText('115')).toBeInTheDocument()
  })

  it('keeps the displayed value synchronized with the button action', async () => {
    const user = userEvent.setup()
    render(<App />)

    const value = screen.getByText('100')
    const button = screen.getByRole('button', { name: 'Sumar 5' })

    await user.click(button)

    expect(value).toHaveTextContent('105')
    expect(screen.queryByText('100')).not.toBeInTheDocument()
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
