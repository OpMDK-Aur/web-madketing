"use client"

import { useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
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
import { EyebrowBadge, PressHeadline } from "@/components/validacion/visual"
import { SectionDecor, Spotlight } from "@/components/validacion/atmosphere"

const SERVICIO = "ecommerce-resultados" as const

function money(value: number) {
  return `US$ ${value.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`
}

function S3Simulator() {
  const tracked = useRef(false)
  const [fee, setFee] = useState(1500)
  const [ventas, setVentas] = useState(10000)

  const markUsed = () => {
    if (tracked.current) return
    tracked.current = true
    pushDataLayer({ event: "mdk_calc_uso", servicio: "s3" })
  }

  const result = useMemo(() => {
    const mdk = 599 + 0.05 * ventas
    const diferencia = fee - mdk
    const equilibrio = fee > 599 ? (fee - 599) / 0.05 : null
    return { mdk, diferencia, equilibrio }
  }, [fee, ventas])

  const maxBar = Math.max(fee, result.mdk, 1)

  return (
    <Spotlight className="rounded-2xl border border-border bg-card p-5 sm:p-6">
    <div id="simulador">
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
      </div>
    </div>
    </Spotlight>
  )
}

export function S3EcommerceLanding() {
  return (
    <div className="mdk-landing mdk-landing-s3 min-h-screen bg-background text-foreground overflow-x-hidden">
      <LandingHeader servicio={SERVICIO} cta="Agendá tu diagnóstico" />

      <section className="mdk-section pt-20 sm:pt-24 pb-8">
        <SectionDecor motif="s3" watermark="01" pattern="grid" orb="left" />
        <div className="mdk-section-body max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <EyebrowBadge>ECOMMERCE · PAGO POR RESULTADOS</EyebrowBadge>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.05] text-balance">
              El ROAS de tu reporte y las ventas de tu tienda
              <span className="block text-gradient-mdk mt-1">cuentan historias distintas.</span>
            </h1>
            <p className="mt-4 inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs sm:text-sm text-foreground">
              Base US$ 599 (tracking real + operación) + 5% solo sobre ventas atribuibles a MDK.
            </p>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Auditamos tu atribución real y alineamos nuestro variable a las ventas que entran en tu caja, no a los clics del reporte.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="mdk-cta-shine bg-gradient-mdk text-white rounded-full">
                <a href="#simulador">Compará tu fee</a>
              </Button>
              <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" className="rounded-full border border-border bg-transparent text-foreground hover:bg-secondary" />
            </div>
          </div>
          <Spotlight className="rounded-2xl border border-primary/25 bg-card p-4 sm:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-background p-3">
                <p className="text-[11px] text-muted-foreground mb-1">ROAS de plataforma</p>
                <p className="font-display text-3xl">4.2x</p>
              </div>
              <div className="rounded-xl bg-background p-3">
                <p className="text-[11px] text-muted-foreground mb-1">Ventas en tu tienda</p>
                <p className="font-display text-3xl">US$ 18.400</p>
              </div>
              <div className="rounded-xl bg-primary/10 p-3">
                <p className="text-[11px] text-muted-foreground mb-1">Atribuibles a MDK</p>
                <p className="font-display text-3xl text-primary">US$ 10.000</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Ejemplo ilustrativo.</p>
          </Spotlight>
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12 bg-[#0c0c0c] border-y border-primary/25">
        <SectionDecor motif="s3" watermark="02" pattern="press" orb="right" />
        <div className="mdk-section-body max-w-4xl mx-auto px-4 sm:px-6 space-y-5">
          <PressHeadline
            tag="#TITULAR · VENTAS DESDE ADENTRO · EP. 2"
            quote="Invertí y vendí. Y en el medio no sé qué pasó. Si es que vendí."
            attribution="Martín Giorgis · MDK · Podcast Ventas desde adentro, Ep. 2"
          />
          <VideoFacade servicio={SERVICIO} videoId="fypOWK7SbRY" start={445} title="Ventas desde adentro · Ep. 2" />
          <div className="pt-2 space-y-4 text-base text-muted-foreground leading-relaxed">
            <p>Tu proveedor cobra su fee todos los meses, venda o no la pauta.</p>
            <p>
              Integramos la gestión de campañas y el tracking de tu ecommerce para que veas qué ventas son atribuibles a MDK y cuánto te costó cada una.
            </p>
            <p className="text-foreground">Por eso nuestro esquema tiene una base mensual fija y un variable que se cobra solo sobre esas ventas.</p>
            <p>
              Para que el ROAS de plataforma, las ventas de tu tienda y las ventas atribuibles a MDK coincidan, hace falta tracking integrado a tu tienda y una regla de atribución escrita.
            </p>
            <p>Esa es la base fija del esquema; el variable llega después, y solo sobre ventas atribuibles a MDK.</p>
          </div>
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12 bg-[#121212] border-y border-primary/30">
        <SectionDecor motif="s3" watermark="03" pattern="grid" orb="center" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-5">Antes de mover una campaña, revisamos cómo mide tu tienda.</h2>
          <Tabs defaultValue="plataforma" className="mdk-tab-smooth">
            <TabsList className="w-full justify-center bg-card">
              <TabsTrigger value="plataforma">Plataforma</TabsTrigger>
              <TabsTrigger value="tienda">Tienda</TabsTrigger>
              <TabsTrigger value="atribucion">Atribución</TabsTrigger>
            </TabsList>
            <TabsContent value="plataforma" className="mt-4 p-5 rounded-2xl border border-border bg-card text-base text-muted-foreground leading-relaxed">
              Lo que Meta y Google atribuyen, con sus ventanas y demoras.
            </TabsContent>
            <TabsContent value="tienda" className="mt-4 p-5 rounded-2xl border border-border bg-card text-base text-muted-foreground leading-relaxed">
              Las ventas que efectivamente se registraron.
            </TabsContent>
            <TabsContent value="atribucion" className="mt-4 p-5 rounded-2xl border border-border bg-card text-base text-muted-foreground leading-relaxed">
              La regla escrita que define qué venta es atribuible a MDK.
            </TabsContent>
          </Tabs>
          <div className="mt-5 space-y-3 text-base text-center text-foreground leading-relaxed">
            <p>Este trabajo de ingeniería de tracking y la operación dedicada de tus campañas tienen un costo fijo mensual, igual todos los meses.</p>
            <p>Lo que varía depende de las ventas atribuibles a MDK.</p>
          </div>
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12 bg-[#101010] border-y border-primary/20">
        <SectionDecor motif="s3" watermark="04" pattern="grid" orb="left" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <S3Simulator />
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12">
        <SectionDecor motif="s3" watermark="05" pattern="dots" orb="right" />
        <div className="mdk-section-body max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4">Cómo se compone lo que pagás: US$ 599 de base + 5% sobre ventas atribuibles a MDK.</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <Spotlight className="rounded-2xl border border-border bg-card p-4">
              <p className="font-display text-3xl text-primary">US$ 599</p>
              <p className="text-sm font-medium text-foreground mt-2">Base fija · US$ 599 por mes</p>
              <p className="text-base text-muted-foreground mt-2 leading-relaxed">Cubre la ingeniería de tracking integrada a tu tienda, la regla de atribución escrita y la operación dedicada de tus campañas. Es lo que hace que el reporte muestre ventas reales y no números inflados de plataforma.</p>
            </Spotlight>
            <Spotlight className="rounded-2xl border border-primary/30 bg-primary/10 p-4">
              <p className="font-display text-3xl text-primary">5%</p>
              <p className="text-sm font-medium text-foreground mt-2">Variable · 5% sobre ventas atribuibles a MDK</p>
              <p className="text-base text-muted-foreground mt-2 leading-relaxed">Nuestro variable crece solo cuando crecen las ventas que se pueden atribuir a MDK. El incentivo queda puesto en vender, no en subir tu presupuesto de pauta.</p>
            </Spotlight>
          </div>
          <div className="mt-4 space-y-3 text-base leading-relaxed">
            <p className="text-muted-foreground">Las ventas orgánicas, recurrentes o de otros canales quedan fuera si no son atribuibles a MDK.</p>
            <p className="text-muted-foreground">Cada reporte muestra la base del cálculo.</p>
            <p className="text-muted-foreground">La inversión en pauta se abona directo a las plataformas.</p>
            <p className="text-foreground">Con US$ 10.000 en ventas atribuibles a MDK, el variable es US$ 500 y el total del mes US$ 1.099.</p>
          </div>
        </div>
      </section>

      <section className="mdk-section py-8 sm:py-12 bg-card/40 border-t border-border">
        <SectionDecor motif="s3" watermark="06" pattern="lines" orb="none" />
        <div className="mdk-section-body max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-semibold text-center mb-5">Preguntas frecuentes</h2>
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

      <section className="mdk-section py-10 sm:py-14 border-t border-border text-center px-4">
        <SectionDecor motif="s3" watermark="07" pattern="grid" orb="center" rule={false} />
        <div className="mdk-section-body">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-5 max-w-2xl mx-auto">Cada mes que pagás gestión sin ver qué ventas generó es un mes decidiendo sobre números de plataforma.</h2>
        <LandingCta servicio={SERVICIO} cta="Agendá tu diagnóstico" />
        </div>
      </section>
      <LandingFooter />
    </div>
  )
}
