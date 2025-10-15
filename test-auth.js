const fs = require('fs')
const path = require('path')
const jwt = require('jsonwebtoken')

const dbPath = path.join(process.cwd(), 'data', 'db.json')
const JWT_SECRET = "super_secret_jwt_key_2024_minimum_32_characters_long_here"

console.log('🔐 Testing authentication...')

// Перевірка бази даних
if (fs.existsSync(dbPath)) {
  const data = fs.readFileSync(dbPath, 'utf-8')
  const db = JSON.parse(data)
  
  console.log('📊 Users in database:', db.users.length)
  db.users.forEach(user => {
    console.log(`- ${user.email} (id: ${user.id})`)
    
    // Тест генерації токена
    const token = jwt.sign({ 
      userId: user.id, 
      email: user.email,
      name: user.name 
    }, JWT_SECRET, { expiresIn: '7d' })
    
    console.log(`  Token: ${token.substring(0, 20)}...`)
    
    // Тест верифікації токена
    try {
      const decoded = jwt.verify(token, JWT_SECRET)
      console.log(`  Token valid: ✅`)
    } catch (error) {
      console.log(`  Token invalid: ❌ ${error.message}`)
    }
  })
} else {
  console.log('❌ Database file not found')
}