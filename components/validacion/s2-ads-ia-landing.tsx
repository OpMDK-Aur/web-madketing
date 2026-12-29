"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import {
  FaqList,
  LandingCta,
  LandingFooter,
  LandingHeader,
  StickyMobileCta,
} from "@/components/validacion/landing-chrome"
import { VideoFacade } from "@/components/validacion/video-facade"
import { pushDataLayer } from "@/components/validacion/tracking"
import { EyebrowBadge, PressHeadline } from "@/components/validacion/visual"
import { SectionDecor, Spotlight } from "@/components/validacion/atmosphere"
import { AnimatedNumber, HeroParallax, Reveal } from "@/components/validacion/motion"
import { S2CycleVisual } from "@/components/validacion/s2-cycle-visual"
import { HeroControl } from "@/components/validacion/scene/hero-control"
import { HeroFigure } from "@/components/validacion/scene/hero-figure"
import { SceneShell } from "@/components/validacion/scene/scene-shell"
import { bumpExplored, setScene } from "@/components/validacion/scene/scene-store"

const SERVICIO = "ads-ia" as const

type CriterionKey = "segmento" | "decisor" | "necesidad" | "plazo"

const CRITERIA: { key: CriterionKey; label: string }[] = [
  { key: "segmento", label: "Segmento objetivo" },
  { key: "decisor", label: "Rol decisor" },
  { key: "necesidad", label: "Necesidad confirmada" },
  { key: "plazo", label: "Plazo < 90 días" },
]

const LEADS = [
  {
    id: "A",
    title: "Pide precio y deja de responder",
    segmento: true,
    decisor: false,
    necesidad: false,
    plazo: false,
  },
  {
    id: "B",
    title: "Decisor, empresa del segmento, proyecto en 60 días",
    segmento: true,
    decisor: true,
    necesidad: true,
    plazo: true,
  },
  {
    id: "C",
    title: "Busca algo que la empresa no ofrece",
    segmento: false,
    decisor: true,
    necesidad: true,
    plazo: true,
  },
] as const

function failReason(lead: (typeof LEADS)[number], active: Record<CriterionKey, boolean>) {
  const fails: string[] = []
  if (active.segmento && !lead.segmento) fails.push("fuera de segmento")
  if (active.decisor && !lead.decisor) fails.push("sin rol decisor")
  if (active.necesidad && !lead.necesidad) fails.push("sin necesidad confirmada")
  if (active.plazo && !lead.plazo) fails.push("plazo mayor a 90 días")
  return fails
}

function passReason(lead: (typeof LEADS)[number], active: Record<CriterionKey, boolean>) {
  const reasons: string[] = []
  if (active.segmento && lead.segmento) reasons.push("segmento objetivo")
  if (active.decisor && lead.decisor) reasons.push("rol decisor")
  if (active.necesidad && lead.necesidad) reasons.push("necesidad confirmada")
  if (active.plazo && lead.plazo) reasons.push("plazo menor a 90 días")
  return reasons.length > 0 ? reasons.join(", ") : "sin criterios activos"
}

function S2Demo() {
  const tracked = useRef(false)
  const [leadIndex, setLeadIndex] = useState(0)
  const [step, setStep] = useState(0)
  const [criteria, setCriteria] = useState<Record<CriterionKey, boolean>>({
    segmento: true,
    decisor: true,
    necesidad: true,
    plazo: true,
  })

  const markUsed = () => {
    bumpExplored(8)
    if (tracked.current) return
    tracked.current = true
    pushDataLayer({ event: "mdk_demo_uso", servicio: "s2" })
  }

  const results = useMemo(
    () =>
      LEADS.map((lead) => {
        const fails = failReason(lead, criteria)
        return { lead, qualified: fails.length === 0, fails }
      }),
    [criteria],
  )

  const current = results[leadIndex]
  const derived = results.filter((item) => item.qualified).length
  const costoCiclo = Math.max(180, 920 - step * 140 - derived * 40)

  useEffect(() => {
    setScene({ demoStep: step, qualified: derived })
  }, [step, derived])
  const nodes = ["Pauta", "Aurelia conversa", "Criterio", current.qualified ? "A ventas" : "No derivado"]

  return (
    <Spotlight className="mdk-card-dark rounded-[26px] p-5 sm:p-8">
    <div id="demo">
      <p className="text-xs uppercase tracking-widest text-primary mb-2">Demo en vivo</p>
      <h2 className="mdk-h2-split mb-2"><span>Tres leads entran por pauta.</span> <em>Mirá cuál llega a ventas.</em></h2>
      <p className="text-xs text-muted-foreground mb-6">Ejemplo ilustrativo con criterios de muestra.</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {LEADS.map((lead, index) => (
          <button
            key={lead.id}
            type="button"
            onClick={() => {
              markUsed()
              setLeadIndex(index)
              setStep(0)
            }}
            className={`mdk-cta-press px-3 py-2 rounded-full text-sm border ${
              leadIndex === index ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground"
            }`}
          >
            Lead {lead.id}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-4 gap-2 mb-6">
        {nodes.map((node, index) => (
          <div
            key={node}
            className={`rounded-xl border p-3 text-sm transition-colors ${
              step >= index ? "border-primary/40 bg-primary/10 text-foreground" : "border-border text-muted-foreground"
            }`}
          >
            {node}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
        <div>
          <p className="text-foreground font-medium mb-2">Lead {current.lead.id}</p>
          <p className="text-muted-foreground mb-4">{current.lead.title}</p>
          {step >= 3 ? (
            <p className="text-sm text-foreground">
              {current.qualified
                ? `Motivo: ${passReason(current.lead, criteria)}.`
                : `No derivado: ${current.fails.join(", ")}.`}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">Avanzá el flujo para ver la clasificación.</p>
          )}
          <div className="flex gap-2 mt-4">
            <Button
              type="button"
              variant="outline"
              className="mdk-cta-press"
              onClick={() => {
                markUsed()
                setStep((value) => Math.min(3, value + 1))
              }}
            >
              Siguiente
            </Button>
            <Button
              type="button"
              className="mdk-cta-press bg-gradient-mdk text-[#141414]"
              onClick={() => {
                markUsed()
                setStep(3)
              }}
            >
              Reproducir
            </Button>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-background p-4">
          <p className="text-sm text-foreground mb-3">Criterios de muestra</p>
          <div className="space-y-3">
            {CRITERIA.map((criterion) => (
              <label key={criterion.key} className="flex items-center justify-between gap-3 text-sm">
                <span>{criterion.label}</span>
                <Switch
                  checked={criteria[criterion.key]}
                  onCheckedChange={(checked) => {
                    markUsed()
                    setCriteria((prev) => ({ ...prev, [criterion.key]: checked }))
                  }}
                />
              </label>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Leads entrantes: 3 · Calificados entregados a ventas: {derived}
          </p>
          <p className="mt-1 text-sm text-foreground">Variable del ejemplo: US$ 1 × {derived} lead calificado entregado a ventas</p>
          <p className="mt-3 text-sm text-foreground">Costo por venta del ejemplo</p>
          <p className="font-display text-4xl text-primary tabular-nums">US$ {costoCiclo}</p>
        </div>
      </div>
    </div>
    </Spotlight>
  )
}

export function S2AdsIaLanding() {
  return (
    <SceneShell scene="s2">
    <div className="mdk-landing mdk-landing-s2 min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingHeader servicio={SERVICIO} cta="Agendá tu diagnóstico" />
      <section className="mdk-hero mdk-section mdk-tone-dark">
        <div className="mdk-hero-scrim" aria-hidden="true" />
        <div className="mdk-section-body mdk-hero-grid max-w-6xl mx-auto px-4 sm:px-6">
          <HeroParallax className="mdk-hero-copy">
            <EyebrowBadge>ADS + IA · CICLO CERRADO HASTA VENTAS</EyebrowBadge>
            <h1 className="mt-4 font-display text-balance">
              <span className="mdk-line-sm">Vos ponés la inversión.</span>
              <span className="mdk-line-xl text-gradient-mdk">En esa guerra, perdés vos.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              El sistema está roto: marketing mide una cosa, ventas otra. MDK cierra el ciclo: ads, IA que califica y entrega a ventas. Pago por resultado.
            </p>
            <p className="mt-3 text-sm text-foreground">
              US$ 599/mes + US$ 1 por lead calificado entregado a ventas. La suscripción a Aurelia va aparte.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="mdk-cta-press bg-gradient-mdk text-[#141414] hover:opacity-100 rounded-full font-semibold">
                <a href="#demo">Probar la calificación</a>
              </Button>
              <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" className="mdk-cta-press rounded-full border border-border bg-transparent text-foreground hover:bg-secondary" />
            </div>
            <HeroControl scene="s2" />
          </HeroParallax>
          <HeroFigure scene="s2" />
        </div>
      </section>

      <section className="mdk-section mdk-tone-dark pb-8">
        <SectionDecor accent="halftone" />
        <div className="mdk-section-body max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal>
            <S2CycleVisual />
          </Reveal>
        </div>
        <div className="mdk-section-body mdk-chapter-track max-w-6xl mx-auto px-4 sm:px-6 mt-8">
          <Reveal className="mdk-sticky-chapter">
            <S2Demo />
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-light py-10 sm:py-16">
        <SectionDecor accent="arcs" />
        <div className="mdk-section-body max-w-4xl mx-auto px-4 sm:px-6 space-y-5">
          <div className="mdk-cover">
            <Reveal>
              <PressHeadline
                tag="#TITULAR · VENTAS DESDE ADENTRO · EP. 1"
                quote="A mí me pone loco la conversación de ‘los leads no son de calidad’. Bueno, definamos calidad y llevémoslo a la tecnología."
                attribution="Martín Giorgis · MDK · Podcast Ventas desde adentro, Ep. 1"
              />
            </Reveal>
            <div className="mdk-cover-video mdk-video-shift">
              <VideoFacade servicio={SERVICIO} videoId="cS6zax1ObOs" start={845} title="Ventas desde adentro · Ep. 1" />
            </div>
          </div>
          <Reveal>
            <div className="pt-2 space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>La discusión se repite porque el sistema mide dos cosas distintas. Las personas hacen lo que el sistema les pide.</p>
              <p>
                Integramos pauta y Aurelia: cada lead se clasifica con el criterio que definimos con vos, y a ventas llega solo el calificado, con el registro de por qué califica.
              </p>
              <p className="text-foreground">Así el número que queda es uno: tu costo por venta.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-light py-10 sm:py-14">
        <SectionDecor accent="pills" />
        <div className="mdk-section-body max-w-4xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-3">
          <Reveal>
            <Spotlight className="mdk-card-lift mdk-card-light rounded-[22px] p-5">
              <p className="text-xs uppercase tracking-widest text-primary mb-2">Servicio MDK</p>
              <p className="font-display text-3xl mb-2">
                US$ <AnimatedNumber value={599} /> + US$ <AnimatedNumber value={1} />
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">Por lead calificado entregado a ventas. Equipo de pauta, IA y operación de calificación. La inversión en pauta se abona directo a las plataformas.</p>
            </Spotlight>
          </Reveal>
          <Reveal delay={0.08}>
            <Spotlight className="mdk-card-lift mdk-card-solid rounded-[22px] p-5">
              <p className="text-xs uppercase tracking-widest text-primary mb-2">Aurelia</p>
              <p className="font-display text-3xl mb-2">Aparte</p>
              <p className="text-base text-muted-foreground leading-relaxed">La suscripción a Aurelia va aparte. Es la infraestructura que audita, clasifica y deriva cada oportunidad con registro completo.</p>
            </Spotlight>
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-bone py-10 sm:py-14">
        <SectionDecor accent="halftone" />
        <div className="mdk-section-body max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="mdk-h2-mark text-center mb-5">Preguntas frecuentes</h2>
          <FaqList
            faqs={[
              { q: "¿Aurelia está incluida?", a: "La suscripción de Aurelia se contrata aparte. En este servicio la implementamos como infraestructura comercial para auditar, clasificar y derivar cada oportunidad con registro completo." },
              { q: "¿Qué es un lead calificado entregado a ventas?", a: "El lead que Aurelia clasifica como calificado según los criterios configurados con vos y que se entrega a tu equipo comercial." },
              { q: "¿Puedo ver por qué un lead calificó?", a: "Sí: cada entrega queda con su conversación y el criterio aplicado." },
              { q: "¿Qué pasa con los leads no calificados?", a: "Quedan registrados con su motivo y no se entregan ni se facturan como calificados." },
            ]}
          />
        </div>
      </section>

      <section id="cierre" className="mdk-section mdk-tone-close py-12 sm:py-16 text-center px-4">
        <SectionDecor accent="glow" />
        <div className="mdk-section-body">
        <h2 className="mdk-h2-close mb-5">Cada peso de pauta que no llega calificado a ventas es costo por venta que pagás vos.</h2>
        <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
        </div>
      </section>
      <LandingFooter />
      <StickyMobileCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
    </div>
    </SceneShell>
  )
}
