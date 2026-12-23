import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"

const included = [
  "Auditoría completa de campañas actuales",
  "Análisis de competencia y benchmarks",
  "Propuesta de estrategia multicanal",
  "Estimación de resultados y presupuesto",
  "Sin compromiso ni costo"
]

export function AdsCTA() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Content */}
        <span className="text-sm font-medium text-primary uppercase tracking-widest">
          Empezá ahora
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-6 text-balance uppercase">
          AUDITORÍA GRATUITA{" "}
          <span className="text-gradient-mdk">DE TUS CAMPAÑAS</span>
        </h2>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          En 60 minutos analizamos tus campañas actuales y te mostramos exactamente dónde estás perdiendo presupuesto y oportunidades.
        </p>

        {/* What's included */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {included.map((item, index) => (
            <div 
              key={index}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border"
            >
              <CheckCircle className="h-4 w-4 text-primary" />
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
            AGENDAR AUDITORÍA GRATUITA
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>

        {/* Trust text */}
        <p className="mt-6 text-sm text-muted-foreground">
          Sin compromiso ni costo • Solo para empresas con inversión mínima de $1,000 USD/mes en ads
        </p>
      </div>
    </section>
  )
}
