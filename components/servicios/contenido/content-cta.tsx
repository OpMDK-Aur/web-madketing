import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const includes = [
  "Auditoría de tu contenido actual",
  "Análisis de tu competencia",
  "Propuesta de content pillars",
  "Calendario editorial de 30 días",
  "Presupuesto personalizado"
]

export function ContentCta() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main CTA */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 uppercase">
            DEJÁ DE CREAR{" "}
            <span className="text-gradient-mdk">CONTENIDO QUE NADIE VE</span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Agendá una sesión de estrategia gratuita y te mostramos cómo convertir tu contenido en una máquina de generación de demanda.
          </p>

          {/* What's included */}
          <div className="bg-card border border-border rounded-xl p-6 mb-8 text-left">
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4 text-center">
              Qué incluye la sesión
            </p>
            <div className="grid sm:grid-cols-2 gap-3 max-w-xl mx-auto">
              {includes.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <Button 
            size="lg"
            className="bg-gradient-mdk text-white hover:opacity-90 text-lg px-10 py-7 h-auto group rounded-full font-medium uppercase tracking-wide"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              AGENDAR SESIÓN DE ESTRATEGIA
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>

          <p className="mt-6 text-sm text-muted-foreground">
            60 minutos de estrategia pura. Ideal para empresas que ya generan contenido pero quieren más resultados.
          </p>
        </div>
      </div>
    </section>
  )
}
