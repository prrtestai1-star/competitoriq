import { MessagesSquare, ThumbsUp, ThumbsDown, HeartCrack, Sparkle } from 'lucide-react'
import type { AnalysisResult, ThemeShare } from '@/lib/types'
import { BulletList, CardTitle, GlassCard, SectionHeader } from '../primitives'

function ThemeBars({ items, color }: { items: ThemeShare[]; color: string }) {
  const max = Math.max(...items.map((i) => i.share))
  return (
    <ul className="flex flex-col gap-3">
      {items.map((i) => (
        <li key={i.theme}>
          <div className="mb-1 flex justify-between text-sm">
            <span>{i.theme}</span>
            <span className="font-mono tabular-nums text-muted-foreground">{i.share}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5">
            <div className="h-full rounded-full" style={{ width: `${(i.share / max) * 100}%`, background: color }} />
          </div>
        </li>
      ))}
    </ul>
  )
}

export function VoiceSection({ data, demo }: { data: AnalysisResult['voice']; demo: boolean }) {
  const { positive, neutral, negative } = data.sentiment
  return (
    <section aria-labelledby="voice">
      <SectionHeader
        id="voice"
        index="07"
        icon={MessagesSquare}
        title="Customer Voice Intelligence"
        description={`Themes extracted from ${data.reviewsAnalysed.toLocaleString('en-IN')} competitor reviews.`}
        demo={demo}
      />
      <GlassCard className="mb-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-medium">Overall sentiment</span>
          <span className="flex gap-4 font-mono text-xs">
            <span className="text-emerald">{positive}% positive</span>
            <span className="text-muted-foreground">{neutral}% neutral</span>
            <span className="text-destructive">{negative}% negative</span>
          </span>
        </div>
        <div className="flex h-3 overflow-hidden rounded-full" role="img" aria-label={`Sentiment: ${positive}% positive, ${neutral}% neutral, ${negative}% negative`}>
          <div className="bg-emerald" style={{ width: `${positive}%` }} />
          <div className="bg-muted-foreground/40" style={{ width: `${neutral}%` }} />
          <div className="bg-destructive" style={{ width: `${negative}%` }} />
        </div>
      </GlassCard>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <GlassCard>
          <CardTitle icon={ThumbsUp}>Positive themes</CardTitle>
          <ThemeBars items={data.positives} color="var(--emerald)" />
        </GlassCard>
        <GlassCard>
          <CardTitle icon={ThumbsDown}>Common complaints</CardTitle>
          <ThemeBars items={data.complaints} color="var(--destructive)" />
        </GlassCard>
        <GlassCard>
          <CardTitle icon={HeartCrack}>Pain points</CardTitle>
          <BulletList items={data.painPoints} tone="amber" />
        </GlassCard>
        <GlassCard className="border-cyan/25">
          <CardTitle icon={Sparkle}>Unmet needs</CardTitle>
          <BulletList items={data.unmetNeeds} tone="cyan" />
        </GlassCard>
      </div>
    </section>
  )
}
