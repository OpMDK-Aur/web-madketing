import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SEOCTA() {
  const includes = [
    "Auditoría SEO técnica completa",
    "Análisis competitivo detallado",
    "Estrategia de keywords para 12 meses",
    "Propuesta de implementación",
    "Timeline y presupuesto estimado"
  ]

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-br from-secondary/50 via-background to-background">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-block mb-6 px-4 py-2 rounded-full border border-primary/50 bg-primary/5">
          <span className="text-sm font-medium text-primary uppercase tracking-wide">Próximos pasos</span>
        </div>

        {/* Content */}
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 text-balance uppercase">
          QUERÉS DOMINAR{" "}
          <span className="text-gradient-mdk">
            GOOGLE EN TU INDUSTRIA
          </span>
        </h2>

        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
          Agendá una auditoría SEO gratuita. Vemos tu sitio, competencia y oportunidades reales de posicionamiento.
        </p>

        {/* CTA Button */}
        <Button 
          size="lg"
          className="bg-gradient-mdk text-white hover:opacity-90 text-lg px-10 py-7 h-auto group rounded-full font-medium uppercase tracking-wide mb-12"
          asChild
        >
          <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
            Auditoría SEO Gratuita
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>

        {/* Includes */}
        <div className="bg-card/50 border border-border rounded-xl p-8">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">La auditoría incluye:</p>
          <ul className="space-y-3">
            {includes.map((item, index) => (
              <li key={index} className="flex items-center gap-3 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0"></div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
