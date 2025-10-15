import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { getCurrentUser } from './actions/auth'

import './globals.css'
import { AuthProvider } from '@/components/auth/AuthProvider'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Event Planner',
  description: 'Планувальник подій з календарем',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Отримуємо користувача на сервері
  const user = await getCurrentUser()

  return (
    <html lang="uk" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <AuthProvider initialUser={user}>
          <div className="min-h-screen bg-gray-50">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}