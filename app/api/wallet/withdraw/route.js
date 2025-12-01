import dbConnect from '../../../../lib/mongodb'
import User from '../../../../models/User'
import Withdrawal from '../../../../models/Withdrawal'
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
    const { tokens, amount, upi } = await request.json()

    const user = await User.findById(decoded.id)
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    if (user.tokens < tokens) {
      return NextResponse.json({ error: 'Insufficient tokens' }, { status: 400 })
    }

    // Deduct tokens
    user.tokens -= tokens
    await user.save()

    // Log withdrawal
    await Withdrawal.create({
      userId: user._id,
      tokens,
      amount,
      upi,
      message: `User ${user.email} requested withdrawal of ${tokens} tokens for ₹${amount}`
    })

    return NextResponse.json({ message: 'Withdrawal successful', tokens: user.tokens }, { status: 200 })
  } catch (error) {
    console.error('Withdrawal Error:', error)
    return NextResponse.json({ error: 'Withdrawal failed' }, { status: 500 })
  }
}
