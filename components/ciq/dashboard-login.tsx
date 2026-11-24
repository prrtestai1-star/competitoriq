'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function DashboardLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const router = useRouter()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/dashboard-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const body = await response.json()
      if (!response.ok) {
        setError(body.error || 'Unable to sign in.')
        return
      }
      router.refresh()
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-[#080d19] px-4 text-slate-100">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-7">
        <p className="font-mono text-xs tracking-[0.28em] text-cyan-300">COMPETITORIQ</p>
        <h1 className="mt-3 text-2xl font-semibold">Dashboard sign in</h1>
        <p className="mt-2 text-sm text-slate-400">Enter your private dashboard password to view saved intelligence reports.</p>
        <label htmlFor="dashboard-password" className="mt-6 block text-sm text-slate-300">Dashboard password</label>
        <input id="dashboard-password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 px-3 py-3 outline-none focus:border-cyan-300" />
        {error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}
        <button disabled={busy} className="mt-5 w-full rounded-lg bg-cyan-300 px-4 py-3 font-semibold text-slate-950 disabled:opacity-50">{busy ? 'Signing in…' : 'Open dashboard'}</button>
      </form>
    </main>
  )
}
