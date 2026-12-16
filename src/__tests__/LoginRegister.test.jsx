import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext.jsx'
import Login from '../pages/Login.jsx'
import Register from '../pages/Register.jsx'

describe('Login and Register UI & validation', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  test('renders login form and validates missing credentials', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Login' }))
    expect(screen.getByText('Enter both an email and a password.')).toBeInTheDocument()
  })

  test('shows validation messages on Register form when fields are invalid', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <AuthProvider>
          <Register />
        </AuthProvider>
      </MemoryRouter>
    )

    await user.type(screen.getByLabelText('Email'), 'bad-email')
    await user.type(screen.getByLabelText('Password'), '123')
    await user.click(screen.getByRole('button', { name: 'Create Account' }))

    expect(screen.getByText((t) => t.includes('Full name is required'))).toBeInTheDocument()
    expect(screen.getByText((t) => t.includes('Enter a valid email address'))).toBeInTheDocument()
    expect(screen.getByText((t) => t.includes('Password must be at least 6 characters'))).toBeInTheDocument()
  })
})
