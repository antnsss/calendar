import { redirect } from 'next/navigation'

import { RegisterForm } from '@/components/auth/RegisterForm'
import Link from 'next/link'
import { getCurrentUser } from '@/app/actions/auth'

export default async function RegisterPage() {
  const user = await getCurrentUser()
  
  if (user) {
    redirect('/calendar')
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Створити акаунт
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Або{' '}
            <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
              увійти в існуючий акаунт
            </Link>
          </p>
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}