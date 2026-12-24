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
    <div id="calculadora" className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-2xl">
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
        <NumberField id="s1-ticket" label="Ticket promedio (US$)" value={ticket} onChange={setTicket} min={0} max={100000} optional />
        <NumberField id="s1-cierre" label="% de reuniones que cierran" value={pctCierre} onChange={setPctCierre} min={1} max={100} optional />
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
  )
}

export function S1ProspeccionLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingHeader servicio={SERVICIO} cta="Agendá tu diagnóstico" />

      <section className="pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <p className="text-sm text-primary font-medium mb-4">Prospección B2B · outbound + marca personal</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight text-foreground mb-5 text-balance">
              Cada lunes tu equipo comercial arranca la semana con un Excel lleno de leads y una agenda vacía de reuniones.
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
              Esos leads salieron de tu pauta. Las horas de llamarlos también. Y tu costo por venta carga con las dos cosas. Integramos prospección saliente por LinkedIn y mail con la marca personal de tu vocero, operada con IA, para que tus vendedores se sienten con decisores de tu ICP. El variable de US$ 50 se paga solo cuando la reunión ocurre.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-3">
              <Button asChild size="lg" className="bg-gradient-mdk text-white hover:opacity-90 rounded-full">
                <a href="#calculadora">Calculá tu costo por reunión</a>
              </Button>
              <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" className="rounded-full border border-border bg-transparent text-foreground hover:bg-secondary" />
            </div>
            <p className="text-sm text-muted-foreground">30 minutos sin pitch de venta: revisamos tus números de pauta, leads y costo por venta.</p>
            <p className="mt-4 text-sm text-primary font-medium">US$ 599 + US$ 50 por reunión asistida</p>
          </div>
          <S1Calculator />
        </div>
      </section>

      <section className="py-12 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6">Una reunión asistida no sale de un mensaje en frío. Sale de un sistema.</h2>
          <Tabs defaultValue="icp">
            <TabsList className="w-full h-auto flex flex-wrap justify-center gap-1 bg-card p-1">
              <TabsTrigger value="icp">ICP y cuentas</TabsTrigger>
              <TabsTrigger value="outbound">Outbound LinkedIn + mail</TabsTrigger>
              <TabsTrigger value="marca">Marca personal con IA</TabsTrigger>
            </TabsList>
            <TabsContent value="icp" className="mt-4 p-5 rounded-2xl border border-border bg-card text-muted-foreground">
              Definimos por escrito qué empresa y qué cargo cuentan como reunión válida. Armamos la lista de decisores sobre ese criterio.
            </TabsContent>
            <TabsContent value="outbound" className="mt-4 p-5 rounded-2xl border border-border bg-card text-muted-foreground">
              Secuencias salientes por cuenta, con mensajes escritos para el cargo que decide.
            </TabsContent>
            <TabsContent value="marca" className="mt-4 p-5 rounded-2xl border border-border bg-card text-muted-foreground">
              El vocero de tu empresa publica criterio antes de que llegue el mensaje. Un decisor responde distinto cuando ya vio quién le escribe. Cada pieza sale con su aprobación.
            </TabsContent>
          </Tabs>
          <p className="mt-4 text-sm text-center text-foreground">Confirmamos asistencia y tu equipo recibe el brief del prospecto antes de la reunión.</p>
        </div>
      </section>

      <section className="py-12 bg-card/40 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <VideoFacade servicio={SERVICIO} videoId="717bAXh3FUQ" title="MDK · solución integral para aumentar ventas" aspect="short" />
          <blockquote className="mt-6 text-center text-lg text-foreground">
            “Para el equipo de ventas el lead barato es nada.”
            <footer className="mt-2 text-sm text-muted-foreground">Ventas desde adentro, Ep. 2</footer>
          </blockquote>
        </div>
      </section>

      <section className="py-12 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-lg text-foreground">US$ 599 por mes + US$ 50 por reunión asistida.</p>
          <p className="mt-2 text-sm text-muted-foreground">Una reunión agendada a la que el prospecto no asiste no se factura. Las reuniones fuera del criterio de ICP acordado quedan sin cargo.</p>
        </div>
      </section>

      <section className="py-12 bg-card/40 border-t border-border">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-semibold text-center mb-6">Preguntas frecuentes</h2>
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

      <section className="py-14 border-t border-border text-center px-4">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6 max-w-2xl mx-auto">Cada lead que tu equipo filtra consume horas que podrían estar en una reunión con quien decide.</h2>
        <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
      </section>
      <LandingFooter />
    </div>
  )
}
