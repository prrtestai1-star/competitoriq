import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

type AgentReport = {
  id: string
  analysis_id: string
  agent_id: string
  agent_name: string
  status: string
  output_text: string | null
  structured_output: Record<string, unknown> | null
  created_at: string
}

type Analysis = {
  id: string
  product_name: string
  product_category: string | null
  target_market: string | null
  sales_platform: string | null
  target_price: number | null
  currency: string | null
  status: string
  created_at: string
  completed_at: string | null
}

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  // UUIDs are unguessable report links; never accept arbitrary table/query parameters.
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return NextResponse.json({ error: 'Invalid analysis ID.' }, { status: 400 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json({ error: 'Report service is not configured.' }, { status: 503 })
  }

  const headers = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` }
  const reportUrl = new URL('/rest/v1/agent_reports', supabaseUrl)
  reportUrl.search = new URLSearchParams({
    select: 'id,analysis_id,agent_id,agent_name,status,output_text,structured_output,created_at',
    analysis_id: `eq.${id}`,
    agent_id: 'in.(chief-intelligence-agent,CHIEF_INTELLIGENCE_AGENT)',
    order: 'created_at.desc',
    limit: '1',
  }).toString()

  try {
    const [reportResponse, analysisResponse] = await Promise.all([
      fetch(reportUrl, { headers, cache: 'no-store' }),
      (() => {
        const url = new URL('/rest/v1/analyses', supabaseUrl)
        url.search = new URLSearchParams({
          select: 'id,product_name,product_category,target_market,sales_platform,target_price,currency,status,created_at,completed_at',
          id: `eq.${id}`,
          limit: '1',
        }).toString()
        return fetch(url, { headers, cache: 'no-store' })
      })(),
    ])

    if (!reportResponse.ok || !analysisResponse.ok) {
      return NextResponse.json({ error: 'Could not retrieve this analysis.' }, { status: 502 })
    }

    const [reports, analyses] = await Promise.all([
      reportResponse.json() as Promise<AgentReport[]>,
      analysisResponse.json() as Promise<Analysis[]>,
    ])
    const analysis = analyses[0]
    if (!analysis) return NextResponse.json({ error: 'Analysis not found.' }, { status: 404 })

    const report = reports[0]
    if (!report) {
      return NextResponse.json({
        status: analysis.status,
        ready: false,
        analysis: {
          id: analysis.id,
          productName: analysis.product_name,
          category: analysis.product_category,
          marketplace: analysis.sales_platform || analysis.target_market,
          targetPrice: analysis.target_price,
          currency: analysis.currency || 'INR',
        },
      }, { headers: { 'Cache-Control': 'no-store' } })
    }

    return NextResponse.json({
      ready: Boolean(report.output_text),
      status: report.status,
      analysisStatus: analysis.status,
      analysis: {
        id: analysis.id,
        productName: analysis.product_name,
        category: analysis.product_category,
        marketplace: analysis.sales_platform || analysis.target_market,
        targetPrice: analysis.target_price,
        currency: analysis.currency || 'INR',
      },
      report: {
        id: report.id,
        agentName: report.agent_name,
        status: report.status,
        outputText: report.output_text,
        structuredOutput: report.structured_output || {},
        createdAt: report.created_at,
      },
    }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return NextResponse.json({ error: 'Report service is temporarily unavailable.' }, { status: 502 })
  }
}
