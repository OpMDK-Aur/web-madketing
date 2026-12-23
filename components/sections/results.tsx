import { Target, TrendingUp, Eye, Zap, BarChart3 } from "lucide-react"

const results = [
  {
    icon: Target,
    title: "Más oportunidades de negocio",
    stat: "+150%",
    statLabel: "pipeline generado"
  },
  {
    icon: TrendingUp,
    title: "Procesos más eficientes",
    stat: "+85%",
    statLabel: "productividad comercial"
  },
  {
    icon: Eye,
    title: "Mayor tasa de cierre",
    stat: "+45%",
    statLabel: "conversión promedio"
  },
  {
    icon: BarChart3,
    title: "Visibilidad total",
    stat: "100%",
    statLabel: "del pipeline en tiempo real"
  },
  {
    icon: Zap,
    title: "Mejor uso de datos",
    stat: "3x",
    statLabel: "decisiones basadas en data"
  }
]

export function ResultsSection() {
  return (
    <section id="resultados" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
            Resultados
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            RESULTADOS{" "}
            <span className="text-gradient-mdk">REALES</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Métricas promedio de nuestros clientes en los primeros 6 meses de implementación
          </p>
        </div>

        {/* Results grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {results.map((result, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 text-center"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <result.icon className="h-6 w-6 text-primary" />
              </div>

              {/* Stat */}
              <div className="mb-3">
                <span className="text-3xl font-bold text-gradient-mdk">
                  {result.stat}
                </span>
                <p className="text-xs text-muted-foreground mt-1">{result.statLabel}</p>
              </div>

              {/* Title */}
              <h3 className="text-sm font-medium text-foreground">
                {result.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
