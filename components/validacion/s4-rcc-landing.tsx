"use client"

import { useMemo, useState } from "react"
import { HeroControl } from "@/components/validacion/scene/hero-control"
import { HeroCollage } from "@/components/validacion/hero-collage"
import { SceneShell } from "@/components/validacion/scene/scene-shell"
import { bumpExplored, setScene } from "@/components/validacion/scene/scene-store"
import {
  LandingCta,
  LandingFooter,
  LandingHeader,
  StickyMobileCta,
} from "@/components/validacion/landing-chrome"
import { VideoFacade } from "@/components/validacion/video-facade"
import { pushDataLayer } from "@/components/validacion/tracking"
import { CompactQuote, EyebrowBadge } from "@/components/validacion/visual"
import { SectionDecor, Spotlight } from "@/components/validacion/atmosphere"
import { HeroParallax, Reveal } from "@/components/validacion/motion"

const SERVICIO = "ruta-crecimiento-comercial" as const

type Answer = "si" | "no" | "nose" | null

const SIGNALS = [
  { id: "a1", dimension: "estrategia", text: "Los objetivos comerciales están bajados por línea de negocio." },
  { id: "a2", dimension: "estrategia", text: "La cartera está segmentada por potencial y mix." },
  { id: "b1", dimension: "proceso", text: "Las reglas de asignación de cuentas y exclusividad están escritas." },
  { id: "b2", dimension: "proceso", text: "Sabemos qué clientes activos compran una sola línea del mix." },
  { id: "c1", dimension: "infra", text: "La gestión de visitas y ofertas queda registrada en canales corporativos." },
  { id: "c2", dimension: "infra", text: "La dirección ve cobertura de cartera y mix en un tablero." },
] as const

const DIMENSIONS = [
  { key: "estrategia", label: "Alineación estratégica" },
  { key: "proceso", label: "Estructura y proceso operativo" },
  { key: "infra", label: "Infraestructura tecnológica" },
] as const

const WEEKS = [
  {
    title: "Semana 1 · Alineación estratégica",
    people: "Dirección y gestión comercial",
    detail: "Segmentación, propuesta de valor por segmento, objetivos y métricas de éxito.",
  },
  {
    title: "Semana 2 · Estructura y proceso operativo",
    people: "Dirección y gestión comercial",
    detail: "Captación, asignación de cartera, exclusividad, estructura de vendedores e indicadores.",
  },
  {
    title: "Semana 3 · Infraestructura y herramientas de soporte",
    people: "Dirección y gestión comercial",
    detail: "Sistemas, canales corporativos, automatización, integraciones y agentes de IA.",
  },
  {
    title: "Semana 4 · Presentación del diagnóstico y hoja de ruta",
    people: "Dirección y gestión comercial",
    detail: "Documento final, objetivos priorizados y hoja de ruta a 12 meses.",
  },
]

function scoreLabel(score: number) {
  if (score >= 4) return "Sólido"
  if (score >= 2) return "A revisar"
  return "Brecha"
}

function S4Autodiag() {
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const complete = SIGNALS.every((signal) => answers[signal.id])

  const scores = useMemo(() => {
    const value = (answer: Answer) => (answer === "si" ? 2 : answer === "nose" ? 1 : 0)
    return DIMENSIONS.map((dimension) => {
      const score = SIGNALS.filter((signal) => signal.dimension === dimension.key).reduce(
        (sum, signal) => sum + value(answers[signal.id] ?? null),
        0,
      )
      return { ...dimension, score, labelScore: scoreLabel(score) }
    })
  }, [answers])

  const setAnswer = (id: string, answer: Answer) => {
    const next = { ...answers, [id]: answer }
    setAnswers(next)
    setScene({
      answers: SIGNALS.map((signal) => (next[signal.id] === "si" ? 2 : next[signal.id] === "nose" ? 1 : next[signal.id] === "no" ? 3 : 0)),
    })
    bumpExplored(5)
    if (SIGNALS.every((signal) => next[signal.id])) {
      const value = (item: Answer) => (item === "si" ? 2 : item === "nose" ? 1 : 0)
      const niveles = Object.fromEntries(
        DIMENSIONS.map((dimension) => [
          dimension.key,
          SIGNALS.filter((signal) => signal.dimension === dimension.key).reduce(
            (sum, signal) => sum + value(next[signal.id] ?? null),
            0,
          ),
        ]),
      )
      pushDataLayer({ event: "mdk_autodiag_completo", servicio: "s4", niveles })
    }
  }

  return (
    <Spotlight className="mdk-autodiag-card max-w-3xl mx-auto rounded-2xl p-5 sm:p-7">
    <div id="autodiag">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <span className="inline-flex items-center rounded-full border border-primary/50 bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
          AUTODIAGNÓSTICO INTERACTIVO · 45 SEGUNDOS · SIN EMAIL
        </span>
        <span className="text-sm text-foreground">{Object.values(answers).filter(Boolean).length}/6 respondidas</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-5" aria-hidden="true">
        <div className="h-full bg-gradient-mdk transition-[width] duration-300" style={{ width: `${(Object.values(answers).filter(Boolean).length / 6) * 100}%` }} />
      </div>
      <h2 className="mdk-h2-split text-center mb-3"><span>Seis señales.</span> <em>Tu mapa de brechas en un minuto.</em></h2>
      <p className="text-center text-base text-foreground leading-relaxed mb-8">Respondé estas 6 señales y descubrí en el acto dónde se está escapando el mix de tu cartera. No te pedimos tu mail.</p>
      <div className="space-y-4">
        {SIGNALS.map((signal) => (
          <div key={signal.id} className="border-b border-border pb-4">
            <p className="text-foreground mb-3">{signal.text}</p>
            <div className="flex flex-wrap gap-2">
              {([
                ["si", "Sí"],
                ["no", "No"],
                ["nose", "No sé"],
              ] as const).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAnswer(signal.id, value)}
                  className={`mdk-answer-btn mdk-cta-press px-3.5 py-2 rounded-full text-sm ${
                    answers[signal.id] === value ? "is-active" : ""
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {complete ? (
        <div className="mt-10 space-y-4" aria-live="polite">
          {scores.map((dimension) => (
            <div key={dimension.key}>
              <div className="flex justify-between text-sm mb-1">
                <span>{dimension.label}</span>
                <span className="text-primary">{dimension.labelScore}</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${(dimension.score / 4) * 100}%` }} />
              </div>
              {dimension.score < 4 ? (
                <p className="text-sm text-muted-foreground mt-2">
                  {dimension.key === "estrategia" && "La estrategia comercial todavía no baja con claridad a cada línea y a la cartera."}
                  {dimension.key === "proceso" && "Donde hay brechas en estructura y proceso, sumar un CRM o agentes de IA antes de rediseñar el proceso amplifica el desorden."}
                  {dimension.key === "infra" && "La dirección todavía mira el cierre con menos visibilidad de cobertura y mix."}
                </p>
              ) : null}
            </div>
          ))}
          <p className="text-foreground leading-relaxed">
            Donde hay brechas en estructura y proceso, sumar un CRM o agentes de IA antes de rediseñar el proceso amplifica el desorden. La RCC ordena qué resolver primero y qué tecnología incorporar después.
          </p>
          <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico comercial" ubicacion="autodiag" />
        </div>
      ) : null}
    </div>
    </Spotlight>
  )
}

function S4Timeline() {
  const [active, setActive] = useState(0)
  const week = WEEKS[active]
  return (
    <div className="mdk-tab-smooth">
      <div className="flex flex-col sm:flex-row gap-2 mb-6">
        {WEEKS.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") setActive((value) => Math.min(3, value + 1))
              if (event.key === "ArrowLeft") setActive((value) => Math.max(0, value - 1))
            }}
            className={`mdk-cta-press mdk-card-light flex-1 text-left rounded-2xl px-3 py-3 text-sm transition-colors ${
              active === index ? "is-active" : ""
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <Spotlight className="mdk-card-solid rounded-[22px] p-5">
        <p className="text-sm text-primary mb-2">{week.people}</p>
        <p className="text-foreground">{week.detail}</p>
      </Spotlight>
    </div>
  )
}

export function S4RccLanding() {
  return (
    <SceneShell scene="s4">
    <div className="mdk-landing mdk-landing-s4 min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingHeader servicio={SERVICIO} cta="Agendá tu diagnóstico comercial" />

      <section className="mdk-hero mdk-section mdk-tone-dark">
        <div className="mdk-hero-scrim" aria-hidden="true" />
        <div className="mdk-section-body mdk-hero-grid max-w-6xl mx-auto px-4 sm:px-6">
          <HeroParallax className="mdk-hero-copy">
            <EyebrowBadge>RUTA DE CRECIMIENTO COMERCIAL · DIAGNÓSTICO 4 SEMANAS</EyebrowBadge>
            <p className="mt-5 text-base sm:text-lg text-muted-foreground">Seis meses después de invertir en tecnología, alguien en la mesa pregunta:</p>
            <h1 className="mt-3 font-display text-balance">
              <span className="mdk-line-xl mdk-mark-draw">“Che, ¿y esto qué nos generó?”</span>
            </h1>
            <p className="mdk-s4-cite mt-2 flex items-center gap-2 text-xs sm:text-sm">
              <img
                src="/validacion/martin-giorgis-hero.webp"
                alt=""
                width={24}
                height={24}
                className="h-6 w-6 shrink-0 rounded-full object-cover"
              />
              <span>— Martín Giorgis, MDK</span>
            </p>
            <p className="mt-4 text-sm sm:text-base text-foreground leading-relaxed">
              La respuesta honesta suele ser “no sabemos”. No falló el CRM: faltó diseñar el proceso comercial antes de implementarlo.
            </p>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Diagnosticamos en 4 semanas tus últimos 24 meses de ventas (estrategia, estructura e infraestructura) y entregamos una hoja de ruta a 12 meses.
            </p>
            <div className="mt-5">
              <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico comercial" ubicacion="hero" />
            </div>
            <HeroControl scene="s4" />
          </HeroParallax>
          <HeroCollage scene="s4" />
        </div>
      </section>

      <section className="mdk-section mdk-tone-light">
        <SectionDecor accent="halftone" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="mdk-cover">
              <div className="mdk-cover-video mdk-video-shift">
                <VideoFacade servicio={SERVICIO} videoId="SUJkT9yqmkQ" title="Por qué hay empresas que invierten en tecnología y no ven resultados" />
              </div>
              <CompactQuote
                tag="CITA · MDK"
                quote="La inversión en tecnología en ventas creció un 53% en la última década, pero la adopción efectiva sigue siendo todavía muy baja."
                attribution="MDK · ¿Por qué hay empresas que invierten en tecnología y no ven resultados?"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-dark py-10 sm:py-14">
        <SectionDecor accent="arcs" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6 mb-10 space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
          <Reveal>
            <p>Al cierre de mes, la facturación te dice cuánto vendió cada uno.</p>
            <p>Poco te dice a quién visitó, qué le ofreció y qué líneas tus clientes activos le compran a otro.</p>
            <p>
              La Ruta de Crecimiento Comercial diagnostica en 4 semanas tu estrategia, tu estructura comercial y tu infraestructura tecnológica, sobre tus últimos 24 meses de ventas.
            </p>
            <p className="text-foreground">
              Entrega una hoja de ruta a 12 meses que define qué ordenar primero y qué tecnología incorporar después.
            </p>
          </Reveal>
        </div>
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6 mb-10 space-y-6">
          <Reveal delay={0.05}><p className="text-xl sm:text-2xl leading-relaxed text-foreground">La tecnología es donde corre el proceso comercial. Si el proceso no está diseñado, la tecnología amplifica lo que ya falla.</p></Reveal>
          <Reveal delay={0.1}><p className="text-xl sm:text-2xl leading-relaxed text-foreground">Controlar a la fuerza de ventas solo por facturación oculta la brecha de cobertura y de mix.</p></Reveal>
          <Reveal delay={0.15}><p className="text-xl sm:text-2xl leading-relaxed text-foreground">Primero se define qué tiene que pasar para que la inversión funcione. Después se elige la herramienta.</p></Reveal>
        </div>
        <div className="mdk-section-body mdk-chapter-track px-4 sm:px-6">
          <Reveal className="mdk-sticky-chapter">
            <S4Autodiag />
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-light">
        <SectionDecor accent="pills" />
        <div className="mdk-section-body max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="mdk-h2-mark mb-5">Cuatro semanas, una conversación por vez</h2>
            <S4Timeline />
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-dark">
        <SectionDecor accent="halftone" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="mdk-h2-stack mb-3"><span>Qué recibe</span> <em>la dirección</em></h2>
            <ul className="space-y-2 text-base text-muted-foreground">
              <li className="flex gap-2"><span className="text-primary">▸</span> Análisis por dimensión e hipótesis validadas</li>
              <li className="flex gap-2"><span className="text-primary">▸</span> Hoja de ruta a 12 meses</li>
              <li className="flex gap-2"><span className="text-primary">▸</span> Criterios de éxito y métrica de impacto por plan</li>
            </ul>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              La implementación posterior puede hacerse con recursos propios o con MDK.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="cierre" className="mdk-section mdk-tone-close py-12 sm:py-16 text-center px-4">
        <SectionDecor accent="glow" />
        <div className="mdk-section-body">
        <h2 className="mdk-h2-close mb-5 max-w-3xl mx-auto">Cada trimestre sin visibilidad de cobertura y mix es venta que tus clientes activos hacen en otro lado.</h2>
        <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico comercial" />
        </div>
      </section>
      <LandingFooter />
      <StickyMobileCta servicio={SERVICIO} cta="Agendá tu diagnóstico comercial" />
    </div>
    </SceneShell>
  )
}
