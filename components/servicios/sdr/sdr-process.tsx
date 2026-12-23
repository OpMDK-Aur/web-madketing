import { Search, FileText, MessageSquare, Calendar, CheckCircle } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Definición de ICP",
    description: "Analizamos tu cliente ideal: industria, tamaño, cargo, señales de compra y criterios de calificación.",
    details: ["Perfil demográfico", "Triggers de compra", "Criterios BANT"]
  },
  {
    number: "02",
    icon: FileText,
    title: "Construcción de listas",
    description: "Creamos bases de datos verificadas con prospectos que cumplen tu ICP usando múltiples fuentes.",
    details: ["LinkedIn Sales Navigator", "Bases de datos B2B", "Enriquecimiento de datos"]
  },
  {
    number: "03",
    icon: MessageSquare,
    title: "Secuencias multicanal",
    description: "Diseñamos cadencias de contacto por email, LinkedIn y teléfono optimizadas para tu industria.",
    details: ["Emails personalizados", "Mensajes de LinkedIn", "Llamadas en frío"]
  },
  {
    number: "04",
    icon: Calendar,
    title: "Calificación y agenda",
    description: "Cada prospecto interesado pasa por un proceso de calificación antes de agendar en tu calendario.",
    details: ["Preguntas de calificación", "Validación de fit", "Agendamiento directo"]
  },
  {
    number: "05",
    icon: CheckCircle,
    title: "Handoff a ventas",
    description: "Tu equipo recibe prospectos calificados con contexto completo, listos para la reunión de ventas.",
    details: ["Brief del prospecto", "Historial de interacción", "Notas relevantes"]
  }
]

export function SDRProcess() {
  return (
    <section id="proceso" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">
            Metodología
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-4 text-balance">
            Cómo generamos reuniones{" "}
            <span className="text-primary">calificadas</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un proceso estructurado que convierte prospectos fríos en reuniones con decisores
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent" />
          
          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step card */}
                <div className="group p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 h-full">
                  {/* Number badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl font-bold text-muted-foreground/30 group-hover:text-primary/30 transition-colors">
                      {step.number}
                    </span>
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <step.icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {step.description}
                  </p>
                  
                  {/* Details */}
                  <ul className="space-y-1">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="w-1 h-1 rounded-full bg-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
