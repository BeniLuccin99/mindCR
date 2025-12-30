import { NextRequest, NextResponse } from 'next/server'
import { UserController } from '@/lib/controllers/userController'

export async function GET() {
  try {
    const users = await UserController.getAllUsers()
    return NextResponse.json(users)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const user = await UserController.createUser(data)
    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 })
  }
}