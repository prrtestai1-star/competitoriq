import type { Metadata } from 'next'
import { IntelligenceWorkspace } from '@/components/ciq/intelligence-workspace'

export const metadata: Metadata = {
  title: 'Intelligence Dashboard | COMPETITORIQ',
  description: 'View evidence-backed market intelligence and analysis reports in COMPETITORIQ.',
}

export default function DashboardPage() {
  return <IntelligenceWorkspace />
}
