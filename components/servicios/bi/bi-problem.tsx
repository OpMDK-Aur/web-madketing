import { FileSpreadsheet, Clock, AlertTriangle, Eye } from "lucide-react"

const problems = [
  {
    icon: FileSpreadsheet,
    title: "Excel infinitos",
    description: "Múltiples archivos con datos desactualizados que nadie confía"
  },
  {
    icon: Clock,
    title: "Horas armando reportes",
    description: "Tu equipo pierde tiempo consolidando datos en lugar de vender"
  },
  {
    icon: AlertTriangle,
    title: "Forecast poco confiable",
    description: "Proyecciones basadas en sensaciones, no en datos reales"
  },
  {
    icon: Eye,
    title: "Sin visibilidad del pipeline",
    description: "No sabés qué deals van a cerrar ni cuándo hasta que es tarde"
  }
]

export function BiProblem() {
  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            SIN DATOS CLAROS,{" "}
            <span className="text-muted-foreground">GESTIONÁS A CIEGAS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estos problemas te suenan familiares si todavía dependés de reportes manuales
          </p>
        </div>

        {/* Problems grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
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
