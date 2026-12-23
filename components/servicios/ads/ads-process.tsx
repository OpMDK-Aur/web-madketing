import { ClipboardList, Layers, Rocket, BarChart3, RefreshCw } from "lucide-react"

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Auditoría y Estrategia",
    description: "Analizamos tus campañas actuales, competencia, y definimos ICP, mensajes clave y mix de canales óptimo.",
    details: ["Auditoría de cuenta", "Análisis competitivo", "Definición de ICP", "Estrategia de canales"]
  },
  {
    icon: Layers,
    number: "02",
    title: "Setup y Creativos",
    description: "Configuramos tracking avanzado, creamos creativos de alto impacto y estructuramos las campañas.",
    details: ["Pixel y conversiones", "Creativos y copys", "Estructura de campañas", "Landing pages"]
  },
  {
    icon: Rocket,
    number: "03",
    title: "Lanzamiento",
    description: "Activamos las campañas con presupuesto controlado, testeando audiencias y mensajes.",
    details: ["A/B testing", "Bid strategy", "Audience testing", "Budget pacing"]
  },
  {
    icon: BarChart3,
    number: "04",
    title: "Optimización Continua",
    description: "Monitoreamos diariamente, optimizamos por performance y escalamos lo que funciona.",
    details: ["Daily monitoring", "Bid adjustments", "Creative refresh", "Audience refinement"]
  },
  {
    icon: RefreshCw,
    number: "05",
    title: "Reporting y Escala",
    description: "Reportes conectados a tu CRM para ver el impacto real en ventas. Escalamos ganadores.",
    details: ["CRM integration", "Revenue attribution", "Scale winners", "Monthly reviews"]
  }
]

export function AdsProcess() {
  return (
    <section id="proceso" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Proceso
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            CÓMO TRABAJAMOS{" "}
            <span className="text-gradient-mdk">TUS CAMPAÑAS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un proceso probado que conecta cada peso invertido con resultados comerciales medibles
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div 
                  key={index}
                  className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
                >
                  {/* Step number */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="relative z-10 p-3 rounded-xl bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-3xl font-display text-muted-foreground/30">{step.number}</span>
                  </div>
                  
                  <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                  
                  <ul className="space-y-1">
                    {step.details.map((detail, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
