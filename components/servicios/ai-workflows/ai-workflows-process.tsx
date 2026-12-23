import { Search, PenTool, Code, Rocket, RefreshCw } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Diagnóstico",
    duration: "Semana 1",
    description: "Mapeamos tu proceso comercial actual e identificamos las tareas que más tiempo consumen y mayor impacto tienen en la conversión",
    deliverables: ["Mapa de procesos actual", "Lista de quick wins", "ROI proyectado"]
  },
  {
    number: "02",
    icon: PenTool,
    title: "Diseño",
    duration: "Semana 2",
    description: "Diseñamos los workflows y agentes priorizando los que van a generar mayor impacto en el menor tiempo",
    deliverables: ["Arquitectura de solución", "Flujos detallados", "Integraciones necesarias"]
  },
  {
    number: "03",
    icon: Code,
    title: "Desarrollo",
    duration: "Semanas 3-4",
    description: "Construimos, conectamos y configuramos las automatizaciones en tu stack tecnológico actual",
    deliverables: ["Workflows configurados", "Agentes entrenados", "Integraciones activas"]
  },
  {
    number: "04",
    icon: Rocket,
    title: "Lanzamiento",
    duration: "Semana 5",
    description: "Activamos en producción con tu equipo, capacitamos y monitoreamos que todo funcione correctamente",
    deliverables: ["Go-live supervisado", "Capacitación equipo", "Documentación"]
  },
  {
    number: "05",
    icon: RefreshCw,
    title: "Optimización",
    duration: "Continuo",
    description: "Monitoreamos métricas, ajustamos reglas y expandimos capacidades según los resultados",
    deliverables: ["Reportes mensuales", "Ajustes de reglas", "Nuevas automatizaciones"]
  }
]

export function AIWorkflowsProcess() {
  return (
    <section id="proceso" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Proceso
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            DE MANUAL A AUTOMÁTICO{" "}
            <span className="text-gradient-mdk">EN 5 SEMANAS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Implementación ágil con resultados visibles desde el primer mes
          </p>
        </div>

        <div className="relative">
          {/* Timeline line - desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary" />
          
          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Timeline dot */}
                <div className="hidden lg:flex absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-background border-2 border-primary items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                
                <div className="bg-card border border-border rounded-xl p-6 h-full lg:mt-8">
                  {/* Number and duration */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold text-gradient-mdk">{step.number}</span>
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                      {step.duration}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <step.icon className="h-5 w-5 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{step.description}</p>

                  {/* Deliverables */}
                  <div className="space-y-1">
                    {step.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="w-1 h-1 rounded-full bg-primary" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Proyectos complejos pueden requerir más tiempo. Definimos el alcance en el diagnóstico inicial.
          </p>
        </div>
      </div>
    </section>
  )
}
