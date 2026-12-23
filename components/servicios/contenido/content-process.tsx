import { Target, Lightbulb, Film, Rocket, BarChart3 } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Target,
    title: "Estrategia de Contenido",
    description: "Definimos tu ICP, mapeamos el buyer journey y creamos un plan editorial alineado a tus objetivos de negocio.",
    deliverables: ["Buyer personas", "Content pillars", "Calendario editorial"]
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Ideación & Guiones",
    description: "Creamos ideas de contenido basadas en datos, tendencias y lo que tu audiencia realmente quiere consumir.",
    deliverables: ["Banco de ideas", "Guiones y copies", "Briefs creativos"]
  },
  {
    number: "03",
    icon: Film,
    title: "Producción",
    description: "Producimos el contenido con equipos especializados en cada formato: video, diseño, redacción y UGC.",
    deliverables: ["Videos y reels", "Diseños y carruseles", "Artículos y posts"]
  },
  {
    number: "04",
    icon: Rocket,
    title: "Publicación & Distribución",
    description: "Publicamos en los canales correctos, en los momentos óptimos, con copies y hashtags optimizados.",
    deliverables: ["Scheduling automatizado", "Cross-posting", "Community management"]
  },
  {
    number: "05",
    icon: BarChart3,
    title: "Análisis & Optimización",
    description: "Medimos resultados, identificamos qué funciona y optimizamos la estrategia para maximizar ROI.",
    deliverables: ["Reportes mensuales", "A/B testing", "Iteración continua"]
  }
]

export function ContentProcess() {
  return (
    <section id="proceso" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Proceso
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 uppercase">
            DE LA ESTRATEGIA{" "}
            <span className="text-gradient-mdk">AL CONTENIDO QUE CONVIERTE</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un proceso estructurado para crear contenido que genera resultados medibles
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative pl-8 pb-12 last:pb-0">
              {/* Timeline line */}
              {index < steps.length - 1 && (
                <div className="absolute left-[15px] top-12 bottom-0 w-px bg-border" />
              )}
              
              {/* Timeline dot */}
              <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-gradient-mdk flex items-center justify-center">
                <span className="text-xs font-bold text-white">{step.number}</span>
              </div>

              <div className="ml-8 bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {step.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {step.deliverables.map((deliverable, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1 rounded-full bg-secondary text-sm text-muted-foreground"
                        >
                          {deliverable}
                        </span>
                      ))}
                    </div>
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
