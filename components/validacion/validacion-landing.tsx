"use client"

import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Logo } from "@/components/logo"
import { DiagnosticoFormDialog } from "@/components/vsl/diagnostico-form-dialog"
import { validationClientLogos } from "@/components/validacion/client-logos"
import type { ValidacionLandingContent } from "@/components/validacion/types"

function CtaButton({
  content,
  className,
}: {
  content: ValidacionLandingContent
  className?: string
}) {
  return (
    <DiagnosticoFormDialog servicio={content.servicio} eyebrow={content.dialogEyebrow}>
      <Button
        size="lg"
        className={
          className ||
          "bg-gradient-mdk text-white hover:opacity-90 group rounded-full font-medium uppercase tracking-wide h-auto px-6 sm:px-8 py-5 sm:py-6 whitespace-normal text-center"
        }
      >
        {content.cta}
        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </Button>
    </DiagnosticoFormDialog>
  )
}

function HeroVisual({ servicio }: { servicio: ValidacionLandingContent["servicio"] }) {
  if (servicio === "prospeccion-b2b") {
    return (
      <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Reuniones asistidas</h3>
          <span className="text-sm text-primary font-medium">ICP acordado</span>
        </div>
        <div className="space-y-3 mt-4">
          {[
            { role: "Director comercial", channel: "LinkedIn", status: "Asistida" },
            { role: "Gerente de compras", channel: "Mail", status: "Asistida" },
            { role: "CEO", channel: "LinkedIn", status: "Brief enviado" },
          ].map((item) => (
            <div
              key={item.role}
              className="flex items-center justify-between gap-3 p-3 rounded-lg bg-muted/50"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{item.role}</p>
                <p className="text-xs text-muted-foreground">{item.channel}</p>
              </div>
              <span className="text-xs text-primary font-medium flex-shrink-0">{item.status}</span>
            </div>
          ))}
        </div>
        <div className="pt-4 mt-4 border-t border-border text-sm text-muted-foreground">
          El variable sigue a la asistencia efectiva del decisor.
        </div>
      </div>
    )
  }

  if (servicio === "ads-ia") {
    return (
      <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Registro en Aurelia</h3>
          <span className="text-sm text-primary font-medium">Trazabilidad</span>
        </div>
        <div className="space-y-3 mt-4">
          {[
            { label: "Criterio configurado con tu empresa", value: "Visible" },
            { label: "Clasificación del contacto", value: "Calificado" },
            { label: "Derivación a ventas", value: "Con contexto" },
            { label: "Indicador de dirección", value: "Costo por venta" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 p-3 rounded-lg bg-muted/50"
            >
              <p className="text-sm text-foreground">{item.label}</p>
              <span className="text-xs text-primary font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (servicio === "ecommerce-resultados") {
    return (
      <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Reporte de atribución</h3>
          <span className="text-sm text-primary font-medium">Tienda + campañas</span>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          {[
            { label: "Ventas atribuibles a MDK", value: "Base del 5%" },
            { label: "Costo por venta", value: "Visible" },
            { label: "Inversión en pauta", value: "Plataformas" },
            { label: "Ventas fuera de regla", value: "Fuera del cálculo" },
          ].map((item) => (
            <div key={item.label} className="p-4 rounded-xl bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
              <p className="text-sm font-semibold text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl">
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <h3 className="font-semibold text-foreground">Hoja de ruta a 12 meses</h3>
        <span className="text-sm text-primary font-medium">4 semanas</span>
      </div>
      <div className="space-y-3 mt-4">
        {[
          { label: "Estrategia comercial", value: "Segmentación y objetivos" },
          { label: "Estructura y proceso", value: "Cartera, roles e indicadores" },
          { label: "Infraestructura", value: "Sistemas, canales e IA" },
          { label: "Entregable", value: "Plan y siguiente paso" },
        ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 p-3 rounded-lg bg-muted/50"
            >
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <span className="text-xs text-muted-foreground">{item.value}</span>
            </div>
        ))}
      </div>
    </div>
  )
}

export function ValidacionLanding({ content }: { content: ValidacionLandingContent }) {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Logo className="h-7 sm:h-8 w-auto flex-shrink-0" />
          <DiagnosticoFormDialog servicio={content.servicio} eyebrow={content.dialogEyebrow}>
            <Button
              size="sm"
              className="bg-gradient-mdk text-white hover:opacity-90 rounded-full font-medium uppercase tracking-wide h-9 px-3 sm:px-4 text-xs sm:text-sm"
            >
              <span className="sm:hidden">Agendar</span>
              <span className="hidden sm:inline">{content.cta}</span>
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </DiagnosticoFormDialog>
        </div>
      </header>

      <section className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[128px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="text-sm text-primary font-medium uppercase tracking-wider">
                  {content.badge}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground mb-6 text-balance uppercase leading-tight">
                {content.h1}
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
                {content.h2}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <CtaButton content={content} />
              </div>
              <p className="text-sm text-muted-foreground">{content.microcopy}</p>
            </div>
            <div className="relative">
              <HeroVisual servicio={content.servicio} />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            El costo de seguir igual
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground mt-4 mb-6 text-balance uppercase">
            {content.costTitle}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{content.costBody}</p>
        </div>
      </section>

      <section className="py-20 bg-card/40 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              {content.mechanismEyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mt-4 text-balance uppercase">
              {content.mechanismTitle}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.steps.map((step) => (
              <div
                key={step.number}
                className="p-6 bg-background border border-border rounded-xl hover:border-primary/50 transition-colors h-full"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-bold text-muted-foreground/30">{step.number}</span>
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {content.pricing && (
        <section className="py-20 border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                Pricing
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-foreground mt-4 text-balance uppercase">
                {content.pricing.title}
              </h2>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8 space-y-4">
              {content.pricing.lines.map((line) => (
                <p key={line} className="text-muted-foreground leading-relaxed">
                  {line}
                </p>
              ))}
              <div className="pt-4 border-t border-border space-y-3">
                {content.pricing.notes.map((note) => (
                  <div key={note} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    <p className="text-sm text-foreground">{note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {content.extra && (
        <section className="py-20 bg-card/40 border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              {content.extra.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mt-4 mb-6 text-balance uppercase">
              {content.extra.title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{content.extra.body}</p>
            <div className="grid sm:grid-cols-3 gap-4">
              {content.extra.points.map((point) => (
                <div key={point} className="p-4 bg-background border border-border rounded-xl">
                  <Check className="h-4 w-4 text-primary mb-3" />
                  <p className="text-sm text-foreground">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {content.deliverable && (
        <section className="py-20 border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              {content.deliverable.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mt-4 mb-6 text-balance uppercase">
              {content.deliverable.title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {content.deliverable.body}
            </p>
            <div className="space-y-3">
              {content.deliverable.items.map((item) => (
                <div key={item} className="flex items-start gap-3 p-4 bg-card border border-border rounded-xl">
                  <Check className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <p className="text-sm text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {content.investment && (
        <section className="py-20 bg-card/40 border-t border-border">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              {content.investment.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mt-4 mb-6 text-balance uppercase">
              {content.investment.title}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">{content.investment.body}</p>
            <CtaButton content={content} />
          </div>
        </section>
      )}

      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              {content.proof.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mt-4 mb-4 text-balance uppercase">
              {content.proof.title}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{content.proof.body}</p>
          </div>

          <div className="flex justify-center mb-12">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-5 rounded-2xl border border-border bg-card">
              <p className="text-xs text-muted-foreground uppercase tracking-widest">
                Google Partner Premier
              </p>
            </div>
          </div>

          {content.proof.showClientLogos && (
            <div className="relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-background to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-background to-transparent" />
              <div className="flex gap-6 animate-marquee">
                {[...validationClientLogos, ...validationClientLogos].map((client, index) => (
                  <div
                    key={`${client.name}-${index}`}
                    className={`flex-shrink-0 flex items-center justify-center rounded-xl border border-border w-36 h-20 px-4 ${
                      client.hasBg ? "bg-[#c0392b]" : "bg-white"
                    }`}
                  >
                    <img
                      src={client.src}
                      alt={client.name}
                      className="max-h-12 max-w-full w-auto object-contain"
                      style={{
                        ...(!client.hasBg ? { mixBlendMode: "multiply" as const } : {}),
                        transform: `scale(${client.scale})`,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-card/40 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">FAQ</span>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mt-4 uppercase">
              Preguntas frecuentes
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {content.faqs.map((faq, index) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${index}`}
                className="border border-border rounded-xl px-5 bg-background"
              >
                <AccordionTrigger className="text-foreground hover:no-underline text-base">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[128px]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-6 text-balance uppercase">
            {content.closeTitle}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">{content.closeBody}</p>
          <CtaButton content={content} />
          <p className="mt-4 text-sm text-muted-foreground">{content.microcopy}</p>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <Logo className="h-5 w-auto opacity-70" />
            <span>© {new Date().getFullYear()} MDK · Madketing S.R.L.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="mailto:info@madketing.io" className="hover:text-primary transition-colors">
              info@madketing.io
            </a>
            <a
              href="https://wa.me/5493512398012"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              +54 9 351 239-8012
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
