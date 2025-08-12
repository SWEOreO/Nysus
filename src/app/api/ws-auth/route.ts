import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken'

const WS_JWT_SECRET = process.env.WEBSOCKET_JWT_SECRET!

export async function GET() {
  // Check if user is authenticated
  const supabase = await createClient()
  
  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Generate token (1 day)
  const token = jwt.sign(
    { 
      exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60)
    },
    WS_JWT_SECRET
  )

  return NextResponse.json({ token })
} 