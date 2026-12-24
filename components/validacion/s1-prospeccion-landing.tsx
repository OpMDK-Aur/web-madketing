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
} from "@/components/validacion/landing-chrome"
import { VideoFacade } from "@/components/validacion/video-facade"
import { pushDataLayer } from "@/components/validacion/tracking"
import { CompactQuote, EyebrowBadge } from "@/components/validacion/visual"
import { SectionDecor, Spotlight } from "@/components/validacion/atmosphere"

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
  const [pauta, setPauta] = useState("")
  const [fee, setFee] = useState("0")
  const [leads, setLeads] = useState("")
  const [pctReunion, setPctReunion] = useState("")
  const [ticket, setTicket] = useState("")
  const [pctCierre, setPctCierre] = useState("")

  const markUsed = () => {
    if (tracked.current) return
    tracked.current = true
    pushDataLayer({ event: "mdk_calc_uso", servicio: "s1" })
  }

  const result = useMemo(() => {
    const inversion = Number(pauta)
    const feeGestion = Number(fee) || 0
    const leadsMes = Number(leads)
    const pct = Number(pctReunion)
    if (!pauta || !leads || !pctReunion || leadsMes <= 0 || pct <= 0) return null
    const reuniones = leadsMes * (pct / 100)
    if (reuniones < 1) {
      return { empty: true as const }
    }
    const costoHoy = (inversion + feeGestion) / reuniones
    const totalMdk = 599 + 50 * reuniones
    const costoMdk = totalMdk / reuniones
    const cierre = Number(pctCierre)
    const costoVenta =
      ticket && pctCierre && cierre > 0
        ? (inversion + feeGestion) / (reuniones * (cierre / 100))
        : null
    return { empty: false as const, reuniones, costoHoy, costoMdk, totalMdk, costoVenta }
  }, [pauta, fee, leads, pctReunion, ticket, pctCierre])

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
        <NumberField id="s1-pauta" label="Inversión mensual en pauta (US$)" value={pauta} onChange={setPauta} min={0} max={20000} />
        <NumberField id="s1-fee" label="Fee mensual de gestión actual (US$)" value={fee} onChange={setFee} min={0} max={10000} optional />
        <NumberField id="s1-leads" label="Leads por mes" value={leads} onChange={setLeads} min={1} max={2000} />
        <NumberField id="s1-pct" label="% de leads que llegan a reunión asistida" value={pctReunion} onChange={setPctReunion} min={1} max={100} />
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
          <p className="text-sm text-muted-foreground">Cargá pauta, leads y % de reunión asistida para ver el costo.</p>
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
                <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-accent" style={{ width: `${(result.costoHoy / maxBar) * 100}%` }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>MDK</span><span>{money(result.costoMdk)}</span></div>
                <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-primary" style={{ width: `${(result.costoMdk / maxBar) * 100}%` }} /></div>
              </div>
            </div>
            {result.costoVenta ? (
              <p className="text-sm text-muted-foreground">Costo por venta actual: {money(result.costoVenta)}</p>
            ) : null}
            <p className="text-xs text-muted-foreground">Cálculo con los datos que cargaste. La inversión en pauta se abona directo a las plataformas.</p>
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

      <section className="mdk-section pt-20 sm:pt-24 pb-8 sm:pb-12">
        <SectionDecor motif="s1" watermark="01" pattern="dots" orb="left" />
        <div className="mdk-section-body max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <EyebrowBadge>PROSPECCIÓN B2B · OUTBOUND + MARCA PERSONAL</EyebrowBadge>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground">Cada lunes tu equipo comercial arranca la semana igual:</p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
              Excel lleno de leads.
              <span className="block text-gradient-mdk mt-1">Agenda vacía de reuniones.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
              Integramos prospección saliente por LinkedIn y mail con marca personal operada con IA. Base US$ 599 + US$ 50 solo por reunión asistida.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="mdk-cta-shine bg-gradient-mdk text-white hover:opacity-90 rounded-full">
                <a href="#calculadora">Calculá tu costo por reunión</a>
              </Button>
              <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" className="rounded-full border border-border bg-transparent text-foreground hover:bg-secondary" />
            </div>
          </div>
          <div>
            <VideoFacade servicio={SERVICIO} videoId="717bAXh3FUQ" title="MDK · solución integral para aumentar ventas" aspect="short" />
            <CompactQuote
              tag="CITA · VENTAS DESDE ADENTRO"
              quote="Para el equipo de ventas el lead barato es nada, o a veces el lead caro lo es todo."
              attribution="Martín Giorgis · MDK"
            />
          </div>
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12 bg-[#101010] border-y border-primary/20">
        <SectionDecor motif="s1" watermark="02" pattern="grid" orb="right" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <div className="mb-8 space-y-4 text-base text-muted-foreground leading-relaxed">
            <p>Esos leads salieron de tu pauta.</p>
            <p>Las horas de llamarlos también.</p>
            <p>Y tu costo por venta carga con las dos cosas.</p>
            <p>
              Integramos prospección saliente por LinkedIn y mail con la marca personal de tu vocero, operada con IA, para que tus vendedores se sienten con decisores de tu ICP.
            </p>
            <p className="text-foreground">El variable de US$ 50 se paga solo cuando la reunión ocurre.</p>
            <p className="text-sm">30 minutos sin pitch de venta: revisamos tus números de pauta, leads y costo por venta.</p>
          </div>
          <S1Calculator />
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12">
        <SectionDecor motif="s1" watermark="03" pattern="dots" orb="center" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-5">Una reunión asistida no sale de un mensaje en frío. Sale de un sistema.</h2>
          <Tabs defaultValue="icp" className="mdk-tab-smooth">
            <TabsList className="w-full h-auto flex flex-wrap justify-center gap-1 bg-card p-1">
              <TabsTrigger value="icp">ICP y cuentas</TabsTrigger>
              <TabsTrigger value="outbound">Outbound LinkedIn + mail</TabsTrigger>
              <TabsTrigger value="marca">Marca personal con IA</TabsTrigger>
            </TabsList>
            <TabsContent value="icp" className="mt-4 p-5 rounded-2xl border border-border bg-card text-base text-muted-foreground leading-relaxed">
              Definimos por escrito qué empresa y qué cargo cuentan como reunión válida. Armamos la lista de decisores sobre ese criterio.
            </TabsContent>
            <TabsContent value="outbound" className="mt-4 p-5 rounded-2xl border border-border bg-card text-base text-muted-foreground leading-relaxed">
              Secuencias salientes por cuenta, con mensajes escritos para el cargo que decide.
            </TabsContent>
            <TabsContent value="marca" className="mt-4 p-5 rounded-2xl border border-border bg-card text-base text-muted-foreground leading-relaxed">
              El vocero de tu empresa publica criterio antes de que llegue el mensaje. Un decisor responde distinto cuando ya vio quién le escribe. Cada pieza sale con su aprobación.
            </TabsContent>
          </Tabs>
          <p className="mt-5 text-base text-center text-foreground leading-relaxed">Confirmamos asistencia y tu equipo recibe el brief del prospecto antes de la reunión.</p>
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-10 bg-primary/10 border-y border-primary/20">
        <SectionDecor motif="s1" watermark="04" pattern="grid" orb="left" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-3">
            <Spotlight className="rounded-2xl border border-primary/30 bg-background p-4 text-center">
              <p className="font-display text-3xl text-primary">US$ 599</p>
              <p className="text-xs text-muted-foreground mt-1">por mes</p>
            </Spotlight>
            <Spotlight className="rounded-2xl border border-primary/30 bg-background p-4 text-center">
              <p className="font-display text-3xl text-primary">US$ 50</p>
              <p className="text-xs text-muted-foreground mt-1">por reunión asistida</p>
            </Spotlight>
          </div>
          <div className="mt-5 space-y-3 text-base text-muted-foreground leading-relaxed text-center">
            <p className="text-foreground">US$ 599 por mes + US$ 50 por reunión asistida.</p>
            <p>Una reunión agendada a la que el prospecto no asiste no se factura.</p>
            <p>Las reuniones fuera del criterio de ICP acordado quedan sin cargo.</p>
          </div>
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12">
        <SectionDecor motif="s1" watermark="05" pattern="dots" orb="none" />
        <div className="mdk-section-body max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-semibold text-center mb-5">Preguntas frecuentes</h2>
          <FaqList
            faqs={[
              { q: "¿Qué pasa si el prospecto no asiste?", a: "Esa reunión no genera el variable de US$ 50." },
              { q: "¿Cómo se define el ICP?", a: "En el diagnóstico, por escrito: industria, tamaño, cargo que decide y criterios de descarte." },
              { q: "¿Quién aprueba los mensajes de marca personal?", a: "El vocero de tu empresa, antes de publicar." },
              { q: "¿Cómo convive con mi pauta actual?", a: "La pauta sigue captando la demanda que entra; el outbound va a buscar a las cuentas que elegiste." },
            ]}
          />
        </div>
      </section>

      <section className="mdk-section py-10 sm:py-14 border-t border-border text-center px-4 bg-card/40">
        <SectionDecor motif="s1" watermark="06" pattern="grid" orb="center" rule={false} />
        <div className="mdk-section-body">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-5 max-w-2xl mx-auto">Cada lead que tu equipo filtra consume horas que podrían estar en una reunión con quien decide.</h2>
        <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
        </div>
      </section>
      <LandingFooter />
    </div>
  )
}
