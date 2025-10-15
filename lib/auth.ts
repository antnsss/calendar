import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { findUserByEmail, createUser, findUserById } from './db-json'

const JWT_SECRET = process.env.JWT_SECRET!

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is not defined in environment variables')
}

export interface JWTPayload {
  userId: string
  email: string
  name?: string
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): JWTPayload {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as unknown as JWTPayload
    
    if (!decoded.userId || !decoded.email) {
      throw new Error('Invalid token payload')
    }
    
    return decoded
  } catch (error) {
    throw new Error('Invalid or expired token')
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}