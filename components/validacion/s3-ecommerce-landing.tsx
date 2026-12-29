"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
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
import { S3RiskVisual } from "@/components/validacion/s3-risk-visual"
import { HeroControl, HeroModeToggle } from "@/components/validacion/scene/hero-control"
import { HeroCollage } from "@/components/validacion/hero-collage"
import { SceneShell } from "@/components/validacion/scene/scene-shell"
import { bumpExplored, setScene } from "@/components/validacion/scene/scene-store"

const SERVICIO = "ecommerce-resultados" as const

function money(value: number) {
  return `US$ ${value.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`
}

function S3Simulator() {
  const tracked = useRef(false)
  const [fee, setFee] = useState(4500)
  const [ticket, setTicket] = useState(180)
  const [ventas, setVentas] = useState(120000)

  const markUsed = () => {
    bumpExplored(10)
    if (tracked.current) return
    tracked.current = true
    pushDataLayer({ event: "mdk_calc_uso", servicio: "s3" })
  }

  const pedidos = ticket > 0 ? Math.round(ventas / ticket) : 0

  useEffect(() => {
    setScene({ calc: Math.min(1, ventas / 800000) })
  }, [ventas])

  const result = useMemo(() => {
    const mdk = 599 + 0.05 * ventas
    const diferencia = fee - mdk
    const equilibrio = fee > 599 ? (fee - 599) / 0.05 : null
    return { mdk, diferencia, equilibrio }
  }, [fee, ventas])

  const maxBar = Math.max(fee, result.mdk, 1)

  return (
    <Spotlight className="mdk-card-dark rounded-[22px] p-5 sm:p-6">
    <div id="simulador">
      <h2 className="mdk-h2-stack mb-2"><span>Mové tu fee, tu ticket y tus ventas.</span> <em>El riesgo compartido se ve al instante.</em></h2>
      <p className="text-xs text-muted-foreground mb-5">Comparación orientativa. Las ventas atribuibles se definen con la regla acordada por escrito.</p>
      <div className="space-y-5" onPointerDown={markUsed}>
        <div>
          <div className="flex justify-between text-sm mb-2"><label htmlFor="s3-fee">Fee mensual actual de gestión</label><span>{money(fee)}</span></div>
          <Slider id="s3-fee" min={0} max={25000} step={100} value={[fee]} onValueChange={(v) => { markUsed(); setFee(v[0] ?? 0) }} />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-2"><label htmlFor="s3-ticket">Ticket promedio</label><span>{money(ticket)}</span></div>
          <Slider id="s3-ticket" min={40} max={800} step={10} value={[ticket]} onValueChange={(v) => { markUsed(); setTicket(v[0] ?? 40) }} />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-2"><label htmlFor="s3-ventas">Ventas mensuales atribuibles a MDK</label><span>{money(ventas)}</span></div>
          <Slider id="s3-ventas" min={20000} max={800000} step={5000} value={[ventas]} onValueChange={(v) => { markUsed(); setVentas(v[0] ?? 20000) }} />
        </div>
      </div>
      <div className="mt-5 rounded-xl border border-border bg-background p-4 space-y-3" aria-live="polite">
        <p className="text-sm leading-relaxed">
          Con fee fijo pagás <strong>{money(fee)}</strong> todos los meses, venda o no la pauta. Con MDK pagás <strong>US$ 599 de base + {money(0.05 * ventas)} de variable (5%)</strong> = <strong>{money(result.mdk)}</strong>.
        </p>
        <p className="text-xs text-muted-foreground">Con ticket de {money(ticket)}, esas ventas equivalen a unos {pedidos.toLocaleString("es-AR")} pedidos.</p>
        <div>
          <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>Fee fijo</span><span>{money(fee)}</span></div>
          <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${(fee / maxBar) * 100}%` }} /></div>
        </div>
        <div>
          <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>MDK</span><span>{money(result.mdk)}</span></div>
          <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-primary transition-[width] duration-300" style={{ width: `${(result.mdk / maxBar) * 100}%` }} /></div>
        </div>
        <p className="text-sm text-muted-foreground">
          {result.equilibrio
            ? `Punto de equilibrio: ${money(result.equilibrio)} en ventas atribuibles a MDK.`
            : "Con tu fee actual, el esquema MDK parte de US$ 599 más el variable."}
        </p>
      </div>
    </div>
    </Spotlight>
  )
}

export function S3EcommerceLanding() {
  return (
    <SceneShell scene="s3">
    <div className="mdk-landing mdk-landing-s3 min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingHeader servicio={SERVICIO} cta="Agendá tu diagnóstico" />

      <section className="mdk-hero mdk-section mdk-tone-dark">
        <div className="mdk-hero-scrim" aria-hidden="true" />
        <div className="mdk-section-body mdk-hero-grid max-w-6xl mx-auto px-4 sm:px-6">
          <HeroParallax className="mdk-hero-copy">
            <EyebrowBadge>ECOMMERCE · RIESGO COMPARTIDO</EyebrowBadge>
            <h1 className="mt-4 font-display text-balance">
              <span className="mdk-line-sm">Al final sos el único</span>
              <span className="mdk-line-xl text-gradient-mdk">que toma riesgos.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Vos invertís. La agencia cobra. El Estado cobra. El proveedor cobra. MDK comparte el riesgo: US$ 599/mes + 5% de ventas atribuibles.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="mdk-cta-press bg-gradient-mdk text-[#141414] hover:opacity-100 rounded-full font-semibold">
                <a href="#simulador">Compará tu fee</a>
              </Button>
              <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" className="mdk-cta-press rounded-full border border-border bg-transparent text-foreground hover:bg-secondary" />
            </div>
            <HeroControl scene="s3" />
            <HeroModeToggle />
          </HeroParallax>
          <HeroCollage scene="s3" />
        </div>
      </section>

      <section className="mdk-section mdk-tone-dark pb-8">
        <SectionDecor accent="arcs" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <Reveal>
            <S3RiskVisual />
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="mdk-card-dark rounded-2xl p-3">
                <p className="text-xs text-muted-foreground mb-1">Ticket</p>
                <p className="font-display text-2xl">US$ <AnimatedNumber value={180} /></p>
              </div>
              <div className="mdk-card-dark rounded-2xl p-3">
                <p className="text-xs text-muted-foreground mb-1">Tienda / mes</p>
                <p className="font-display text-2xl">US$ <AnimatedNumber value={186000} /></p>
              </div>
              <div className="mdk-card-solid rounded-2xl p-3">
                <p className="text-xs text-muted-foreground mb-1">Atribuibles</p>
                <p className="font-display text-2xl text-primary">US$ <AnimatedNumber value={92000} /></p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Ejemplo ilustrativo de ecommerce con volumen real.</p>
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-light py-10 sm:py-16">
        <SectionDecor accent="pills" />
        <div className="mdk-section-body max-w-4xl mx-auto px-4 sm:px-6 space-y-5">
          <div className="mdk-cover">
            <Reveal>
              <PressHeadline
                tag="#TITULAR · VENTAS DESDE ADENTRO · EP. 2"
                quote="Muchas veces la publicidad entra en un agujero negro de puse plata, salieron ventas y en el medio de eso hay un montón de etapas."
                attribution="Ventas desde adentro, Ep. 2"
              />
            </Reveal>
            <div className="mdk-cover-video mdk-video-shift">
              <VideoFacade servicio={SERVICIO} videoId="fypOWK7SbRY" start={445} title="Ventas desde adentro · Ep. 2" />
            </div>
          </div>
          <Reveal>
            <div className="pt-2 space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>La agencia cobra su fee todos los meses, venda o no la pauta.</p>
              <p>El Estado cobra. El proveedor cobra. El único que pone el riesgo de la inversión sos vos.</p>
              <p className="text-foreground">MDK comparte ese riesgo: base fija y 5% solo sobre ventas atribuibles.</p>
              <p>Para que el variable sea justo, tracking integrado a tu tienda y una regla de atribución escrita.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-light py-10 sm:py-14">
        <SectionDecor accent="halftone" />
        <div className="mdk-section-body max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="mdk-h2-split text-center mb-6"><span>Hoy todos cobran.</span> <em>Con MDK, el incentivo queda del lado de vender.</em></h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-3">
            <Reveal>
              <Spotlight className="mdk-card-lift mdk-card-light rounded-[22px] p-5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Hoy</p>
                <p className="text-lg font-medium text-foreground">Fee fijo, venda o no</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">La agencia cobra igual. Si la pauta no vende, el agujero queda en tu caja.</p>
              </Spotlight>
            </Reveal>
            <Reveal delay={0.08}>
              <Spotlight className="mdk-card-lift mdk-card-solid rounded-[22px] p-5">
                <p className="text-xs uppercase tracking-widest mb-2">Con MDK</p>
                <p className="text-lg font-medium text-foreground">US$ 599 + 5% atribuible</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">El variable crece solo cuando crecen las ventas que se pueden atribuir a MDK.</p>
              </Spotlight>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mdk-section mdk-tone-dark py-10 sm:py-14">
        <SectionDecor accent="halftone" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <Reveal>
            <S3Simulator />
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-bone py-10 sm:py-14">
        <SectionDecor accent="arcs" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="mdk-h2-split mb-4"><span>Cómo se compone lo que pagás:</span> <em>US$ 599 de base + 5% sobre ventas atribuibles a MDK.</em></h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <Spotlight className="mdk-card-lift mdk-card-light rounded-[22px] p-4">
              <p className="font-display text-3xl text-primary">US$ <AnimatedNumber value={599} /></p>
              <p className="text-sm font-medium text-foreground mt-2">Base fija · US$ 599 por mes</p>
              <p className="text-base text-muted-foreground mt-2 leading-relaxed">Cubre tracking integrado a tu tienda, la regla de atribución escrita y la operación de campañas. Es lo que hace visible qué venta entra a tu caja.</p>
            </Spotlight>
            <Spotlight className="mdk-card-lift mdk-card-solid-alt rounded-[22px] p-4">
              <p className="font-display text-3xl text-primary"><AnimatedNumber value={5} suffix="%" /></p>
              <p className="text-sm font-medium text-foreground mt-2">Variable · 5% sobre ventas atribuibles a MDK</p>
              <p className="text-base text-muted-foreground mt-2 leading-relaxed">Nuestro variable crece solo cuando crecen las ventas atribuibles. El incentivo queda puesto en vender, no en subir tu presupuesto de pauta.</p>
            </Spotlight>
          </div>
          <div className="mt-4 space-y-3 text-base leading-relaxed">
            <p className="text-muted-foreground">Las ventas orgánicas, recurrentes o de otros canales quedan fuera si no son atribuibles a MDK.</p>
            <p className="text-muted-foreground">Cada reporte muestra la base del cálculo.</p>
            <p className="text-muted-foreground">La inversión en pauta se abona directo a las plataformas.</p>
            <p className="text-foreground">Con US$ 92.000 en ventas atribuibles a MDK, el variable es US$ 4.600 y el total del mes US$ 5.199.</p>
          </div>
        </div>
      </section>

      <section className="mdk-section mdk-tone-dark py-10 sm:py-14">
        <SectionDecor accent="pills" />
        <div className="mdk-section-body max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="mdk-h2-mark text-center mb-5">Preguntas frecuentes</h2>
          <FaqList
            tone="dark"
            faqs={[
              { q: "¿El 5% es sobre todas mis ventas?", a: "Solo sobre las ventas atribuibles a MDK. El resto no entra al variable." },
              { q: "¿Quién pone el riesgo hoy?", a: "Vos. La agencia, el Estado y el proveedor cobran igual. MDK comparte el riesgo con el 5% sobre ventas atribuibles." },
              { q: "¿Y las ventas orgánicas o recurrentes?", a: "Quedan fuera si no son atribuibles a MDK." },
              { q: "¿Cómo veo la atribución?", a: "En el reporte mensual, con la base del cálculo." },
            ]}
          />
        </div>
      </section>

      <section id="cierre" className="mdk-section mdk-tone-close py-12 sm:py-16 text-center px-4">
        <SectionDecor accent="glow" />
        <div className="mdk-section-body">
        <h2 className="mdk-h2-close mb-5 max-w-3xl mx-auto">Cada mes que pagás gestión fija es un mes en el que el riesgo sigue siendo solo tuyo.</h2>
        <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
        </div>
      </section>
      <LandingFooter />
      <StickyMobileCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
    </div>
    </SceneShell>
  )
}
