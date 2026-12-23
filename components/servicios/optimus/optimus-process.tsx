import { Search, FileText, Settings, Play, BarChart3 } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Diagnóstico Inicial",
    description: "Evaluamos el estado actual de tu sistema comercial. Identificamos brechas entre las tres capas y oportunidades de mejora inmediata.",
    icon: Search,
    duration: "1-2 semanas"
  },
  {
    number: "02",
    title: "Diseño del Sistema",
    description: "Diseñamos la estrategia, estructura y proceso comercial alineados. Definimos KPIs, roles y flujos de trabajo específicos.",
    icon: FileText,
    duration: "2-3 semanas"
  },
  {
    number: "03",
    title: "Implementación",
    description: "Configuramos la infraestructura tecnológica, capacitamos al equipo y establecemos el sistema de incentivos adecuado.",
    icon: Settings,
    duration: "4-6 semanas"
  },
  {
    number: "04",
    title: "Activación",
    description: "Ponemos el sistema en marcha con acompañamiento cercano. Ajustamos procesos según feedback real del equipo.",
    icon: Play,
    duration: "2-4 semanas"
  },
  {
    number: "05",
    title: "Optimización Continua",
    description: "Monitoreamos resultados, identificamos oportunidades de mejora y escalamos las prácticas que funcionan.",
    icon: BarChart3,
    duration: "Ongoing"
  }
]

export function OptimusProcess() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">Implementación</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase mt-4 mb-6 text-balance">
            CÓMO{" "}
            <span className="text-gradient-mdk">IMPLEMENTAMOS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un proceso estructurado de 10-15 semanas para transformar tu área comercial en un sistema gobernable.
          </p>
        </div>

        {/* Process steps */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />
            
            <div className="space-y-8">
              {steps.map((step, index) => (
                <div key={index} className="relative flex gap-6 md:gap-8">
                  {/* Icon */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-mdk rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                      <step.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <div>
                        <span className="text-xs font-medium text-primary uppercase tracking-wider">Paso {step.number}</span>
                        <h3 className="text-lg font-semibold text-foreground mt-1">{step.title}</h3>
                      </div>
                      <span className="text-xs px-3 py-1 bg-muted rounded-full text-muted-foreground">
                        {step.duration}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline summary */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-card border border-border rounded-full">
            <span className="text-muted-foreground">Tiempo total de implementación:</span>
            <span className="font-semibold text-primary">10-15 semanas</span>
          </div>
        </div>
      </div>
    </section>
  )
}
