"use client"

import { useMemo, useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { pushDataLayer } from "@/components/validacion/tracking"
import { Spotlight } from "@/components/validacion/atmosphere"
import { bumpExplored, setScene } from "@/components/validacion/scene/scene-store"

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

export function S1Calculator() {
  const tracked = useRef(false)
  const [inversion, setInversion] = useState("")
  const [fee, setFee] = useState("0")
  const [contactos, setContactos] = useState("")
  const [pctReunion, setPctReunion] = useState("")
  const [ticket, setTicket] = useState("")
  const [pctCierre, setPctCierre] = useState("")

  const markUsed = () => {
    setScene({ calc: 0.8 })
    bumpExplored(10)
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

