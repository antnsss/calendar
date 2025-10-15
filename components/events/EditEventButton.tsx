'use client'

import { useState } from 'react'
import { EventForm } from './EventForm'
import { Button } from '@/components/ui/button'
import { Edit } from 'lucide-react'
import { Event } from '@/types'

interface EditEventButtonProps {
  event: Event
}

export function EditEventButton({ event }: EditEventButtonProps) {
  const [isEditing, setIsEditing] = useState(false)

  // Конвертуємо Event в EventForForm
  const eventForForm = {
    id: event.id,
    title: event.title,
    description: event.description || '',
    date: new Date(event.date).toISOString().slice(0, 16),
    importance: event.importance
  }

  if (isEditing) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white p-6 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <h3 className="text-lg font-semibold mb-4">Редагувати подію</h3>
          <EventForm 
            event={eventForForm} 
            onSuccess={() => setIsEditing(false)} 
          />
        </div>
      </div>
    )
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setIsEditing(true)}
      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
    >
      <Edit className="h-4 w-4" />
    </Button>
  )
}