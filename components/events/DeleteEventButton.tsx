'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { deleteEvent } from '@/app/actions/events'

interface DeleteEventButtonProps {
  eventId: string
  eventTitle: string
}

export function DeleteEventButton({ eventId, eventTitle }: DeleteEventButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      const result = await deleteEvent(eventId)
      if (result?.success) {
        setShowConfirm(false)
  
        window.location.reload()
      } else if (result?.error) {
        console.error('Delete error:', result.error)
      }
    } catch (error) {
      console.error('Delete error:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  if (showConfirm) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white p-6 rounded-lg max-w-md w-full">
          <h3 className="text-lg font-semibold mb-2">Підтвердження видалення</h3>
          <p className="text-gray-600 mb-4">
            Ви впевнені, що хочете видалити подію "{eventTitle}"?
          </p>
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              onClick={() => setShowConfirm(false)}
              disabled={isDeleting}
            >
              Скасувати
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? 'Видалення...' : 'Видалити'}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setShowConfirm(true)}
      className="text-red-600 hover:text-red-700 hover:bg-red-50"
    >
      🗑️
    </Button>
  )
}