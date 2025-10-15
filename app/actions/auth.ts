'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/db'
import { hashPassword, verifyPassword, generateToken } from '@/lib/auth'

export async function register(formData: FormData) {
  console.log(' Registration started...')
  
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const name = formData.get('name') as string

  console.log(' Email:', email)
  console.log(' Name:', name)

  if (!email || !password) {
    console.log(' Missing email or password')
    return { error: 'Email та пароль обовʼязкові' }
  }

  if (password.length < 6) {
    console.log(' Password too short')
    return { error: 'Пароль повинен містити至少 6 символів' }
  }

  try {
    console.log(' Checking for existing user...')
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      console.log(' User already exists')
      return { error: 'Користувач з таким email вже існує' }
    }

    console.log(' Hashing password...')
    const hashedPassword = await hashPassword(password)

    console.log(' Creating user...')
    const user = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
      }
    })

    console.log(' User created:', user.id)

    console.log(' Generating JWT token...')
    const token = generateToken({ 
      userId: user.id, 
      email: user.email,
      name: user.name || undefined
    })
    
    console.log(' Setting cookie...')
    const cookieStore = await cookies()
    cookieStore.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 
    })

    console.log('Registration successful')
    revalidatePath('/')
    return { success: true, user: { id: user.id, email: user.email, name: user.name } }
  } catch (error) {
    console.error('Registration error:', error)
    return { error: 'Помилка при реєстрації: ' + (error as Error).message }
  }
}

export async function login(formData: FormData) {
  console.log('Login started...')
  
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  console.log('Email:', email)

  if (!email || !password) {
    console.log('Missing email or password')
    return { error: 'Email та пароль обовʼязкові' }
  }

  try {
    console.log('Finding user...')
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      console.log('User not found')
      return { error: 'Невірний email або пароль' }
    }

    console.log('Verifying password...')
    const isValidPassword = await verifyPassword(password, user.password)

    if (!isValidPassword) {
      console.log('Invalid password')
      return { error: 'Невірний email або пароль' }
    }

    console.log('Generating JWT token...')
    const token = generateToken({ 
      userId: user.id, 
      email: user.email,
      name: user.name || undefined
    })
    
    console.log('Setting cookie...')
    const cookieStore = await cookies()
    cookieStore.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 
    })

    console.log('Login successful')
    revalidatePath('/')
    return { success: true, user: { id: user.id, email: user.email, name: user.name } }
  } catch (error) {
    console.error('Login error:', error)
    return { error: 'Помилка при вході: ' + (error as Error).message }
  }
}

export async function logout() {
  console.log('🚪 Logging out...')
  
  try {
    const cookieStore = await cookies()
    cookieStore.delete('token')
    
    console.log('Logout successful')
    revalidatePath('/')
    redirect('/login') 
  } catch (error) {
    console.error('Logout error:', error)
    redirect('/login')
  }
}

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')?.value

  if (!token) {
    return null
  }

  try {
    const { verifyToken } = await import('@/lib/auth')
    const payload = verifyToken(token)
    
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, email: true, name: true }
    })

    return user
  } catch (error) {
    return null
  }
}

export async function validateToken() {
  console.log('Validating token...')
  
  const user = await getCurrentUser()
  const isValid = !!user
  
  console.log('Token validation result:', isValid)
  return { isValid, user }
}

export async function updateProfile(formData: FormData) {
  console.log('👤 Updating profile...')
  
  const user = await getCurrentUser()
  if (!user) {
    console.log('User not authenticated')
    return { error: 'Необхідна авторизація' }
  }

  const name = formData.get('name') as string
  const currentPassword = formData.get('currentPassword') as string
  const newPassword = formData.get('newPassword') as string

  try {
    const updateData: any = {}
    
    if (name) {
      updateData.name = name
    }

    if (newPassword) {
      if (!currentPassword) {
        return { error: 'Для зміни пароля введіть поточний пароль' }
      }


      const existingUser = await prisma.user.findUnique({
        where: { id: user.id }
      })

      if (!existingUser) {
        return { error: 'Користувач не знайдений' }
      }

      const isCurrentPasswordValid = await verifyPassword(currentPassword, existingUser.password)
      if (!isCurrentPasswordValid) {
        return { error: 'Невірний поточний пароль' }
      }

      updateData.password = await hashPassword(newPassword)
    }

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: updateData,
      select: { id: true, email: true, name: true }
    })

    console.log('Profile updated successfully')
    revalidatePath('/profile')
    return { success: true, user: updatedUser }
  } catch (error) {
    console.error('Profile update error:', error)
    return { error: 'Помилка при оновленні профілю' }
  }
}

export async function getCurrentUserId() {
  const user = await getCurrentUser()
  return user?.id
}