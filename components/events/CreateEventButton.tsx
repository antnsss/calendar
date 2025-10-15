'use client'

import { useState } from 'react'
import { EventForm } from './EventForm'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export function CreateEventButton() {
  const [isCreating, setIsCreating] = useState(false)

  if (isCreating) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white p-6 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <h3 className="text-lg font-semibold mb-4">Створити подію</h3>
          <EventForm onSuccess={() => setIsCreating(false)} />
        </div>
      </div>
    )
  }

  return (
    <Button onClick={() => setIsCreating(true)}>
      <Plus className="h-4 w-4 mr-2" />
      Нова подія
    </Button>
  )
}