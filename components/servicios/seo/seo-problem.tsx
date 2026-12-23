import { AlertTriangle, TrendingDown, Zap, Eye } from "lucide-react"

export function SEOProblem() {
  const problems = [
    {
      icon: TrendingDown,
      title: "Aparecer en la página 3 de Google",
      description: "Mientras tus competidores cierran deals desde la página 1"
    },
    {
      icon: Eye,
      title: "Clientes potenciales no te encuentran",
      description: "Pierden dinero en keywords equivocados sin estrategia clara"
    },
    {
      icon: AlertTriangle,
      title: "Sin visibilidad local / nacional",
      description: "No posicionás en tu zona cuando potenciales clientes buscan cerca"
    },
    {
      icon: Zap,
      title: "SEO sin conexión con ventas",
      description: "Tráfico que no convierte porque no está optimizado para tus buyer personas"
    }
  ]

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            EL PROBLEMA CON EL SEO TRADICIONAL
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            La mayoría de agencias optimizan para tráfico. Nosotros optimizamos para ventas.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <div
                key={index}
                className="p-6 rounded-xl border border-border bg-card/50 hover:border-primary/50 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{problem.title}</h3>
                    <p className="text-sm text-muted-foreground">{problem.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
