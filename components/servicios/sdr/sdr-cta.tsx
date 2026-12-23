import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"

const includes = [
  "Equipo de SDRs dedicado",
  "Secuencias multicanal personalizadas",
  "Listas de prospectos verificados",
  "Dashboard de métricas en tiempo real",
  "Reuniones calificadas en tu calendario",
  "Sin contratos de permanencia"
]

export function SDRCTA() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-card via-card to-primary/5 border border-border rounded-2xl p-8 sm:p-12 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
              Empezá a llenar tu pipeline{" "}
              <span className="text-primary">en 2 semanas</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Agendá una llamada de diagnóstico y te mostramos cómo podemos generar 15-25 reuniones mensuales con tus clientes ideales.
            </p>

            {/* What's included */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8 max-w-lg mx-auto text-left">
              {includes.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Button 
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-7 h-auto group"
              asChild
            >
              <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
                Quiero más reuniones
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>

            <p className="mt-4 text-sm text-muted-foreground">
              Llamada de 30 minutos sin compromiso
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
