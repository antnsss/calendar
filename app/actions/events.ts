'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getCurrentUser } from './auth'
import { createEvent as createEventInDB, getEventsByUserId, updateEvent as updateEventInDB, deleteEvent as deleteEventInDB } from '@/lib/db-json'

export async function createEvent(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) {
    redirect('/login')
  }

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const date = formData.get('date') as string
  const importance = formData.get('importance') as string

  if (!title || !date) {
    return { error: 'Назва та дата обовʼязкові' }
  }

  try {
    const event = await createEventInDB({
      title,
      description: description || '',
      date: new Date(date).toISOString(),
      importance: importance as 'NORMAL' | 'IMPORTANT' | 'CRITICAL',
      userId: user.id
    })

    revalidatePath('/calendar')
    return { success: true, event }
  } catch (error) {
    console.error('Create event error:', error)
    return { error: 'Помилка при створенні події' }
  }
}

export async function getEvents(filters?: {
  importance?: string
  search?: string
}) {
  const user = await getCurrentUser()
  if (!user) {
    return []
  }

  try {
    let events = await getEventsByUserId(user.id)

    // Застосовуємо фільтри
    if (filters?.importance && filters.importance !== 'ALL') {
      events = events.filter(event => event.importance === filters.importance)
    }

    if (filters?.search) {
      const searchLower = filters.search.toLowerCase()
      events = events.filter(event => 
        event.title.toLowerCase().includes(searchLower) ||
        event.description.toLowerCase().includes(searchLower)
      )
    }

    // Сортуємо по даті
    events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

    return events
  } catch (error) {
    console.error('Get events error:', error)
    return []
  }
}

export async function updateEvent(eventId: string, formData: FormData) {
  const user = await getCurrentUser()
  if (!user) {
    redirect('/login')
  }

  try {
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const date = formData.get('date') as string
    const importance = formData.get('importance') as string

    const updates = {
      title,
      description: description || '',
      date: new Date(date).toISOString(),
      importance: importance as 'NORMAL' | 'IMPORTANT' | 'CRITICAL',
    }

    const event = await updateEventInDB(eventId, updates, user.id)

    if (!event) {
      return { error: 'Подія не знайдена' }
    }

    revalidatePath('/calendar')
    return { success: true, event }
  } catch (error) {
    console.error('Update event error:', error)
    return { error: 'Помилка при оновленні події' }
  }
}

export async function deleteEvent(eventId: string) {
  const user = await getCurrentUser()
  if (!user) {
    redirect('/login')
  }

  try {
    const success = await deleteEventInDB(eventId, user.id)

    if (!success) {
      return { error: 'Подія не знайдена' }
    }

    revalidatePath('/calendar')
    return { success: true }
  } catch (error) {
    console.error('Delete event error:', error)
    return { error: 'Помилка при видаленні події' }
  }
}