const HIGHLIGHTS: Record<string, string[]> = {
  "Para el equipo de ventas el lead barato es nada o a veces el lead caro lo es todo.": [
    "lead barato es nada",
    "lead caro lo es todo",
  ],
  "A mí me pone loco la conversación de los leads no son de calidad. Okay, definamos calidad, vamos a la tecnología.": [
    "definamos calidad",
  ],
  "Muchas veces la publicidad entra en un agujero negro de puse plata, salieron ventas y en el medio de eso hay un montón de etapas.": [
    "agujero negro",
  ],
  "La inversión en tecnología en ventas creció un 53% en la última década, pero la adopción efectiva sigue siendo todavía muy baja.": [
    "53%",
  ],
}

function HighlightedQuote({ quote }: { quote: string }) {
  const marks = HIGHLIGHTS[quote] ?? []
  if (marks.length === 0) return quote

  const pattern = new RegExp(`(${marks.map((mark) => mark.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g")
  return quote.split(pattern).map((part, index) =>
    marks.includes(part) ? (
      <mark key={`${part}-${index}`} className="mdk-tabloid-hit">
        {part}
      </mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  )
}

function episodeSeal(tag: string) {
  const match = tag.match(/EP\.\s*\d+/i)
  return match ? match[0].toUpperCase() : "MDK"
}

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
    <figure className="mdk-tabloid mt-4">
      <p className="mdk-tabloid-ribbon">{tag}</p>
      <span className="mdk-tabloid-seal" aria-hidden="true">{episodeSeal(tag)}</span>
      <blockquote className="mdk-tabloid-quote font-display">
        <span className="mdk-tabloid-mark" aria-hidden="true">“</span>
        <HighlightedQuote quote={quote} />
        <span className="mdk-tabloid-mark" aria-hidden="true">”</span>
      </blockquote>
      <figcaption className="mdk-tabloid-byline">{attribution}</figcaption>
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
    <figure className="mdk-tabloid">
      <p className="mdk-tabloid-ribbon">{tag}</p>
      <span className="mdk-tabloid-seal" aria-hidden="true">{episodeSeal(tag)}</span>
      <blockquote className="mdk-tabloid-quote font-display">
        <span className="mdk-tabloid-mark" aria-hidden="true">“</span>
        <HighlightedQuote quote={quote} />
        <span className="mdk-tabloid-mark" aria-hidden="true">”</span>
      </blockquote>
      <figcaption className="mdk-tabloid-byline">{attribution}</figcaption>
    </figure>
  )
}
