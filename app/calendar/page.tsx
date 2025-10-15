import { redirect } from 'next/navigation'
import { getCurrentUser } from '../actions/auth'
import { EventList } from '@/components/events/EventList'
import { CreateEventButton } from '@/components/events/CreateEventButton'
import { EventFilters } from '@/components/events/EventFilters'


export default async function CalendarPage({
  searchParams
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/login')
  }

  const filters = {
    importance: searchParams.importance as string,
    search: searchParams.search as string
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Календар подій</h1>
              <p className="text-gray-600">Вітаємо, {user.name || user.email}!</p>
            </div>
        
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">Мої події</h2>
            <CreateEventButton />
          </div>
          
          <EventFilters />
          <EventList filters={filters} />
        </div>
      </main>
    </div>
  )
}