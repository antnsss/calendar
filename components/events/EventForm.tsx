'use client'

import { useState } from 'react'
import { createEvent, updateEvent } from '@/app/actions/events'
import { Button } from '@/components/ui/button'
import { EventForForm } from '@/types'

interface EventFormProps {
  event?: EventForForm
  onSuccess?: () => void
}

export function EventForm({ event, onSuccess }: EventFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (formData: FormData) => {
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    try {
      let result
      if (event) {
        result = await updateEvent(event.id, formData)
      } else {
        result = await createEvent(formData)
      }

      if (result?.error) {
        setError(result.error)
      } else if (result?.success) {
        setSuccess(true)
        if (onSuccess) {
          setTimeout(() => onSuccess(), 1000)
        }
      }
    } catch (err) {
      setError('Сталася помилка')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Назва події *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          defaultValue={event?.title}
          required
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700">
          Дата та час *
        </label>
        <input
          type="datetime-local"
          id="date"
          name="date"
          defaultValue={event?.date || ''}
          required
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="importance" className="block text-sm font-medium text-gray-700">
          Важливість
        </label>
        <select
          id="importance"
          name="importance"
          defaultValue={event?.importance || 'NORMAL'}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="NORMAL">Звичайна</option>
          <option value="IMPORTANT">Важлива</option>
          <option value="CRITICAL">Критична</option>
        </select>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Опис
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={event?.description}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {error && (
        <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md">
          {error}
        </div>
      )}

      {success && (
        <div className="text-green-600 text-sm bg-green-50 p-3 rounded-md">
          Подію успішно {event ? 'оновлено' : 'створено'}!
        </div>
      )}

      <div className="flex gap-2">
        <Button
          type="submit"
          disabled={isLoading}
          className="flex-1"
        >
          {isLoading ? 'Збереження...' : event ? 'Оновити' : 'Створити'}
        </Button>
        {onSuccess && (
          <Button
            type="button"
            variant="outline"
            onClick={onSuccess}
          >
            Скасувати
          </Button>
        )}
      </div>
    </form>
  )
}