import { Search, FileText, Users, Target, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Diagnóstico",
    description: "Evaluamos el nivel actual de tu equipo, identificamos gaps y definimos objetivos medibles.",
    duration: "Semana 1"
  },
  {
    icon: FileText,
    title: "Diseño del programa",
    description: "Creamos contenido personalizado con casos de tu industria y situaciones reales de tu empresa.",
    duration: "Semana 2"
  },
  {
    icon: Users,
    title: "Formación intensiva",
    description: "Sesiones prácticas con teoría mínima, mucho roleplay y feedback inmediato.",
    duration: "Semanas 3-8"
  },
  {
    icon: Target,
    title: "Aplicación supervisada",
    description: "Los vendedores aplican lo aprendido con deals reales mientras reciben coaching.",
    duration: "Durante el programa"
  },
  {
    icon: TrendingUp,
    title: "Medición y refuerzo",
    description: "Tracking de métricas, identificación de mejoras y sesiones de refuerzo.",
    duration: "Post-programa"
  }
]

export function CapacitacionProcess() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Metodología
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            CÓMO TRABAJAMOS{" "}
            <span className="text-gradient-mdk">CON TU EQUIPO</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un proceso estructurado que garantiza cambio de comportamiento real, no solo conocimiento teórico
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
          
          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step card */}
                <div className="bg-card border border-border rounded-2xl p-6 h-full hover:border-primary/50 transition-colors">
                  {/* Icon with number */}
                  <div className="relative mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-mdk flex items-center justify-center mx-auto lg:mx-0">
                      <step.icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 lg:left-10 w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{index + 1}</span>
                    </div>
                  </div>

                  {/* Duration badge */}
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
                    {step.duration}
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Methodology highlight */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-gradient-mdk mb-2">70%</div>
              <div className="text-foreground font-medium">Práctica</div>
              <div className="text-sm text-muted-foreground">Roleplay, simulaciones y casos reales</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient-mdk mb-2">20%</div>
              <div className="text-foreground font-medium">Feedback</div>
              <div className="text-sm text-muted-foreground">Coaching individual y grupal</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient-mdk mb-2">10%</div>
              <div className="text-foreground font-medium">Teoría</div>
              <div className="text-sm text-muted-foreground">Conceptos esenciales, nada más</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
