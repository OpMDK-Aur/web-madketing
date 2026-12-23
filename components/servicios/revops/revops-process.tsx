import { Search, Map, Wrench, Rocket, RefreshCw } from "lucide-react"

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Diagnóstico",
    duration: "Semana 1-2",
    description: "Auditamos tu operación actual: procesos, tecnología, datos y métricas. Identificamos quick wins y brechas críticas.",
    outputs: ["Mapa del estado actual", "Gap analysis", "Roadmap priorizado"]
  },
  {
    icon: Map,
    number: "02",
    title: "Diseño",
    duration: "Semana 3-4",
    description: "Diseñamos el estado futuro: procesos optimizados, stack tecnológico ideal y modelo de datos unificado.",
    outputs: ["Flujos rediseñados", "Arquitectura de datos", "Plan de implementación"]
  },
  {
    icon: Wrench,
    number: "03",
    title: "Implementación",
    duration: "Semana 5-10",
    description: "Ejecutamos el plan en sprints. Configuramos herramientas, migramos datos y automatizamos procesos críticos.",
    outputs: ["Stack configurado", "Integraciones activas", "Automatizaciones live"]
  },
  {
    icon: Rocket,
    number: "04",
    title: "Activación",
    duration: "Semana 11-12",
    description: "Capacitamos a los equipos, lanzamos dashboards y establecemos cadencias de revisión y mejora.",
    outputs: ["Equipos capacitados", "Dashboards operativos", "Playbooks documentados"]
  },
  {
    icon: RefreshCw,
    number: "05",
    title: "Optimización",
    duration: "Ongoing",
    description: "Acompañamiento continuo para iterar sobre los procesos, resolver fricciones y escalar lo que funciona.",
    outputs: ["Reviews mensuales", "Mejora continua", "Soporte dedicado"]
  }
]

export function RevOpsProcess() {
  return (
    <section id="proceso" className="py-20 bg-card/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Proceso
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            DE CAOS A SISTEMA{" "}
            <span className="text-gradient-mdk">EN 12 SEMANAS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un proceso estructurado para transformar tu operación sin frenar el negocio
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-[#FFBC80]" />

          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step card */}
                <div className="bg-background border border-border rounded-xl p-6 hover:border-primary/50 transition-colors h-full">
                  {/* Number badge */}
                  <div className="lg:absolute lg:-top-4 lg:left-1/2 lg:-translate-x-1/2 mb-4 lg:mb-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-mdk flex items-center justify-center shadow-lg shadow-primary/20">
                      <span className="text-white font-bold text-sm">{step.number}</span>
                    </div>
                  </div>

                  <div className="lg:pt-8">
                    {/* Icon and duration */}
                    <div className="flex items-center justify-between mb-4">
                      <step.icon className="h-5 w-5 text-primary" />
                      <span className="text-xs text-muted-foreground">{step.duration}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Outputs */}
                    <div className="space-y-1">
                      {step.outputs.map((output, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <div className="w-1 h-1 rounded-full bg-primary" />
                          {output}
                        </div>
                      ))}
                    </div>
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
