"use client"

import { useEffect, useRef } from "react"
import { Play } from "lucide-react"

type SceneId = "s1" | "s2" | "s3" | "s4"

const COLLAGE: Record<
  SceneId,
  {
    quote: string
    quoteAfter?: string
    hits: string[]
    ribbon: string
    attribution: string
    stickers: [string, string]
    image: string
    imageAlt: string
    video?: boolean
  }
> = {
  s1: {
    quote: "Para el equipo de ventas el lead barato es nada.",
    hits: ["lead barato es nada"],
    ribbon: "CITA · MDK",
    attribution: "Ventas desde adentro, Ep. 2",
    stickers: ["Sales Navigator + IA", "Reunión asistida"],
    image: "/validacion/martin-giorgis-hero.webp",
    imageAlt: "Martín Giorgis",
  },
  s2: {
    quote: "A mí me pone loco la conversación de los leads no son de calidad. Okay, definamos calidad, vamos a la tecnología.",
    hits: ["definamos calidad"],
    ribbon: "#TITULAR · EP. 1",
    attribution: "Ventas desde adentro, Ep. 1",
    stickers: ["US$ 1 por lead calificado", "Filtro IA"],
    image: "https://i.ytimg.com/vi/cS6zax1ObOs/maxresdefault.jpg",
    imageAlt: "",
    video: true,
  },
  s3: {
    quote: "Muchas veces la publicidad entra en un agujero negro de puse plata, salieron ventas y en el medio de eso hay un montón de etapas.",
    hits: ["agujero negro"],
    ribbon: "#TITULAR · EP. 2",
    attribution: "Ventas desde adentro, Ep. 2",
    stickers: ["US$ 599 + 5% atribuible", "Riesgo compartido"],
    image: "https://i.ytimg.com/vi/fypOWK7SbRY/maxresdefault.jpg",
    imageAlt: "",
    video: true,
  },
  s4: {
    quote: "La inversión en tecnología en ventas creció un 53% en la última década, pero la adopción efectiva sigue siendo todavía muy baja.",
    quoteAfter: "Hay que medir antes que implementar.",
    hits: ["53%", "medir antes que implementar"],
    ribbon: "CITA · MDK",
    attribution: "MDK · ¿Por qué hay empresas que invierten en tecnología y no ven resultados?",
    stickers: ["Diagnóstico en 4 semanas", "Hoja de ruta 12 meses"],
    image: "https://i.ytimg.com/vi/SUJkT9yqmkQ/maxresdefault.jpg",
    imageAlt: "",
    video: true,
  },
}

function MarkedQuote({ text, hits }: { text: string; hits: string[] }) {
  const marks = hits.filter((hit) => text.includes(hit))
  if (marks.length === 0) return text
  const pattern = new RegExp(`(${marks.map((mark) => mark.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g")
  return text.split(pattern).map((part, index) =>
    marks.includes(part) ? (
      <mark key={`${part}-${index}`} className="mdk-tabloid-hit">
        {part}
      </mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  )
}

function openLandingVideo() {
  const target = document.getElementById("mdk-landing-video")
  if (!target) return
  target.scrollIntoView({ behavior: "smooth", block: "center" })
  const button = target.querySelector("button")
  window.setTimeout(() => button?.click(), 280)
}

export function HeroCollage({ scene }: { scene: SceneId }) {
  const ref = useRef<HTMLDivElement>(null)
  const copy = COLLAGE[scene]

  useEffect(() => {
    const node = ref.current
    const hero = node?.closest(".mdk-hero")
    if (!node || !hero) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const onMove = (event: Event) => {
      const pointer = event as PointerEvent
      const rect = hero.getBoundingClientRect()
      const x = ((pointer.clientX - rect.left) / rect.width - 0.5) * 16
      const y = ((pointer.clientY - rect.top) / rect.height - 0.5) * 12
      node.style.setProperty("--px", `${Math.max(-8, Math.min(8, x)).toFixed(1)}px`)
      node.style.setProperty("--py", `${Math.max(-8, Math.min(8, y)).toFixed(1)}px`)
    }
    hero.addEventListener("pointermove", onMove)
    return () => hero.removeEventListener("pointermove", onMove)
  }, [])

  const media = (
    <>
      <img src={copy.image} alt={copy.imageAlt} width={copy.video ? 1280 : 480} height={copy.video ? 720 : 480} decoding="async" fetchPriority={copy.video ? "auto" : "high"} className="mdk-collage-photo" />
      {copy.video ? (
        <span className="mdk-collage-play" aria-hidden="true">
          <Play className="h-6 w-6 fill-[#141414] text-[#141414]" />
        </span>
      ) : null}
    </>
  )

  return (
    <div ref={ref} className={`mdk-collage mdk-collage-${scene}`}>
      {scene === "s1" ? <link rel="preload" as="image" href={copy.image} /> : null}
      <div className="mdk-collage-layer mdk-collage-layer-back" aria-hidden="true">
        <span className="mdk-collage-arc" />
        <span className="mdk-collage-halftone" />
        <span className="mdk-collage-pill" />
      </div>
      {copy.video ? (
        <button type="button" className="mdk-collage-card" onClick={openLandingVideo} aria-label="Reproducir el video de esta página">
          {media}
        </button>
      ) : (
        <div className="mdk-collage-card mdk-collage-portrait">{media}</div>
      )}
      <figure className="mdk-collage-quote">
        <figcaption className="mdk-collage-ribbon">{copy.ribbon}</figcaption>
        <blockquote className="mdk-collage-line font-display">
          <span className="mdk-tabloid-mark" aria-hidden="true">“</span>
          <MarkedQuote text={copy.quote} hits={copy.hits} />
          <span className="mdk-tabloid-mark" aria-hidden="true">”</span>
          {copy.quoteAfter ? (
            <>
              {" "}
              <span className="mdk-tabloid-mark" aria-hidden="true">“</span>
              <MarkedQuote text={copy.quoteAfter} hits={copy.hits} />
              <span className="mdk-tabloid-mark" aria-hidden="true">”</span>
            </>
          ) : null}
        </blockquote>
        <figcaption className="mdk-collage-byline">{copy.attribution}</figcaption>
      </figure>
      <span className="mdk-collage-sticker mdk-collage-sticker-a">{copy.stickers[0]}</span>
      <span className="mdk-collage-sticker mdk-collage-sticker-b">{copy.stickers[1]}</span>
    </div>
  )
}
