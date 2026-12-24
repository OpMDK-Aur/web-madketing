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

const SERVICIO = "ecommerce-resultados" as const

function money(value: number) {
  return `US$ ${value.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`
}

function S3Simulator() {
  const tracked = useRef(false)
  const [fee, setFee] = useState(1500)
  const [ventas, setVentas] = useState(10000)
  const [pauta, setPauta] = useState(0)

  const markUsed = () => {
    if (tracked.current) return
    tracked.current = true
    pushDataLayer({ event: "mdk_calc_uso", servicio: "s3" })
  }

  const result = useMemo(() => {
    const mdk = 599 + 0.05 * ventas
    const diferencia = fee - mdk
    const equilibrio = fee > 599 ? (fee - 599) / 0.05 : null
    const costoVenta = ventas > 0 ? (mdk + pauta) / ventas : null
    return { mdk, diferencia, equilibrio, costoVenta }
  }, [fee, ventas, pauta])

  const maxBar = Math.max(fee, result.mdk, 1)

  return (
    <div id="simulador" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h2 className="text-2xl font-semibold mb-2">Mové tu fee actual y tus ventas atribuibles. La diferencia aparece al instante.</h2>
      <p className="text-xs text-muted-foreground mb-5">Comparación orientativa con tus datos. Las ventas atribuibles se definen con la regla acordada por escrito.</p>
      <div className="space-y-5" onPointerDown={markUsed}>
        <div>
          <div className="flex justify-between text-sm mb-2"><label htmlFor="s3-fee">Fee mensual actual de gestión</label><span>{money(fee)}</span></div>
          <Slider id="s3-fee" min={0} max={10000} step={50} value={[fee]} onValueChange={(v) => { markUsed(); setFee(v[0] ?? 0) }} />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-2"><label htmlFor="s3-ventas">Ventas mensuales atribuibles a MDK</label><span>{money(ventas)}</span></div>
          <Slider id="s3-ventas" min={0} max={200000} step={500} value={[ventas]} onValueChange={(v) => { markUsed(); setVentas(v[0] ?? 0) }} />
        </div>
        <div>
          <label htmlFor="s3-pauta" className="text-sm">Inversión mensual en pauta · opcional, solo para costo por venta</label>
          <Input id="s3-pauta" className="mt-2 h-9 bg-background" inputMode="decimal" value={pauta || ""} placeholder="0" onChange={(e) => { markUsed(); setPauta(Number(e.target.value) || 0) }} />
        </div>
      </div>
      <div className="mt-5 rounded-xl border border-border bg-background p-4 space-y-3" aria-live="polite">
        <p className="text-sm leading-relaxed">
          Con fee fijo pagás <strong>{money(fee)}</strong> todos los meses, venda o no la pauta. Con MDK pagás <strong>US$ 599 de base + {money(0.05 * ventas)} de variable (5%)</strong> = <strong>{money(result.mdk)}</strong>.
        </p>
        <div>
          <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>Fee fijo</span><span>{money(fee)}</span></div>
          <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-accent" style={{ width: `${(fee / maxBar) * 100}%` }} /></div>
        </div>
        <div>
          <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>MDK</span><span>{money(result.mdk)}</span></div>
          <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full bg-primary" style={{ width: `${(result.mdk / maxBar) * 100}%` }} /></div>
        </div>
        <p className="text-sm text-muted-foreground">
          {result.equilibrio
            ? `Punto de equilibrio: ${money(result.equilibrio)} en ventas atribuibles a MDK.`
            : "Con tu fee actual, el esquema MDK parte de US$ 599 más el variable."}
        </p>
        {result.costoVenta ? <p className="text-sm text-muted-foreground">Costo por venta con MDK: {money(result.costoVenta)}</p> : null}
      </div>
    </div>
  )
}

export function S3EcommerceLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingHeader servicio={SERVICIO} cta="Agendá tu diagnóstico" />

      <section className="pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <p className="text-sm text-primary font-medium mb-4">Ecommerce · panel de control</p>
            <h1 className="font-display text-3xl sm:text-5xl leading-tight mb-5 text-balance">
              El ROAS de tu reporte y las ventas de tu tienda cuentan historias distintas.
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
              Tu proveedor cobra su fee todos los meses, venda o no la pauta. Integramos la gestión de campañas y el tracking de tu ecommerce para que veas qué ventas son atribuibles a MDK y cuánto te costó cada una. Por eso nuestro esquema tiene una base mensual fija y un variable que se cobra solo sobre esas ventas.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="bg-gradient-mdk text-white rounded-full">
                <a href="#simulador">Compará tu fee</a>
              </Button>
              <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" className="rounded-full border border-border bg-transparent text-foreground hover:bg-secondary" />
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <div className="rounded-xl bg-background p-3">
                <p className="text-[11px] text-muted-foreground mb-1">ROAS de plataforma</p>
                <p className="text-xl font-semibold">4.2x</p>
              </div>
              <div className="rounded-xl bg-background p-3">
                <p className="text-[11px] text-muted-foreground mb-1">Ventas registradas en tu tienda</p>
                <p className="text-xl font-semibold">US$ 18.400</p>
              </div>
              <div className="rounded-xl bg-primary/10 p-3">
                <p className="text-[11px] text-muted-foreground mb-1">Ventas atribuibles a MDK</p>
                <p className="text-xl font-semibold text-primary">US$ 10.000</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mb-3">Ejemplo ilustrativo.</p>
            <p className="text-sm text-foreground leading-relaxed">
              Para que estos tres números coincidan hace falta tracking integrado a tu tienda y una regla de atribución escrita. Esa es la base fija del esquema; el variable llega después, y solo sobre ventas atribuibles a MDK.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6">Antes de mover una campaña, revisamos cómo mide tu tienda.</h2>
          <Tabs defaultValue="plataforma">
            <TabsList className="w-full justify-center bg-card">
              <TabsTrigger value="plataforma">Plataforma</TabsTrigger>
              <TabsTrigger value="tienda">Tienda</TabsTrigger>
              <TabsTrigger value="atribucion">Atribución</TabsTrigger>
            </TabsList>
            <TabsContent value="plataforma" className="mt-4 p-5 rounded-2xl border border-border bg-card text-muted-foreground">
              Lo que Meta y Google atribuyen, con sus ventanas y demoras.
            </TabsContent>
            <TabsContent value="tienda" className="mt-4 p-5 rounded-2xl border border-border bg-card text-muted-foreground">
              Las ventas que efectivamente se registraron.
            </TabsContent>
            <TabsContent value="atribucion" className="mt-4 p-5 rounded-2xl border border-border bg-card text-muted-foreground">
              La regla escrita que define qué venta es atribuible a MDK.
            </TabsContent>
          </Tabs>
          <p className="mt-4 text-sm text-center text-foreground">
            Este trabajo de ingeniería de tracking y la operación dedicada de tus campañas tienen un costo fijo mensual, igual todos los meses. Lo que varía depende de las ventas atribuibles a MDK.
          </p>
        </div>
      </section>

      <section className="py-12 bg-card/40 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <VideoFacade servicio={SERVICIO} videoId="fypOWK7SbRY" start={445} title="Ventas desde adentro · Ep. 2" />
          <blockquote className="mt-6 text-center text-lg">
            “Muchas veces la publicidad entra en un agujero negro de puse plata, salieron ventas y en el medio de eso hay un montón de etapas.”
            <footer className="mt-2 text-sm text-muted-foreground">Ventas desde adentro, Ep. 2</footer>
          </blockquote>
        </div>
      </section>

      <section className="py-12 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <S3Simulator />
        </div>
      </section>

      <section className="py-12 bg-card/40 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">Cómo se compone lo que pagás: US$ 599 de base + 5% sobre ventas atribuibles a MDK.</h2>
          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-background p-5">
              <p className="font-semibold mb-2">Base fija · US$ 599 por mes</p>
              <p className="text-sm text-muted-foreground">Cubre la ingeniería de tracking integrada a tu tienda, la regla de atribución escrita y la operación dedicada de tus campañas. Es lo que hace que el reporte muestre ventas reales y no números inflados de plataforma.</p>
            </div>
            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
              <p className="font-semibold mb-2">Variable · 5% sobre ventas atribuibles a MDK</p>
              <p className="text-sm text-muted-foreground">Nuestro variable crece solo cuando crecen las ventas que se pueden atribuir a MDK. El incentivo queda puesto en vender, no en subir tu presupuesto de pauta.</p>
            </div>
            <p className="text-sm text-muted-foreground">Las ventas orgánicas, recurrentes o de otros canales quedan fuera si no son atribuibles a MDK. Cada reporte muestra la base del cálculo. La inversión en pauta se abona directo a las plataformas.</p>
            <p className="text-sm text-foreground">Con US$ 10.000 en ventas atribuibles a MDK, el variable es US$ 500 y el total del mes US$ 1.099.</p>
          </div>
        </div>
      </section>

      <section className="py-12 border-t border-border">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-semibold text-center mb-6">Preguntas frecuentes</h2>
          <FaqList
            faqs={[
              { q: "¿El 5% es sobre todas mis ventas?", a: "Solo sobre las ventas atribuibles a MDK." },
              { q: "¿Y las ventas orgánicas o recurrentes?", a: "Quedan fuera si no son atribuibles a MDK." },
              { q: "¿Cómo veo la atribución?", a: "En el reporte mensual, con la base del cálculo." },
              { q: "¿Qué pasa con mi tracking actual?", a: "Lo revisamos en el diagnóstico antes de mover campañas." },
            ]}
          />
        </div>
      </section>

      <section className="py-14 border-t border-border text-center px-4">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6 max-w-2xl mx-auto">Cada mes que pagás gestión sin ver qué ventas generó es un mes decidiendo sobre números de plataforma.</h2>
        <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
      </section>
      <LandingFooter />
    </div>
  )
}
