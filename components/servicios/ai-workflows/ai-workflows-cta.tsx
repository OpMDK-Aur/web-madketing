import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const includes = [
  "Análisis de tu proceso comercial actual",
  "Identificación de 3-5 automatizaciones de alto impacto",
  "Estimación de ahorro de tiempo y ROI",
  "Roadmap de implementación",
  "Demo en vivo de soluciones similares"
]

export function AIWorkflowsCTA() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 text-balance uppercase">
            DESCUBRÍ CUÁNTO TIEMPO{" "}
            <span className="text-gradient-mdk">PODÉS RECUPERAR</span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
            En una sesión de diagnóstico gratuita, mapeamos tu proceso actual y te mostramos exactamente qué se puede automatizar y cuánto vas a ahorrar.
          </p>

          {/* What's included */}
          <div className="bg-card border border-border rounded-2xl p-8 mb-10 text-left">
            <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
              Qué incluye el diagnóstico gratuito
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {includes.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <Button 
            size="lg"
            className="bg-gradient-mdk text-white hover:opacity-90 text-lg px-10 py-7 h-auto group rounded-full font-medium uppercase tracking-wide"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              AGENDAR DIAGNÓSTICO DE AUTOMATIZACIÓN
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>

          {/* Trust text */}
          <p className="mt-6 text-sm text-muted-foreground">
            60 minutos | Sin compromiso | Para empresas con proceso comercial activo
          </p>
        </div>
      </div>
    </section>
  )
}
