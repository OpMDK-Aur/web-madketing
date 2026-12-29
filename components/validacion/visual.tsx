export function EyebrowBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="mdk-badge-live inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/50 bg-[#141414]/70">
      <span className="mdk-badge-dot h-1.5 w-1.5 rounded-full bg-primary" />
      <span className="text-xs font-semibold text-[#FFBC80]">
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
    <figure className="mdk-spotlight mdk-card-quote mt-3 rounded-2xl p-4 sm:p-5">
      <p className="mdk-quote-tag text-xs font-semibold mb-2">{tag}</p>
      <blockquote className="mdk-quote-line text-foreground leading-snug">
        <span className="text-[#7a3000] text-2xl leading-none">“</span>
        {quote}
        <span className="text-[#7a3000] text-2xl leading-none">”</span>
      </blockquote>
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
    <div className="mdk-press mdk-card-press relative rounded-[22px] p-5 sm:p-8">
      <p className="mdk-quote-tag text-xs font-semibold mb-4">{tag}</p>
      <p className="mdk-press-quote leading-snug text-foreground text-balance">
        <span className="text-[#7a3000] mr-2">“</span>
        {quote}
        <span className="text-[#7a3000]">”</span>
      </p>
      <p className="mt-4 text-sm text-muted-foreground">{attribution}</p>
    </div>
  )
}
