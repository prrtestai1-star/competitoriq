import type { Metadata } from 'next'
import { DemoDashboard } from '@/components/ciq/demo-dashboard'
import { buildDemoAnalysis, DEMO_REQUEST } from '@/lib/demo-data'

export const metadata: Metadata = {
  title: 'Demo Intelligence Dashboard | COMPETITORIQ',
  description: 'Explore the COMPETITORIQ market intelligence dashboard with clearly labeled illustrative sample data.',
}

export default function DashboardPage() {
  return <DemoDashboard result={buildDemoAnalysis(DEMO_REQUEST)} />
}
