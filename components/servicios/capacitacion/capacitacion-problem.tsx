import { AlertTriangle, Users, TrendingDown, Clock } from "lucide-react"

const problems = [
  {
    icon: Users,
    title: "Vendedores que no evolucionan",
    description: "Tu equipo hace lo mismo hace años, sin incorporar nuevas técnicas ni adaptarse al comprador actual"
  },
  {
    icon: TrendingDown,
    title: "Resultados inconsistentes",
    description: "Algunos venden mucho, otros poco. No hay un método replicable que garantice resultados parejos"
  },
  {
    icon: AlertTriangle,
    title: "Capacitaciones que no funcionan",
    description: "Ya probaste cursos genéricos que motivan 2 días y después todo vuelve a la normalidad"
  },
  {
    icon: Clock,
    title: "Onboarding lento",
    description: "Los nuevos vendedores tardan meses en ser productivos porque no hay un proceso de entrenamiento claro"
  }
]

export function CapacitacionProblem() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            LA CAPACITACIÓN TRADICIONAL{" "}
            <span className="text-muted-foreground">NO CAMBIA COMPORTAMIENTOS.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Charlas motivacionales y teoría genérica no generan resultados sostenibles
          </p>
        </div>

        {/* Problems grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <problem.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
