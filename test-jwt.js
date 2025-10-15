const jwt = require('jsonwebtoken')

const JWT_SECRET = "super_secret_jwt_key_2024_minimum_32_characters_long_here"

// Тест генерації токена
const payload = { userId: 'test123', email: 'test@test.com' }
const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })

console.log('🔐 Тест JWT токена:')
console.log('Токен:', token)

// Тест верифікації
try {
  const decoded = jwt.verify(token, JWT_SECRET)
  console.log('✅ Токен валідний:', decoded)
} catch (error) {
  console.log('❌ Помилка верифікації:', error.message)
}