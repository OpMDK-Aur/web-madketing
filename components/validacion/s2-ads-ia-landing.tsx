"use client"

import { useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import {
  FaqList,
  LandingCta,
  LandingFooter,
  LandingHeader,
} from "@/components/validacion/landing-chrome"
import { VideoFacade } from "@/components/validacion/video-facade"
import { pushDataLayer } from "@/components/validacion/tracking"
import { EyebrowBadge, PressHeadline } from "@/components/validacion/visual"
import { SectionDecor, Spotlight } from "@/components/validacion/atmosphere"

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
  const nodes = ["Pauta", "Aurelia conversa", "Criterio", current.qualified ? "Derivado" : "No derivado"]

  return (
    <Spotlight className="rounded-3xl border border-border bg-card p-5 sm:p-8">
    <div id="demo">
      <p className="text-xs uppercase tracking-widest text-primary mb-2">Demo en vivo</p>
      <h2 className="text-2xl sm:text-3xl font-semibold mb-2">Tres leads entran por pauta. Mirá cuál llega a tu equipo comercial.</h2>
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
            className={`px-3 py-2 rounded-full text-sm border ${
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
            className={`rounded-xl border p-3 text-sm ${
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
              onClick={() => {
                markUsed()
                setStep((value) => Math.min(3, value + 1))
              }}
            >
              Siguiente
            </Button>
            <Button
              type="button"
              className="bg-gradient-mdk text-white"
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
            Leads entrantes: 3 · Calificados derivados: {derived}
          </p>
          <p className="mt-1 text-sm text-foreground">Variable del ejemplo: US$ 1 × {derived} lead calificado derivado</p>
        </div>
      </div>
    </div>
    </Spotlight>
  )
}

export function S2AdsIaLanding() {
  return (
    <div className="mdk-landing mdk-landing-s2 min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingHeader servicio={SERVICIO} cta="Agendá tu diagnóstico" />
      <section className="mdk-section pt-20 sm:pt-24 pb-8">
        <SectionDecor motif="s2" watermark="01" pattern="grid" orb="center" />
        <div className="mdk-section-body max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <EyebrowBadge>ADS + IA · CALIFICACIÓN EN MINUTO CERO</EyebrowBadge>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
            Cada lead que marketing celebra y ventas descarta
            <span className="block text-gradient-mdk mt-1">se paga dos veces.</span>
          </h1>
          <p className="mt-4 mx-auto max-w-xl border-l-4 border-primary pl-4 text-left text-sm sm:text-base text-foreground">
            En pauta y en horas de tu equipo comercial.
          </p>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Aurelia atiende el 100% de las consultas, las califica con tus reglas y deriva solo lo que ventas quiere llamar. Base US$ 599 + US$ 1 por lead derivado (suscripción de Aurelia aparte).
          </p>
          <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" className="mdk-cta-shine bg-gradient-mdk text-white rounded-full">
              <a href="#demo">Probar la calificación</a>
            </Button>
            <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" className="rounded-full border border-border bg-transparent text-foreground hover:bg-secondary" />
          </div>
        </div>
        <div className="mdk-section-body max-w-6xl mx-auto px-4 sm:px-6 mt-8">
          <S2Demo />
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12 bg-[#0c0c0c] border-y border-primary/25">
        <SectionDecor motif="s2" watermark="02" pattern="press" orb="left" />
        <div className="mdk-section-body max-w-4xl mx-auto px-4 sm:px-6 space-y-5">
          <PressHeadline
            tag="#TITULAR · VENTAS DESDE ADENTRO · EP. 1"
            quote="A mí me pone loco la conversación de ‘los leads no son de calidad’. Bueno, definamos calidad y llevémoslo a la tecnología."
            attribution="Martín Giorgis · MDK · Podcast Ventas desde adentro, Ep. 1"
          />
          <VideoFacade servicio={SERVICIO} videoId="cS6zax1ObOs" start={845} title="Ventas desde adentro · Ep. 1" />
          <div className="pt-2 space-y-4 text-base text-muted-foreground leading-relaxed">
            <p>Esa discusión se repite todos los meses porque cada equipo mide una cosa distinta.</p>
            <p>
              Integramos nuestro equipo de pauta y Aurelia a tu gestión comercial: cada lead se clasifica con el criterio de calidad que definimos con vos, y a ventas llega solo el calificado, con el registro de por qué califica.
            </p>
            <p className="text-foreground">Así los dos equipos miran el mismo número: tu costo por venta.</p>
            <h2 className="pt-2 text-2xl sm:text-3xl font-semibold text-foreground">La discusión de siempre termina cuando la calidad está definida.</h2>
            <p>
              Configuramos con vos, dentro de Aurelia, qué hace que un lead sea calificado para tu negocio: segmento, necesidad, presupuesto, momento de compra.
            </p>
            <p>Aurelia aplica ese criterio a cada contacto y deja registrado el motivo.</p>
          </div>
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12">
        <SectionDecor motif="s2" watermark="03" pattern="dots" orb="right" />
        <div className="mdk-section-body max-w-4xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-3">
          <Spotlight className="rounded-2xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-widest text-primary mb-2">Servicio MDK</p>
            <p className="font-display text-3xl mb-2">US$ 599 + US$ 1</p>
            <p className="text-base text-muted-foreground leading-relaxed">Por lead calificado derivado. Equipo de pauta, equipo de IA y operación de calificación y derivación. La inversión en pauta se abona directo a las plataformas.</p>
          </Spotlight>
          <Spotlight className="rounded-2xl border border-primary/30 bg-primary/10 p-5">
            <p className="text-xs uppercase tracking-widest text-primary mb-2">Aurelia</p>
            <p className="font-display text-3xl mb-2">Aparte</p>
            <p className="text-base text-muted-foreground leading-relaxed">Infraestructura comercial que audita, clasifica y deriva cada oportunidad con registro completo. Se contrata por separado.</p>
          </Spotlight>
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12 bg-card/40 border-t border-border">
        <SectionDecor motif="s2" watermark="04" pattern="lines" orb="none" />
        <div className="mdk-section-body max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-semibold text-center mb-5">Preguntas frecuentes</h2>
          <FaqList
            faqs={[
              { q: "¿Aurelia está incluida?", a: "La suscripción de Aurelia se contrata aparte. En este servicio la implementamos como infraestructura comercial para auditar, clasificar y derivar cada oportunidad con registro completo." },
              { q: "¿Qué es un lead calificado derivado?", a: "El lead que Aurelia clasifica como calificado según los criterios configurados con vos y que se deriva a tu equipo comercial." },
              { q: "¿Puedo ver por qué un lead calificó?", a: "Sí: cada derivación queda con su conversación y el criterio aplicado." },
              { q: "¿Qué pasa con los leads no calificados?", a: "Quedan registrados con su motivo y no se derivan ni se facturan como calificados." },
            ]}
          />
        </div>
      </section>

      <section className="mdk-section py-10 sm:py-14 border-t border-border text-center px-4">
        <SectionDecor motif="s2" watermark="05" pattern="grid" orb="center" rule={false} />
        <div className="mdk-section-body">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-5">Cada hora que tu equipo comercial usa en filtrar contactos es una hora menos de venta.</h2>
        <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
        </div>
      </section>
      <LandingFooter />
    </div>
  )
}
