import { redirect } from 'next/navigation'

export default function DashboardPage() {
  // Reports are opened from the customer-specific analysis flow, not a global dashboard.
  redirect('/')
}
