import fs from 'fs/promises'
import path from 'path'

const DB_PATH = path.join(process.cwd(), 'data', 'db.json')

export interface User {
  id: string
  email: string
  name: string
  password: string
  createdAt: string
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  importance: 'NORMAL' | 'IMPORTANT' | 'CRITICAL'
  userId: string
  createdAt: string
}

interface Database {
  users: User[]
  events: Event[]
}

// Ініціалізація бази даних
async function initDB(): Promise<Database> {
  try {
    await fs.access(DB_PATH)
    const data = await fs.readFile(DB_PATH, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    // Якщо файл не існує, створюємо нову базу
    const initialDB: Database = {
      users: [],
      events: []
    }
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true })
    await fs.writeFile(DB_PATH, JSON.stringify(initialDB, null, 2))
    return initialDB
  }
}

// Збереження бази даних
async function saveDB(data: Database): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2))
}

// Генерація ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const db = await initDB()
  return db.users.find(user => user.email === email) || null
}

export async function createUser(userData: Omit<User, 'id' | 'createdAt'>): Promise<User> {
  const db = await initDB()
  
  const user: User = {
    ...userData,
    id: generateId(),
    createdAt: new Date().toISOString()
  }
  
  db.users.push(user)
  await saveDB(db)
  return user
}

export async function findUserById(id: string): Promise<User | null> {
  const db = await initDB()
  return db.users.find(user => user.id === id) || null
}

export async function createEvent(eventData: Omit<Event, 'id' | 'createdAt'>): Promise<Event> {
  const db = await initDB()
  
  const event: Event = {
    ...eventData,
    id: generateId(),
    createdAt: new Date().toISOString()
  }
  
  db.events.push(event)
  await saveDB(db)
  return event
}

export async function getEventsByUserId(userId: string): Promise<Event[]> {
  const db = await initDB()
  return db.events.filter(event => event.userId === userId)
}

export async function updateEvent(eventId: string, updates: Partial<Event>, userId: string): Promise<Event | null> {
  const db = await initDB()
  const eventIndex = db.events.findIndex(event => event.id === eventId && event.userId === userId)
  
  if (eventIndex === -1) return null
  
  db.events[eventIndex] = { ...db.events[eventIndex], ...updates }
  await saveDB(db)
  return db.events[eventIndex]
}

export async function deleteEvent(eventId: string, userId: string): Promise<boolean> {
  const db = await initDB()
  const eventIndex = db.events.findIndex(event => event.id === eventId && event.userId === userId)
  
  if (eventIndex === -1) return false
  
  db.events.splice(eventIndex, 1)
  await saveDB(db)
  return true
}