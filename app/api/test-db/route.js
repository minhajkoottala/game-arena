import dbConnect from '../../../lib/mongodb'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const conn = await dbConnect()
    return NextResponse.json(
      { 
        message: 'MongoDB connected successfully!',
        database: conn.connection.db.databaseName,
        status: 'connected'
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('MongoDB Connection Error:', error)
    return NextResponse.json(
      { 
        error: 'MongoDB connection failed',
        message: error.message,
        details: error.toString()
      },
      { status: 500 }
    )
  }
}
