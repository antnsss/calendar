import { getEvents } from '@/app/actions/events'
import { DeleteEventButton } from './DeleteEventButton'
import { EditEventButton } from './EditEventButton'
import { Event } from '@/types'

interface EventListProps {
  filters?: {
    importance?: string
    search?: string
  }
}

export async function EventList({ filters }: EventListProps) {
  const events = await getEvents(filters)

  if (events.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Подій не знайдено
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {events.map((event: Event) => (
        <div
          key={event.id}
          className={`p-4 border rounded-lg ${
            event.importance === 'CRITICAL' 
              ? 'border-red-500 bg-red-50' 
              : event.importance === 'IMPORTANT' 
              ? 'border-orange-500 bg-orange-50' 
              : 'border-gray-300 bg-white'
          }`}
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{event.title}</h3>
              <p className="text-gray-600 mt-1">{event.description || 'Без опису'}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                <span>
                  {new Date(event.date).toLocaleDateString('uk-UA')} о {new Date(event.date).toLocaleTimeString('uk-UA', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  event.importance === 'CRITICAL' 
                    ? 'bg-red-200 text-red-800' 
                    : event.importance === 'IMPORTANT' 
                    ? 'bg-orange-200 text-orange-800' 
                    : 'bg-gray-200 text-gray-800'
                }`}>
                  {event.importance === 'CRITICAL' ? 'Критична' : 
                   event.importance === 'IMPORTANT' ? 'Важлива' : 'Звичайна'}
                </span>
              </div>
            </div>
            <div className="flex gap-2 ml-4">
              <EditEventButton event={event} />
              <DeleteEventButton eventId={event.id} eventTitle={event.title} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}