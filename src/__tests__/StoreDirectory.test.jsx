import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import StoreDirectory from '../pages/customer/StoreDirectory.jsx'

describe('Store Directory filtering and search', () => {
  test('filters stores by search query and opens store modal', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <StoreDirectory />
      </MemoryRouter>
    )

    const searchInput = screen.getByPlaceholderText('Search stores...')
    await user.type(searchInput, 'Aurelia')

    expect(screen.getByText('Aurelia')).toBeInTheDocument()
    expect(screen.queryByText('Luxe & Co.')).not.toBeInTheDocument()

    await user.click(screen.getByText('Aurelia'))
    expect(screen.getByText('Tailored eveningwear and ready-to-wear')).toBeInTheDocument()
  })
})
