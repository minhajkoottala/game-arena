import dbConnect from '../../../../lib/mongodb'
import User from '../../../../models/User'
import jwt from 'jsonwebtoken'
import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    await dbConnect()
    const token = request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const { tokens } = await request.json()

    const user = await User.findById(decoded.id)
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Add tokens
    user.tokens += tokens
    await user.save()

    return NextResponse.json({ 
      message: 'Tokens added successfully', 
      newTotal: user.tokens 
    }, { status: 200 })
  } catch (error) {
    console.error('Add Tokens Error:', error)
    return NextResponse.json({ error: 'Failed to add tokens' }, { status: 500 })
  }
}
