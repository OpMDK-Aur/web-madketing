"use client"

import { useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FaqList,
  LandingCta,
  LandingFooter,
  LandingHeader,
  StickyMobileCta,
} from "@/components/validacion/landing-chrome"
import { pushDataLayer } from "@/components/validacion/tracking"
import { CompactQuote, EyebrowBadge } from "@/components/validacion/visual"
import { SectionDecor, Spotlight } from "@/components/validacion/atmosphere"
import { AnimatedNumber, HeroParallax, Reveal } from "@/components/validacion/motion"
import { S1ProcessVisual } from "@/components/validacion/s1-process-visual"

const SERVICIO = "prospeccion-b2b" as const

function money(value: number) {
  return `US$ ${value.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`
}

function NumberField({
  id,
  label,
  value,
  onChange,
  min,
  max,
  optional,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  min: number
  max: number
  optional?: boolean
}) {
  const numeric = value === "" ? min : Math.min(max, Math.max(min, Number(value) || min))
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm text-foreground">
          {label}
          {optional ? <span className="text-muted-foreground"> · opcional</span> : null}
        </label>
        <Input
          id={id}
          inputMode="decimal"
          value={value}
          placeholder="—"
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-24 bg-background"
        />
      </div>
      <Slider
        min={min}
        max={max}
        step={1}
        value={[numeric]}
        onValueChange={(next) => onChange(String(next[0] ?? min))}
        aria-label={label}
      />
    </div>
  )
}

function S1Calculator() {
  const tracked = useRef(false)
  const [inversion, setInversion] = useState("")
  const [fee, setFee] = useState("0")
  const [contactos, setContactos] = useState("")
  const [pctReunion, setPctReunion] = useState("")
  const [ticket, setTicket] = useState("")
  const [pctCierre, setPctCierre] = useState("")

  const markUsed = () => {
    if (tracked.current) return
    tracked.current = true
    pushDataLayer({ event: "mdk_calc_uso", servicio: "s1" })
  }

  const result = useMemo(() => {
    const gasto = Number(inversion)
    const feeGestion = Number(fee) || 0
    const contactosMes = Number(contactos)
    const pct = Number(pctReunion)
    if (!inversion || !contactos || !pctReunion || contactosMes <= 0 || pct <= 0) return null
    const reuniones = contactosMes * (pct / 100)
    if (reuniones < 1) {
      return { empty: true as const }
    }
    const costoHoy = (gasto + feeGestion) / reuniones
    const totalMdk = 599 + 50 * reuniones
    const costoMdk = totalMdk / reuniones
    const cierre = Number(pctCierre)
    const costoVenta =
      ticket && pctCierre && cierre > 0
        ? (gasto + feeGestion) / (reuniones * (cierre / 100))
        : null
    return { empty: false as const, reuniones, costoHoy, costoMdk, totalMdk, costoVenta }
  }, [inversion, fee, contactos, pctReunion, ticket, pctCierre])

  const maxBar = result && !result.empty ? Math.max(result.costoHoy, result.costoMdk, 1) : 1

  return (
    <Spotlight className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-2xl">
    <div id="calculadora">
      <p className="text-xs uppercase tracking-widest text-primary mb-2">Calculadora</p>
      <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-1">
        Poné tus números. El costo real de una reunión asistida aparece solo.
      </h2>
      <p className="text-xs text-muted-foreground mb-5">Comparación orientativa con tus datos</p>
      <div
        className="space-y-4"
        onChange={markUsed}
        onPointerDown={markUsed}
      >
        <NumberField id="s1-pauta" label="Inversión mensual actual en prospección (US$)" value={inversion} onChange={setInversion} min={0} max={20000} />
        <NumberField id="s1-fee" label="Fee mensual de gestión actual (US$)" value={fee} onChange={setFee} min={0} max={10000} optional />
        <NumberField id="s1-leads" label="Contactos a decisores por mes" value={contactos} onChange={setContactos} min={1} max={2000} />
        <NumberField id="s1-pct" label="% de contactos que llegan a reunión asistida" value={pctReunion} onChange={setPctReunion} min={1} max={100} />
        <details className="rounded-xl border border-border bg-background px-3 py-2">
          <summary className="cursor-pointer text-sm text-muted-foreground">Sumar ticket y cierre para ver costo por venta</summary>
          <div className="mt-3 space-y-4">
            <NumberField id="s1-ticket" label="Ticket promedio (US$)" value={ticket} onChange={setTicket} min={0} max={100000} optional />
            <NumberField id="s1-cierre" label="% de reuniones que cierran" value={pctCierre} onChange={setPctCierre} min={1} max={100} optional />
          </div>
        </details>
      </div>
      <div className="mt-5 rounded-xl bg-background border border-border p-4" aria-live="polite">
        {!result ? (
          <p className="text-sm text-muted-foreground">Cargá inversión, contactos y % de reunión asistida para ver el costo.</p>
        ) : result.empty ? (
          <p className="text-sm text-foreground">Con estos números, hoy no llega ninguna reunión asistida por mes.</p>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-foreground leading-relaxed">
              Hoy cada reunión asistida con un decisor te cuesta <strong>{money(result.costoHoy)}</strong>. Con MDK, cada reunión asistida cuesta <strong>{money(result.costoMdk)}</strong> de honorarios: US$ 599 de operación + US$ 50 por reunión asistida.
            </p>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>Hoy</span><span>{money(result.costoHoy)}</span></div>
                <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${(result.costoHoy / maxBar) * 100}%` }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>MDK</span><span>{money(result.costoMdk)}</span></div>
                <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-primary transition-[width] duration-300" style={{ width: `${(result.costoMdk / maxBar) * 100}%` }} /></div>
              </div>
            </div>
            {result.costoVenta ? (
              <p className="text-sm text-muted-foreground">Costo por venta actual: {money(result.costoVenta)}</p>
            ) : null}
            <p className="text-xs text-muted-foreground">Cálculo con los datos que cargaste. Sales Navigator se abona directo a LinkedIn.</p>
          </div>
        )}
      </div>
    </div>
    </Spotlight>
  )
}

export function S1ProspeccionLanding() {
  return (
    <div className="mdk-landing mdk-landing-s1 min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingHeader servicio={SERVICIO} cta="Agendá tu diagnóstico" />

      <section className="mdk-section mdk-tone-dark pt-20 sm:pt-24 pb-8 sm:pb-12">
        <SectionDecor accent="nodes" />
        <div className="mdk-hero-glow" aria-hidden="true" />
        <div className="mdk-section-body max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-start">
          <HeroParallax>
            <EyebrowBadge>PROSPECCIÓN B2B · MARCA PERSONAL + SALES NAVIGATOR</EyebrowBadge>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] text-balance">
              Tu mercado no te conoce
              <span className="block text-gradient-mdk mt-1">aunque seas el mejor.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
              Sin autoridad en LinkedIn no hay reunión. Construimos la marca personal del fundador y un proceso con Sales Navigator + IA que llega a decisores.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="mdk-cta-shine mdk-cta-press bg-gradient-mdk text-[#141414] hover:opacity-100 rounded-full">
                <a href="#proceso">Ver el proceso</a>
              </Button>
              <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" className="mdk-cta-press rounded-full border border-border bg-transparent text-foreground hover:bg-secondary" />
            </div>
          </HeroParallax>
          <Reveal delay={0.08}>
            <S1ProcessVisual />
            <CompactQuote
              tag="CITA · VENTAS DESDE ADENTRO"
              quote="Para el equipo de ventas el lead barato es nada, o a veces el lead caro lo es todo."
              attribution="Martín Giorgis · MDK"
            />
          </Reveal>
        </div>
      </section>

      <section id="proceso" className="mdk-section mdk-tone-bone py-10 sm:py-14">
        <SectionDecor accent="geo" />
        <div className="mdk-section-body max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-2">Marca personal primero. Después, la reunión.</h2>
            <p className="text-center text-sm text-muted-foreground mb-8 max-w-2xl mx-auto">
              El decisor responde distinto cuando ya vio quién le escribe.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-3">
            {[
              { n: "01", t: "Perfil y posicionamiento", d: "El fundador deja de ser un desconocido. El perfil habla el idioma del ICP." },
              { n: "02", t: "Contenido con IA", d: "Criterio publicado con tu voz. Cada pieza sale con tu aprobación." },
              { n: "03", t: "Sales Navigator + IA", d: "Cuentas, personalización y reuniones asistidas con quien decide." },
            ].map((item, index) => (
              <Reveal key={item.n} delay={index * 0.08}>
                <Spotlight className="mdk-card-lift h-full rounded-2xl border border-border bg-card p-5">
                  <p className="font-display text-3xl text-primary">{item.n}</p>
                  <p className="mt-2 font-medium text-foreground">{item.t}</p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.d}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.12} className="mt-8">
            <S1Calculator />
          </Reveal>
        </div>
      </section>

      <section className="mdk-section mdk-tone-dark py-10 sm:py-14">
        <SectionDecor accent="none" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-5">Una reunión asistida no sale de un mensaje en frío. Sale de un sistema.</h2>
          </Reveal>
          <Tabs defaultValue="marca" className="mdk-tab-smooth">
            <TabsList className="w-full h-auto flex flex-wrap justify-center gap-1 bg-[#1a1a1a] border border-primary/30 p-1">
              <TabsTrigger value="marca">Marca personal</TabsTrigger>
              <TabsTrigger value="navigator">Sales Navigator</TabsTrigger>
              <TabsTrigger value="ia">IA y reunión</TabsTrigger>
            </TabsList>
            <TabsContent value="marca" className="mt-4 p-5 rounded-2xl border border-primary/35 bg-[#1a1a1a] text-base text-[#d4d4d4] leading-relaxed shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              Perfil, posicionamiento y contenido con IA. El vocero publica criterio antes de que llegue el mensaje. Cada pieza sale con su aprobación.
            </TabsContent>
            <TabsContent value="navigator" className="mt-4 p-5 rounded-2xl border border-primary/35 bg-[#1a1a1a] text-base text-[#d4d4d4] leading-relaxed shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              Definimos por escrito qué empresa y qué cargo cuentan como reunión válida. Sales Navigator arma la lista de cuentas y decisores sobre ese criterio.
            </TabsContent>
            <TabsContent value="ia" className="mt-4 p-5 rounded-2xl border border-primary/35 bg-[#1a1a1a] text-base text-[#d4d4d4] leading-relaxed shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              La IA personaliza el contacto por cuenta y cargo. Confirmamos asistencia y tu equipo recibe el brief del prospecto antes de la reunión.
            </TabsContent>
          </Tabs>
          <p className="mt-5 text-base text-center text-foreground leading-relaxed">Confirmamos asistencia y tu equipo recibe el brief del prospecto antes de la reunión.</p>
        </div>
      </section>

      <section className="mdk-section mdk-tone-dark py-10 sm:py-12 border-y border-primary/20">
        <SectionDecor accent="none" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-3">
            <Spotlight className="rounded-2xl border border-primary/40 bg-[#1a1a1a] p-4 text-center shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              <p className="font-display text-3xl text-primary">
                US$ <AnimatedNumber value={599} />
              </p>
              <p className="text-xs text-[#d4d4d4] mt-1">por mes</p>
            </Spotlight>
            <Spotlight className="rounded-2xl border border-primary/40 bg-[#1a1a1a] p-4 text-center shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              <p className="font-display text-3xl text-primary">
                US$ <AnimatedNumber value={50} />
              </p>
              <p className="text-xs text-[#d4d4d4] mt-1">por reunión asistida</p>
            </Spotlight>
          </div>
          <div className="mt-5 space-y-3 text-base text-muted-foreground leading-relaxed text-center">
            <p className="text-foreground">US$ 599 por mes + US$ 50 por reunión asistida.</p>
            <p>Una reunión agendada a la que el prospecto no asiste no se factura.</p>
            <p>Las reuniones fuera del criterio de ICP acordado quedan sin cargo.</p>
          </div>
        </div>
      </section>

      <section className="mdk-section mdk-tone-light py-10 sm:py-14">
        <SectionDecor accent="arcs" />
        <div className="mdk-section-body max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-semibold text-center mb-5">Preguntas frecuentes</h2>
          <FaqList
            faqs={[
              { q: "¿Qué pasa si el prospecto no asiste?", a: "Esa reunión no genera el variable de US$ 50." },
              { q: "¿Cómo se define el ICP?", a: "En el diagnóstico, por escrito: industria, tamaño, cargo que decide y criterios de descarte." },
              { q: "¿Quién aprueba el contenido de marca personal?", a: "El vocero de tu empresa, antes de publicar." },
              { q: "¿Sales Navigator está incluido?", a: "La licencia de Sales Navigator se abona directo a LinkedIn. MDK opera el proceso." },
            ]}
          />
        </div>
      </section>

      <section className="mdk-section mdk-tone-close py-12 sm:py-16 text-center px-4">
        <SectionDecor accent="glow" />
        <div className="mdk-section-body">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-5 max-w-2xl mx-auto">Cada semana sin autoridad en LinkedIn es una reunión que el decisor le da a otro.</h2>
        <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
        </div>
      </section>
      <LandingFooter />
      <StickyMobileCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
    </div>
  )
}
