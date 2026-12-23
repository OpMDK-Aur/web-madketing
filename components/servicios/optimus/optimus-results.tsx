import { TrendingUp, PiggyBank, Heart, Users, ArrowRight } from "lucide-react"

const results = [
  {
    icon: TrendingUp,
    title: "Volumen de Facturación",
    description: "Crecimiento sostenible a través de facturación nueva y recurrente. Combina captación de clientes con estabilidad de ingresos.",
    metrics: ["Facturación nueva", "Facturación recurrente", "Mix de ingresos"]
  },
  {
    icon: PiggyBank,
    title: "Rentabilidad",
    description: "Gestión de rentabilidad por línea, cliente y segmento. Evita el crecimiento basado en ventas poco rentables.",
    metrics: ["Por producto", "Por cliente", "Por segmento"]
  },
  {
    icon: Heart,
    title: "Satisfacción del Cliente",
    description: "Clientes satisfechos que recompran, recomiendan y permanecen. Impacta directamente en la estabilidad del negocio.",
    metrics: ["Recompra", "Recomendación", "Retención"]
  },
  {
    icon: Users,
    title: "Satisfacción del Equipo",
    description: "Vendedores con objetivos claros, procesos definidos y herramientas adecuadas. Mayor motivación, menor rotación.",
    metrics: ["Claridad", "Herramientas", "Motivación"]
  },
]

export function OptimusResults() {
  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">El Resultado</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase mt-4 mb-6 text-balance">
            EFECTIVIDAD COMERCIAL{" "}
            <span className="text-gradient-mdk">MEDIBLE</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cuando las tres capas del modelo funcionan alineadas, el impacto aparece en cuatro resultados clave.
          </p>
        </div>

        {/* Results grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {results.map((result, index) => (
            <div 
              key={index}
              className="bg-background border border-border rounded-xl p-6 hover:border-primary/30 transition-colors group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <result.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{result.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{result.description}</p>
              <div className="flex flex-wrap gap-2">
                {result.metrics.map((metric, i) => (
                  <span key={i} className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-8">
            <h3 className="font-display text-xl uppercase text-foreground mb-4">En Síntesis</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              El modelo Optimus-SMI permite pasar de una gestión comercial basada en la intuición 
              a una gestión basada en un sistema explicable y previsible. En lugar de depender 
              del talento individual o de la presión del cierre de mes, el gerente comercial puede:
            </p>
            <ul className="space-y-3">
              {[
                "Entender por qué vende lo que vende",
                "Identificar dónde se pierden ventas",
                "Controlar las variables que explican los resultados",
                "Proyectar con mayor precisión los resultados futuros"
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-foreground">
                  <ArrowRight className="w-4 h-4 text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
