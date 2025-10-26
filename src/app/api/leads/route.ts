import { NextRequest, NextResponse } from 'next/server'
import { addMockLead } from '@/lib/mock-data'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const { name, phone, email, listingId, projectId, source } = body
    
    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Name and phone are required' },
        { status: 400 }
      )
    }
    
    // Validate phone format (Russian phone)
    const phoneRegex = /^(\+7|8|7)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
      return NextResponse.json(
        { error: 'Invalid phone format' },
        { status: 400 }
      )
    }
    
    // Validate email if provided
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { error: 'Invalid email format' },
          { status: 400 }
        )
      }
    }
    
    // Create lead
    const lead = addMockLead({
      name,
      phone,
      email,
      listingId,
      projectId,
      source: source || 'website',
      message: body.message,
      utm: body.utm
    })
    
    // Log lead creation
    console.log('Lead created:', lead)
    
    // In production, you might want to send email notification here
    
    return NextResponse.json({
      success: true,
      leadId: lead.id,
      message: 'Заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.'
    })
  } catch (error) {
    console.error('Error creating lead:', error)
    return NextResponse.json(
      { error: 'Failed to create lead' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}