'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Search } from 'lucide-react'

export function EventFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [importance, setImportance] = useState(searchParams.get('importance') || 'ALL')

  const handleFilter = () => {
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (importance !== 'ALL') params.set('importance', importance)
    
    router.push(`/calendar?${params.toString()}`)
  }

  const clearFilters = () => {
    setSearch('')
    setImportance('ALL')
    router.push('/calendar')
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
            Пошук
          </label>
          <div className="relative">
            <input
              type="text"
              id="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Пошук подій..."
              className="block w-full rounded-md border border-gray-300 pl-10 pr-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div>
          <label htmlFor="importance" className="block text-sm font-medium text-gray-700 mb-1">
            Важливість
          </label>
          <select
            id="importance"
            value={importance}
            onChange={(e) => setImportance(e.target.value)}
            className="block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="ALL">Всі</option>
            <option value="NORMAL">Звичайна</option>
            <option value="IMPORTANT">Важлива</option>
            <option value="CRITICAL">Критична</option>
          </select>
        </div>

        <div className="flex items-end gap-2">
          <Button onClick={handleFilter} className="flex-1">
            Застосувати
          </Button>
          <Button variant="outline" onClick={clearFilters}>
            Очистити
          </Button>
        </div>
      </div>
    </div>
  )
}