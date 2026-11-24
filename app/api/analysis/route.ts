import { NextResponse } from 'next/server'
import { buildDemoAnalysis } from '@/lib/demo-data'
import type { AnalysisRequest, AnalysisResult, Marketplace } from '@/lib/types'

const MARKETPLACES: Marketplace[] = ['amazon.in', 'amazon.com', 'amazon.co.uk', 'amazon.ae']
const ASIN_PATTERN = /^[A-Z0-9]{10}$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function parseRequest(body: unknown): { data?: AnalysisRequest; error?: string } {
  if (!body || typeof body !== 'object') return { error: 'Invalid request body.' }
  const raw = body as Record<string, unknown>

  const productName = clean(raw.productName, 200)
  const category = clean(raw.category, 200)
  const email = clean(raw.email, 254).toLowerCase()
  const description = clean(raw.description, 2000)
  const asin = clean(raw.asin, 10).toUpperCase()
  const marketplace = raw.marketplace as Marketplace
  const targetPrice = Number(raw.targetPrice)
  const competitorAsins = Array.isArray(raw.competitorAsins)
    ? [...new Set(raw.competitorAsins.map((a) => clean(a, 10).toUpperCase()).filter(Boolean))]
    : []

  if (!productName) return { error: 'Product name is required.' }
  if (!category) return { error: 'Product category is required.' }
  if (!MARKETPLACES.includes(marketplace)) return { error: 'Unsupported marketplace.' }
  if (!Number.isFinite(targetPrice) || targetPrice <= 0 || targetPrice > 10_000_000)
    return { error: 'Target price must be a positive number.' }
  if (asin && !ASIN_PATTERN.test(asin)) return { error: 'Product ASIN must be 10 letters or digits.' }
  if (competitorAsins.length > 10) return { error: 'Up to 10 competitor ASINs are supported.' }
  if (competitorAsins.some((a) => !ASIN_PATTERN.test(a)))
    return { error: 'Each competitor ASIN must be 10 letters or digits.' }
  if (!EMAIL_PATTERN.test(email)) return { error: 'A valid email is required.' }

  return {
    data: {
      productName,
      category,
      email,
      description: description || undefined,
      asin: asin || undefined,
      marketplace,
      targetPrice: Math.round(targetPrice),
      competitorAsins,
    },
  }
}

/**
 * Server-side integration point for the n8n API Gateway.
 * Credentials stay on the server; the browser only talks to this route.
 * Set N8N_API_GATEWAY_URL (and optionally N8N_API_KEY) to switch from demo data to live analysis.
 */
export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 })
  }

  const { data, error } = parseRequest(body)
  if (!data) return NextResponse.json({ error }, { status: 400 })

  const gatewayUrl = process.env.N8N_API_GATEWAY_URL
  if (!gatewayUrl) {
    return NextResponse.json(buildDemoAnalysis(data))
  }

  try {
    const response = await fetch(gatewayUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
       ...(process.env.N8N_API_GATEWAY_KEY
  ? { 'X-API-Key': process.env.N8N_API_GATEWAY_KEY }
  : {}),
      },
      body: JSON.stringify({
  product_name: data.productName,
  marketplace: data.marketplace,
  category: data.category,
  target_price: data.targetPrice,
  currency: 'INR',
  competitor_asins: data.competitorAsins,
  asin: data.asin ?? '',
  email: data.email,
  description: data.description ?? '',
}),
      signal: AbortSignal.timeout(120_000),
      cache: 'no-store',
    })

  if (!response.ok) {
  const gatewayError = await response.text()

  console.error('N8N GATEWAY ERROR:', {
    status: response.status,
    response: gatewayError.slice(0, 2000),
  })

  return NextResponse.json(
    {
      error: 'n8n gateway failed',
      gatewayStatus: response.status,
      details: gatewayError.slice(0, 1000),
    },
    { status: 502 }
  )
}

    const result = (await response.json()) as AnalysisResult
    return NextResponse.json({ ...result, source: 'live', request: data })
  } catch {
    return NextResponse.json({ error: 'The analysis service is unavailable. Please try again.' }, { status: 504 })
  }
}
