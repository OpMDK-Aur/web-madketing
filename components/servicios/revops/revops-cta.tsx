import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const includes = [
  "Diagnóstico de tu operación actual",
  "Identificación de quick wins",
  "Roadmap priorizado de mejoras",
  "Estimación de impacto en revenue"
]

export function RevOpsCta() {
  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Content */}
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Empezá ahora
          </span>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-6 text-balance uppercase">
            TU OPERACIÓN{" "}
            <span className="text-gradient-mdk">PUEDE SER MEJOR</span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Agendá una sesión de diagnóstico gratuita. Analizamos tu operación actual y te mostramos dónde están las oportunidades de mejora.
          </p>

          {/* What's included */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {includes.map((item, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border"
              >
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <Button 
            size="lg"
            className="bg-gradient-mdk text-white hover:opacity-90 text-lg px-10 py-7 h-auto group rounded-full font-medium uppercase tracking-wide"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              AGENDAR MI DIAGNÓSTICO
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>

          {/* Trust text */}
          <p className="mt-6 text-sm text-muted-foreground">
            60 minutos de sesión estratégica sin compromiso
          </p>
        </div>
      </div>
    </section>
  )
}
