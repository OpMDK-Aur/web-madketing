"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import {
  DiagnosticoFormDialog,
  type ValidacionServicio,
} from "@/components/vsl/diagnostico-form-dialog"
import { MDK_PHONE_DISPLAY, MDK_TEL_URL, MDK_WHATSAPP_URL } from "@/components/validacion/contact"
import { SceneProgress } from "@/components/validacion/scene/hero-control"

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
        <SceneProgress />
        <DiagnosticoFormDialog servicio={servicio} eyebrow="Diagnóstico comercial">
          <Button
            size="sm"
            className="mdk-cta-shine mdk-cta-press bg-gradient-mdk text-[#141414] hover:opacity-100 rounded-full font-medium uppercase tracking-wide h-9 px-3 sm:px-4 text-xs sm:text-sm"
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
          "mdk-cta-shine mdk-cta-press w-full sm:w-auto bg-gradient-mdk text-[#141414] hover:opacity-100 rounded-full font-medium uppercase tracking-wide h-auto px-6 py-4"
        }
      >
        {cta}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </DiagnosticoFormDialog>
  )
}

export function StickyMobileCta({
  servicio,
  cta,
}: {
  servicio: ValidacionServicio
  cta: string
}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 220)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!visible) return null

  return (
    <div className="mdk-sticky-cta md:hidden">
      <LandingCta
        servicio={servicio}
        cta={cta}
        className="mdk-cta-shine mdk-cta-press w-full bg-gradient-mdk text-[#141414] hover:opacity-100 rounded-full font-medium uppercase tracking-wide h-12 px-5"
      />
    </div>
  )
}

export function LandingFooter() {
  return (
    <footer className="py-6 px-4 pb-24 md:pb-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-muted-foreground">
        <div className="flex items-center gap-3">
          <Logo className="h-5 w-auto opacity-70" />
          <span>© {new Date().getFullYear()} MDK · Madketing S.R.L.</span>
        </div>
        <div className="flex items-center gap-5">
          <a href="mailto:info@madketing.io" className="hover:text-primary transition-colors">
            info@madketing.io
          </a>
          <a href={MDK_TEL_URL} className="hover:text-primary transition-colors">
            {MDK_PHONE_DISPLAY}
          </a>
          <a
            href={MDK_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  )
}

export function FaqList({ faqs, tone = "light" }: { faqs: { q: string; a: string }[]; tone?: "light" | "dark" }) {
  return (
    <div className="space-y-2">
      {faqs.map((faq) => (
        <details key={faq.q} className={`mdk-spotlight ${tone === "dark" ? "mdk-card-faq-dark" : "mdk-card-faq"} rounded-2xl px-4 group`}>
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
