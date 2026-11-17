'use client'

import { useState } from 'react'
import { Plus, Rocket, Sparkles, X } from 'lucide-react'
import type { AnalysisRequest, Marketplace } from '@/lib/types'
import { DEMO_REQUEST } from '@/lib/demo-data'
import { GlassCard } from './primitives'

const ASIN_PATTERN = /^[A-Z0-9]{10}$/

const MARKETPLACES: { value: Marketplace; label: string }[] = [
  { value: 'amazon.in', label: 'Amazon India (amazon.in)' },
  { value: 'amazon.com', label: 'Amazon US (amazon.com)' },
  { value: 'amazon.co.uk', label: 'Amazon UK (amazon.co.uk)' },
  { value: 'amazon.ae', label: 'Amazon UAE (amazon.ae)' },
]

const CATEGORIES = [
  'Electronics › Headphones › True Wireless Earbuds',
  'Electronics › Mobile Accessories',
  'Home & Kitchen › Kitchen Appliances',
  'Beauty › Skincare',
  'Health & Personal Care',
  'Sports, Fitness & Outdoors',
  'Fashion › Men',
  'Fashion › Women',
  'Toys & Games',
  'Books',
]

const fieldClass =
  'w-full rounded-xl border border-input bg-white/[0.03] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition focus:border-primary/60 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-primary/30'

function Field({
  id,
  label,
  optional,
  hint,
  children,
}: {
  id: string
  label: string
  optional?: boolean
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium">
        {label}
        {optional && <span className="text-xs font-normal text-muted-foreground">Optional</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function AnalysisForm({
  onSubmit,
  error,
}: {
  onSubmit: (request: AnalysisRequest) => void
  error?: string | null
}) {
  const [form, setForm] = useState({
    productName: '',
    marketplace: 'amazon.in' as Marketplace,
    category: '',
    targetPrice: '',
    asin: '',
    description: '',
    email: '',
  })
  const [competitors, setCompetitors] = useState<string[]>([])
  const [asinDraft, setAsinDraft] = useState('')
  const [asinError, setAsinError] = useState<string | null>(null)

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  function addAsin() {
    const value = asinDraft.trim().toUpperCase()
    if (!value) return
    if (!ASIN_PATTERN.test(value)) return setAsinError('ASINs are 10 letters or digits, e.g. B0CHX1W1XY')
    if (competitors.includes(value)) return setAsinError('This ASIN is already added')
    if (competitors.length >= 10) return setAsinError('Up to 10 competitor ASINs')
    setCompetitors((c) => [...c, value])
    setAsinDraft('')
    setAsinError(null)
  }

  function fillDemo() {
    setForm({
      productName: DEMO_REQUEST.productName,
      marketplace: DEMO_REQUEST.marketplace,
      category: DEMO_REQUEST.category,
      targetPrice: String(DEMO_REQUEST.targetPrice),
      asin: '',
      description: DEMO_REQUEST.description ?? '',
      email: DEMO_REQUEST.email,
    })
    setCompetitors(DEMO_REQUEST.competitorAsins)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit({
      productName: form.productName.trim(),
      marketplace: form.marketplace,
      category: form.category.trim(),
      targetPrice: Number(form.targetPrice),
      asin: form.asin.trim().toUpperCase() || undefined,
      competitorAsins: competitors,
      description: form.description.trim() || undefined,
      email: form.email.trim(),
    })
  }

  return (
    <GlassCard className="relative overflow-hidden p-6 md:p-8">
      <div
        className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-violet/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">New intelligence analysis</h2>
          <p className="text-sm text-muted-foreground">Our AI agents research competitors, prices and reviews for you.</p>
        </div>
        <button
          type="button"
          onClick={fillDemo}
          className="inline-flex items-center gap-1.5 rounded-full border border-amber/40 bg-amber/10 px-3 py-1.5 text-xs font-medium text-amber transition hover:bg-amber/20"
        >
          <Sparkles className="size-3.5" aria-hidden="true" />
          Fill with demo product
        </button>
      </div>

      <form onSubmit={handleSubmit} className="relative flex flex-col gap-5">
        <Field id="productName" label="Product name">
          <input
            id="productName"
            required
            maxLength={200}
            value={form.productName}
            onChange={update('productName')}
            placeholder="e.g. AeroPulse ANC Wireless Earbuds"
            className={fieldClass}
          />
        </Field>

        <div className="grid gap-5 md:grid-cols-2">
          <Field id="marketplace" label="Amazon marketplace">
            <select id="marketplace" value={form.marketplace} onChange={update('marketplace')} className={fieldClass}>
              {MARKETPLACES.map((m) => (
                <option key={m.value} value={m.value} className="bg-popover">
                  {m.label}
                </option>
              ))}
            </select>
          </Field>
          <Field id="targetPrice" label="Target selling price (INR)">
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                ₹
              </span>
              <input
                id="targetPrice"
                required
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                value={form.targetPrice}
                onChange={update('targetPrice')}
                placeholder="2499"
                className={`${fieldClass} pl-8 font-mono`}
              />
            </div>
          </Field>
        </div>

        <Field id="category" label="Product category">
          <input
            id="category"
            required
            list="category-options"
            maxLength={200}
            value={form.category}
            onChange={update('category')}
            placeholder="Start typing or pick a category"
            className={fieldClass}
          />
          <datalist id="category-options">
            {CATEGORIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Field>

        <div className="grid gap-5 md:grid-cols-2">
          <Field id="asin" label="Product ASIN" optional hint="If your product is already listed">
            <input
              id="asin"
              maxLength={10}
              pattern="[A-Za-z0-9]{10}"
              value={form.asin}
              onChange={update('asin')}
              placeholder="B0XXXXXXXX"
              className={`${fieldClass} font-mono uppercase`}
            />
          </Field>
          <Field id="email" label="Customer email" hint="We'll send the report here">
            <input
              id="email"
              required
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={update('email')}
              placeholder="you@company.in"
              className={fieldClass}
            />
          </Field>
        </div>

        <Field id="competitorAsin" label="Competitor ASINs" optional hint={asinError ?? 'Press Enter to add. Up to 10.'}>
          <div className="flex gap-2">
            <input
              id="competitorAsin"
              maxLength={10}
              value={asinDraft}
              onChange={(e) => {
                setAsinDraft(e.target.value)
                setAsinError(null)
              }}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.keyCode === 229) return
                e.preventDefault()
                addAsin()
              }}
              aria-invalid={Boolean(asinError)}
              placeholder="B0XXXXXXXX"
              className={`${fieldClass} font-mono uppercase`}
            />
            <button
              type="button"
              onClick={addAsin}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-input bg-white/[0.04] px-4 text-sm font-medium transition hover:border-primary/50 hover:bg-primary/10"
            >
              <Plus className="size-4" aria-hidden="true" />
              Add
            </button>
          </div>
          {competitors.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Added competitor ASINs">
              {competitors.map((asin) => (
                <li
                  key={asin}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan/30 bg-cyan/10 py-1 pl-3 pr-1.5 font-mono text-xs text-cyan"
                >
                  {asin}
                  <button
                    type="button"
                    onClick={() => setCompetitors((c) => c.filter((a) => a !== asin))}
                    className="rounded p-0.5 hover:bg-cyan/20"
                    aria-label={`Remove ${asin}`}
                  >
                    <X className="size-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Field>

        <Field id="description" label="Product description" optional>
          <textarea
            id="description"
            rows={3}
            maxLength={2000}
            value={form.description}
            onChange={update('description')}
            placeholder="Key features, materials, unique selling points..."
            className={`${fieldClass} resize-none`}
          />
        </Field>

        {error && (
          <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="group relative mt-1 inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-primary via-[oklch(0.6_0.22_275)] to-violet px-6 py-4 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] transition hover:shadow-[0_10px_50px_-6px_var(--violet)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
        >
          <Rocket className="size-4 transition group-hover:-translate-y-0.5" aria-hidden="true" />
          Launch AI Intelligence Analysis
        </button>
      </form>
    </GlassCard>
  )
}
