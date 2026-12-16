import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import RestaurantDirectory from '../pages/customer/RestaurantDirectory.jsx'

describe('Restaurant Directory Pop-up Menu', () => {
  test('opens a pop-up menu modal when clicking View Menu and filters by menu category', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <RestaurantDirectory />
      </MemoryRouter>
    )

    expect(screen.getByText('Le Jardin')).toBeInTheDocument()
    const viewButtons = screen.getAllByRole('button', { name: 'View Menu' })
    await user.click(viewButtons[0])

    expect(screen.getByText('Le Jardin — Menu')).toBeInTheDocument()
    expect(screen.getByText('French Onion Soup')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Desserts' }))
    expect(screen.getByText('Vanilla Creme Brulee')).toBeInTheDocument()
    expect(screen.queryByText('French Onion Soup')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close Menu' }))
    expect(screen.queryByText('Le Jardin — Menu')).not.toBeInTheDocument()
  })
})
