import { NextResponse } from 'next/server'
import { profile } from '@/lib/data'

interface ContactPayload {
  name?: unknown
  email?: unknown
  message?: unknown
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let body: ContactPayload
  try {
    body = (await request.json()) as ContactPayload
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON payload.' },
      { status: 400 }
    )
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  const errors: Partial<Record<'name' | 'email' | 'message', string>> = {}

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (message.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).'
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, error: 'Please check the highlighted fields.', errors },
      { status: 400 }
    )
  }

  const resendApiKey = process.env.RESEND_API_KEY
  if (resendApiKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ?? 'Portfolio Contact <onboarding@resend.dev>'
    const toEmail = process.env.CONTACT_TO_EMAIL ?? profile.email

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    })

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text()
      console.error('Resend API error:', errorText)
      return NextResponse.json(
        {
          ok: false,
          error: 'Unable to send message right now. Please email directly.',
        },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true, mode: 'email' })
  }

  // Fallback when RESEND_API_KEY is not configured yet
  console.info('Contact form submission (configure RESEND_API_KEY to send email):', {
    name,
    email,
    message,
  })

  return NextResponse.json({ ok: true, mode: 'demo' })
}
