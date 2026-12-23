import { Search, Layers, Settings, Zap, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Auditoría de datos",
    description: "Mapeamos todas tus fuentes de datos: CRM, marketing, facturación",
    duration: "Semana 1",
    deliverables: ["Inventario de fuentes", "Gaps identificados", "Plan de integración"]
  },
  {
    icon: Layers,
    step: "02",
    title: "Diseño de modelo",
    description: "Definimos métricas clave y estructura de datos unificada",
    duration: "Semana 2",
    deliverables: ["KPIs definidos", "Modelo de datos", "Mockups de dashboards"]
  },
  {
    icon: Settings,
    step: "03",
    title: "Integración",
    description: "Conectamos todas las fuentes y automatizamos la actualización",
    duration: "Semana 3-4",
    deliverables: ["Pipelines de datos", "ETL configurado", "Validación de datos"]
  },
  {
    icon: Zap,
    step: "04",
    title: "Construcción",
    description: "Creamos los dashboards con los visuales definidos",
    duration: "Semana 5-6",
    deliverables: ["Dashboards funcionales", "Filtros y drilldowns", "Accesos configurados"]
  },
  {
    icon: TrendingUp,
    step: "05",
    title: "Capacitación y soporte",
    description: "Entrenamos a tu equipo y brindamos soporte continuo",
    duration: "Ongoing",
    deliverables: ["Training del equipo", "Documentación", "Soporte mensual"]
  }
]

export function BiProcess() {
  return (
    <section id="proceso" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Proceso
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            DE DATOS CAÓTICOS A{" "}
            <span className="text-gradient-mdk">INSIGHTS ACCIONABLES</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            En 6 semanas tenés dashboards funcionando con datos reales de tu operación
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-border" />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step card */}
                <div className="bg-card border border-border rounded-xl p-6 h-full hover:border-primary/50 transition-colors">
                  {/* Icon and step number */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-mdk flex items-center justify-center">
                      <step.icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-3xl font-bold text-muted-foreground/30">{step.step}</span>
                  </div>

                  {/* Duration badge */}
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium mb-3">
                    {step.duration}
                  </span>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {step.description}
                  </p>

                  {/* Deliverables */}
                  <div className="pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Entregables:</p>
                    <ul className="space-y-1">
                      {step.deliverables.map((item, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
