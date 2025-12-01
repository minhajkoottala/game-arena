import dbConnect from '../../../../lib/mongodb'
import User from '../../../../models/User'
import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    await dbConnect()
    const { username, password } = await request.json()

    console.log('Signup attempt for username:', username)

    // Check if user exists
    const existingUser = await User.findOne({ username })
    if (existingUser) {
      console.log('Username already exists:', username)
      return NextResponse.json(
        { error: 'Username already taken' },
        { status: 400 }
      )
    }

    // Hash password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    console.log('Creating new user...')
    // Create user
    const newUser = await User.create({
      username,
      password: hashedPassword,
    })

    console.log('User created successfully:', newUser._id)
    return NextResponse.json(
      { message: 'User created successfully', userId: newUser._id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Signup Error Details:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: error.code
    })
    return NextResponse.json(
      { error: 'Internal Server Error', details: error.message },
      { status: 500 }
    )
  }
}
