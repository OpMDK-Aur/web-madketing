import { AlertTriangle, TrendingDown, Eye, Users } from "lucide-react"

const problems = [
  {
    icon: TrendingDown,
    title: "Baja generación de oportunidades",
    description: "Pipeline vacío o con leads de baja calidad que nunca convierten"
  },
  {
    icon: AlertTriangle,
    title: "Procesos comerciales ineficientes",
    description: "Vendedores perdiendo tiempo en tareas que no generan ingresos"
  },
  {
    icon: Eye,
    title: "Poca visibilidad del pipeline",
    description: "Sin datos confiables para proyectar resultados o tomar decisiones"
  },
  {
    icon: Users,
    title: "Equipos poco escalables",
    description: "El crecimiento depende de contratar más vendedores"
  }
]

export function MarketShiftSection() {
  return (
    <section className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 text-balance uppercase">
            LAS VENTAS{" "}
            <span className="text-gradient-mdk">CAMBIARON</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            La mayoría de las empresas todavía vende con procesos poco estructurados, baja automatización y sin aprovechar el potencial de la tecnología y los datos.
          </p>
        </div>

        {/* Problem statement */}
        <div className="bg-card/50 border border-border rounded-2xl p-8 mb-12">
          <p className="text-center text-lg text-muted-foreground mb-8">
            Esto genera:
          </p>
          
          {/* Problems grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {problems.map((problem, index) => (
              <div 
                key={index}
                className="group p-6 bg-background border border-border rounded-xl hover:border-accent/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <problem.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-foreground font-semibold mb-2">{problem.title}</h3>
                <p className="text-sm text-muted-foreground">{problem.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Solution teaser */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/30 bg-primary/10">
            <span className="text-primary font-medium">
              Las empresas que lideran hoy utilizan sistemas de ventas digitales impulsados por tecnología e inteligencia artificial.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
