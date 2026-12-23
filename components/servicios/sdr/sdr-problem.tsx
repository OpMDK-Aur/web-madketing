import { Clock, UserX, TrendingDown, AlertCircle } from "lucide-react"

const problems = [
  {
    icon: Clock,
    title: "Vendedores haciendo prospección",
    description: "Tu equipo senior pierde horas en llamadas frías en lugar de cerrar deals"
  },
  {
    icon: UserX,
    title: "Pipeline vacío o impredecible",
    description: "Algunos meses hay reuniones, otros meses no. Sin consistencia ni previsibilidad"
  },
  {
    icon: TrendingDown,
    title: "Costo de oportunidad alto",
    description: "Cada hora que un closer dedica a prospectar es una hora que no está vendiendo"
  },
  {
    icon: AlertCircle,
    title: "Difícil escalar el equipo",
    description: "Contratar, entrenar y retener SDRs internos es caro y lleva meses"
  }
]

export function SDRProblem() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Tu equipo comercial no debería{" "}
            <span className="text-muted-foreground">prospectar</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            La prospección outbound requiere especialización, consistencia y volumen. Sin un equipo dedicado, estos problemas son inevitables:
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="group p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300"
            >
              <div className="p-3 rounded-lg bg-destructive/10 w-fit mb-4 group-hover:bg-destructive/20 transition-colors">
                <problem.icon className="h-6 w-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
