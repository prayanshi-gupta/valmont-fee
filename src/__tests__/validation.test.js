import {
  isRequired,
  isValidEmail,
  isValidPhone,
  minLength,
  isPositiveNumber,
} from '../utils/validation.js'

describe('Plain JS validation helpers', () => {
  test('isRequired checks non-empty strings', () => {
    expect(isRequired('Valmont')).toBe(true)
    expect(isRequired('   ')).toBe(false)
    expect(isRequired('')).toBe(false)
  })

  test('isValidEmail validates basic @ and dot rules without regex', () => {
    expect(isValidEmail('customer@valmont.com')).toBe(true)
    expect(isValidEmail('invalid-email')).toBe(false)
    expect(isValidEmail('user@domain')).toBe(false)
    expect(isValidEmail('@valmont.com')).toBe(false)
    expect(isValidEmail('user @valmont.com')).toBe(false)
  })

  test('isValidPhone checks length and allowed characters', () => {
    expect(isValidPhone('9876543210')).toBe(true)
    expect(isValidPhone('+91 98765 43210')).toBe(true)
    expect(isValidPhone('12345')).toBe(false)
    expect(isValidPhone('abc1234567')).toBe(false)
  })

  test('minLength and isPositiveNumber work as expected', () => {
    expect(minLength('secret1', 6)).toBe(true)
    expect(minLength('123', 6)).toBe(false)
    expect(isPositiveNumber('250')).toBe(true)
    expect(isPositiveNumber('0')).toBe(false)
    expect(isPositiveNumber('-5')).toBe(false)
  })
})
