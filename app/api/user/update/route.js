import dbConnect from '../../../../lib/mongodb'
import User from '../../../../models/User'
import jwt from 'jsonwebtoken'
import { NextResponse } from 'next/server'

export async function PUT(request) {
  try {
    await dbConnect()
    const token = request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const { username, studyingIn, avatarUrl } = await request.json()

    const updatedUser = await User.findByIdAndUpdate(
      decoded.id,
      { username, studyingIn, avatarUrl },
      { new: true, runValidators: true }
    ).select('-password')

    return NextResponse.json({ user: updatedUser }, { status: 200 })
  } catch (error) {
    console.error('Update Error:', error)
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  }
}
