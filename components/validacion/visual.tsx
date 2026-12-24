export function EyebrowBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="mdk-badge-live inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/40 bg-primary/10">
      <span className="mdk-badge-dot h-1.5 w-1.5 rounded-full bg-primary" />
      <span className="text-[10px] sm:text-xs font-semibold tracking-[0.14em] text-primary uppercase">
        {children}
      </span>
    </div>
  )
}

export function CompactQuote({
  tag,
  quote,
  attribution,
}: {
  tag: string
  quote: string
  attribution: string
}) {
  return (
    <figure className="mdk-spotlight mt-3 rounded-xl border border-primary/25 bg-background/70 p-3 sm:p-4 border-l-4 border-l-primary">
      <p className="text-[10px] uppercase tracking-[0.16em] text-primary mb-2">{tag}</p>
      <blockquote className="text-sm text-foreground leading-snug">“{quote}”</blockquote>
      <figcaption className="mt-2 text-xs text-muted-foreground">{attribution}</figcaption>
    </figure>
  )
}

export function PressHeadline({
  tag,
  quote,
  attribution,
}: {
  tag: string
  quote: string
  attribution: string
}) {
  return (
    <div className="mdk-spotlight mdk-press-glow relative rounded-2xl border border-primary/30 bg-[#0f0f0f] p-5 sm:p-8 border-l-4 border-l-primary">
      <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-primary mb-4">{tag}</p>
      <p className="font-display text-3xl sm:text-5xl leading-[1.1] text-foreground text-balance">
        <span className="text-primary mr-2">“</span>
        {quote}
        <span className="text-primary">”</span>
      </p>
      <p className="mt-4 text-sm text-muted-foreground">{attribution}</p>
    </div>
  )
}
