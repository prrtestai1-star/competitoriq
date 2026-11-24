import { createHmac, timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'

function sessionToken(password: string) {
  return createHmac('sha256', password).update('competitoriq-dashboard-session-v1').digest('hex')
}

export async function POST(request: Request) {
  const configuredPassword = process.env.DASHBOARD_ACCESS_PASSWORD
  if (!configuredPassword) {
    return NextResponse.json({ error: 'Dashboard access is not configured. Add DASHBOARD_ACCESS_PASSWORD in Vercel.' }, { status: 503 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const supplied = body && typeof body === 'object' && 'password' in body && typeof body.password === 'string'
    ? body.password
    : ''
  const expected = Buffer.from(sessionToken(configuredPassword))
  const actual = Buffer.from(sessionToken(supplied || 'invalid'))
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 })
  }

  const response = NextResponse.json({ ok: true })
  response.cookies.set('ciq_dashboard_session', sessionToken(configuredPassword), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/dashboard',
    maxAge: 60 * 60 * 8,
  })
  return response
}
