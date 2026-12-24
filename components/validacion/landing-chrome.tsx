"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import {
  DiagnosticoFormDialog,
  type ValidacionServicio,
} from "@/components/vsl/diagnostico-form-dialog"

export function LandingHeader({
  servicio,
  cta,
}: {
  servicio: ValidacionServicio
  cta: string
}) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
        <Logo className="h-7 sm:h-8 w-auto flex-shrink-0" />
        <DiagnosticoFormDialog servicio={servicio} eyebrow="Diagnóstico comercial">
          <Button
            size="sm"
            className="mdk-cta-shine bg-gradient-mdk text-white hover:opacity-90 rounded-full font-medium uppercase tracking-wide h-9 px-3 sm:px-4 text-xs sm:text-sm"
          >
            <span className="sm:hidden">Agendar</span>
            <span className="hidden sm:inline">{cta}</span>
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </DiagnosticoFormDialog>
      </div>
    </header>
  )
}

export function LandingCta({
  servicio,
  cta,
  className,
}: {
  servicio: ValidacionServicio
  cta: string
  className?: string
}) {
  return (
    <DiagnosticoFormDialog servicio={servicio} eyebrow="Diagnóstico comercial">
      <Button
        size="lg"
        className={
          className ||
          "mdk-cta-shine w-full sm:w-auto bg-gradient-mdk text-white hover:opacity-90 rounded-full font-medium uppercase tracking-wide h-auto px-6 py-4"
        }
      >
        {cta}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </DiagnosticoFormDialog>
  )
}

export function LandingFooter() {
  return (
    <footer className="py-6 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-muted-foreground">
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
  )
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="space-y-2">
      {faqs.map((faq) => (
        <details key={faq.q} className="mdk-spotlight border border-border rounded-xl px-4 bg-card group">
          <summary className="cursor-pointer list-none py-3 text-sm sm:text-base text-foreground flex items-center justify-between gap-3">
            {faq.q}
            <span className="text-muted-foreground group-open:rotate-180 transition-transform">▾</span>
          </summary>
          <p className="pb-3 text-sm text-muted-foreground leading-snug">{faq.a}</p>
        </details>
      ))}
    </div>
  )
}
