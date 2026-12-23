import { Users, Clock, TrendingDown, DollarSign, AlertTriangle, PhoneOff } from "lucide-react"

const problems = [
  {
    icon: Users,
    title: "Alta rotación de agentes",
    description: "El turnover en call centers es del 30-45% anual. Cada salida implica reclutamiento, capacitación y curva de aprendizaje."
  },
  {
    icon: Clock,
    title: "Horarios limitados",
    description: "Tu operación se detiene a las 18hs. Los clientes en otras zonas horarias quedan sin atender."
  },
  {
    icon: PhoneOff,
    title: "Capacidad tope",
    description: "En picos de demanda perdés llamadas. En valles, pagás agentes sin trabajo."
  },
  {
    icon: TrendingDown,
    title: "Inconsistencia en calidad",
    description: "Cada agente tiene su estilo. El mensaje de marca y la calidad varían según quién atiende."
  },
  {
    icon: DollarSign,
    title: "Costos fijos elevados",
    description: "Salarios, infraestructura, supervisión, herramientas. El costo por interacción sigue subiendo."
  },
  {
    icon: AlertTriangle,
    title: "Escalar es lento",
    description: "Duplicar capacidad toma meses: reclutar, capacitar, equipar. El mercado no espera."
  }
]

export function AISalesProblem() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            EL CALL CENTER TRADICIONAL{" "}
            <span className="text-muted-foreground">TIENE FECHA DE VENCIMIENTO</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            El modelo de call center que conocemos fue diseñado para el siglo XX. Las empresas que sigan operando así perderán competitividad frente a quienes adopten el nuevo paradigma.
          </p>
        </div>

        {/* Problems grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <problem.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-12 text-center">
          <p className="text-xl text-foreground font-medium">
            La pregunta no es si los call centers van a cambiar.{" "}
            <span className="text-gradient-mdk">Es cuándo vas a cambiar el tuyo.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
