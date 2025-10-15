export interface Event {
  id: string
  title: string
  description: string
  date: string
  importance: 'NORMAL' | 'IMPORTANT' | 'CRITICAL'
  userId: string
  createdAt: string
  // Видаліть updatedAt, оскільки його немає в db-json
}

export interface EventForForm {
  id: string
  title: string
  description: string
  date: string
  importance: 'NORMAL' | 'IMPORTANT' | 'CRITICAL'
}

export interface User {
  id: string
  email: string
  name: string
  createdAt: string
}