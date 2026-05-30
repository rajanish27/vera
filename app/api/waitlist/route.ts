import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, country, pain_point, willingness } = body

    // Validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Name must be at least 2 characters' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address' },
        { status: 400 }
      )
    }

    // Insert into Supabase
    const { error } = await supabase.from('waitlist').insert([
      {
        name: name.trim(),
        email: email.trim(),
        country,
        pain_point,
        willingness,
      },
    ])

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json(
          { success: true, message: 'already_registered' },
          { status: 200 }
        )
      }
      
      console.error('Supabase error:', error)
      return NextResponse.json(
        { success: false, error: 'Something went wrong saving your entry.' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: true, message: 'registered' },
      { status: 201 }
    )
  } catch (error) {
    console.error('Waitlist API error:', error)
    return NextResponse.json(
      { success: false, error: 'Something went wrong.' },
      { status: 500 }
    )
  }
}
