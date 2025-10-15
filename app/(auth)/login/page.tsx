import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/app/actions/auth'
import { LoginForm } from '@/components/auth/LoginForm'
import Link from 'next/link'

export default async function LoginPage() {
  const user = await getCurrentUser()
  
  if (user) {
    redirect('/calendar')
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Увійти в акаунт
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Або{' '}
            <Link href="/register" className="font-medium text-blue-600 hover:text-blue-500">
              зареєструвати новий акаунт
            </Link>
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}