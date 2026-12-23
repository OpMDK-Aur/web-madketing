import { CheckCircle2, TrendingUp } from "lucide-react"

export function SEOProcess() {
  const steps = [
    {
      number: "1",
      title: "Auditoría & Análisis",
      description: "Analizar posición actual, competencia, keywords oportunidades",
      duration: "Semana 1-2"
    },
    {
      number: "2",
      title: "Estrategia & Planning",
      description: "Definir roadmap SEO/GEO con keywords, contenido y tácticas prioritarias",
      duration: "Semana 2-3"
    },
    {
      number: "3",
      title: "Implementación On-Site",
      description: "Optimizar estructura, velocidad, contenido, schemas y UX",
      duration: "Semana 4-8"
    },
    {
      number: "4",
      title: "Content & Link Building",
      description: "Crear contenido optimizado y construir links de calidad",
      duration: "Semana 8-16"
    },
    {
      number: "5",
      title: "Monitoreo & Optimización",
      description: "Seguimiento de rankings, ajustes continuos y reporte de resultados",
      duration: "Ongoing"
    }
  ]

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            PROCESO SEO MDK
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Metodología probada que va de 4-6 meses para ver rankings consolidados
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex gap-6 md:gap-8 pb-6 md:pb-8 last:pb-0 last:border-b-0 border-b border-border"
            >
              {/* Step number */}
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-mdk text-white font-bold">
                  {step.number}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-0">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground mb-3">{step.description}</p>
                  </div>
                  <div className="text-sm text-primary font-medium uppercase tracking-wide whitespace-nowrap">
                    {step.duration}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
