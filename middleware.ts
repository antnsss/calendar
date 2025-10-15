import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from '@/lib/auth'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  const { pathname } = request.nextUrl

  // Маршрути, які потребують аутентифікації
  const protectedRoutes = ['/calendar', '/events', '/dashboard']
  // Маршрути для гостей (не аутентифікованих)
  const guestRoutes = ['/login', '/register']

  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  )
  const isGuestRoute = guestRoutes.some(route => 
    pathname.startsWith(route)
  )

  // Перевіряємо валідність токена
  let isValidToken = false
  if (token) {
    try {
      verifyToken(token)
      isValidToken = true
    } catch (error) {
      isValidToken = false
    }
  }

  // Якщо користувач не аутентифікований і намагається отримати доступ до захищеного маршруту
  if (!isValidToken && isProtectedRoute) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Якщо користувач аутентифікований і намагається отримати доступ до маршрутів для гостей
  if (isValidToken && isGuestRoute) {
    return NextResponse.redirect(new URL('/calendar', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}