import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Boton from './Boton'

describe('Boton', () => {
  it('renders the supplied text', () => {
    render(<Boton texto="Aceptar" onClick={() => {}} />)

    expect(screen.getByRole('button', { name: 'Aceptar' })).toBeInTheDocument()
  })

  it('calls onClick when activated', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Boton texto="Continuar" onClick={handleClick} />)

    await user.click(screen.getByRole('button', { name: 'Continuar' }))

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('updates its accessible label when texto changes', () => {
    const { rerender } = render(<Boton texto="Anterior" onClick={() => {}} />)

    expect(screen.getByRole('button', { name: 'Anterior' })).toBeInTheDocument()

    rerender(<Boton texto="Siguiente" onClick={() => {}} />)

    expect(screen.queryByRole('button', { name: 'Anterior' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeInTheDocument()
  })
})
