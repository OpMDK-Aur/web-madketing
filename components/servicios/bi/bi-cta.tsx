import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const includes = [
  "Auditoría de fuentes de datos actuales",
  "Definición de KPIs prioritarios",
  "Demo de dashboards relevantes",
  "Estimación de tiempos y costos",
  "Plan de implementación personalizado"
]

export function BiCta() {
  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Content */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 text-balance uppercase">
            DEJÁ DE GESTIONAR{" "}
            <span className="text-gradient-mdk">A CIEGAS</span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Agendá una sesión de diagnóstico de datos. En 45 minutos te mostramos qué dashboards necesitás y cómo implementarlos.
          </p>

          {/* What's included */}
          <div className="bg-card border border-border rounded-2xl p-8 mb-10 text-left">
            <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
              Qué incluye la sesión gratuita:
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {includes.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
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
              AGENDAR DIAGNÓSTICO DE DATOS
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>

          {/* Trust text */}
          <p className="mt-6 text-sm text-muted-foreground">
            45 minutos | Sin compromiso | Para empresas con CRM activo
          </p>
        </div>
      </div>
    </section>
  )
}
