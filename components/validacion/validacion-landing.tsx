"use client"

import { ArrowRight, Check, X } from "lucide-react"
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
          "w-full sm:w-auto bg-gradient-mdk text-white hover:opacity-90 group rounded-full font-medium uppercase tracking-wide h-auto px-6 sm:px-8 py-4 sm:py-5 whitespace-normal text-center"
        }
      >
        {content.cta}
        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </Button>
    </DiagnosticoFormDialog>
  )
}

export function ValidacionLanding({ content }: { content: ValidacionLandingContent }) {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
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

      <section className="relative pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-16 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-[110px]" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-[110px]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-xs sm:text-sm text-primary font-medium">{content.badge}</span>
          </div>
          <h1 className="font-display text-[1.85rem] sm:text-4xl lg:text-5xl tracking-tight text-foreground mb-4 text-balance uppercase leading-[1.15]">
            {content.h1}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed text-pretty max-w-2xl mx-auto">
            {content.h2}
          </p>
          <div className="flex justify-center mb-4">
            <CtaButton content={content} />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {content.chips.map((chip) => (
              <span
                key={chip}
                className="px-3 py-1 rounded-full border border-border bg-card text-xs text-muted-foreground"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl sm:text-4xl text-foreground text-center mb-8 uppercase text-balance">
            {content.compareTitle}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-border bg-card/60 p-5 sm:p-6">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Hoy</p>
              <ul className="space-y-3">
                {content.today.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                      <X className="h-3.5 w-3.5 text-accent" />
                    </span>
                    <span className="text-sm sm:text-base text-muted-foreground leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5 sm:p-6">
              <p className="text-xs uppercase tracking-widest text-primary mb-4">Con MDK</p>
              <ul className="space-y-3">
                {content.withMdk.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check className="h-3.5 w-3.5 text-primary" />
                    </span>
                    <span className="text-sm sm:text-base text-foreground leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-card/40 border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl sm:text-4xl text-foreground text-center mb-8 uppercase text-balance">
            {content.stepsTitle}
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {content.steps.map((step) => (
              <div
                key={step.number}
                className="p-5 bg-background border border-border rounded-2xl"
              >
                <span className="text-2xl font-bold text-primary/70">{step.number}</span>
                <h3 className="text-lg font-semibold text-foreground mt-3 mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-snug">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-xs uppercase tracking-widest text-primary text-center mb-3">
            {content.offer.eyebrow}
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-border bg-card p-6 text-center">
              <p className="font-display text-3xl sm:text-4xl text-foreground uppercase">
                {content.offer.primary}
              </p>
              <p className="text-sm text-muted-foreground mt-2">{content.offer.primaryNote}</p>
            </div>
            {content.offer.secondary && (
              <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6 text-center">
                <p className="font-display text-3xl sm:text-4xl text-primary uppercase">
                  {content.offer.secondary}
                </p>
                <p className="text-sm text-foreground mt-2">{content.offer.secondaryNote}</p>
              </div>
            )}
          </div>
          <div className="mt-4 space-y-1 text-center">
            {content.offer.notes.map((note) => (
              <p key={note} className="text-sm text-muted-foreground">
                {note}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-card/40 border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-center text-xs sm:text-sm text-muted-foreground uppercase tracking-widest mb-6">
            {content.proofLine}
          </p>
          {content.showClientLogos && (
            <div className="relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-background to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-background to-transparent" />
              <div className="flex gap-4 animate-marquee">
                {[...validationClientLogos, ...validationClientLogos].map((client, index) => (
                  <div
                    key={`${client.name}-${index}`}
                    className={`flex-shrink-0 flex items-center justify-center rounded-xl border border-border w-28 h-16 px-3 ${
                      client.hasBg ? "bg-[#c0392b]" : "bg-white"
                    }`}
                  >
                    <img
                      src={client.src}
                      alt={client.name}
                      className="max-h-10 max-w-full w-auto object-contain"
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

      <section className="py-12 sm:py-16 border-t border-border">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl sm:text-3xl text-foreground text-center mb-6 uppercase">
            Preguntas frecuentes
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {content.faqs.map((faq, index) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${index}`}
                className="border border-border rounded-xl px-4 bg-card"
              >
                <AccordionTrigger className="text-foreground hover:no-underline text-sm sm:text-base py-3">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-snug">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-14 sm:py-20 relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-[110px]" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-[110px]" />
        </div>
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-4xl text-foreground mb-6 text-balance uppercase">
            {content.closeTitle}
          </h2>
          <CtaButton content={content} />
        </div>
      </section>

      <footer className="py-6 px-4 border-t border-border">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <Logo className="h-5 w-auto opacity-70" />
            <span>© {new Date().getFullYear()} MDK · Madketing S.R.L.</span>
          </div>
          <div className="flex items-center gap-5">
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
