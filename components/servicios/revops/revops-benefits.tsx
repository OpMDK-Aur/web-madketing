import { TrendingUp, Clock, Eye, Users, Zap, Shield, Check, X } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Revenue predecible",
    description: "Forecast confiable basado en datos reales, no en intuición"
  },
  {
    icon: Clock,
    title: "Ciclos más cortos",
    description: "Menos fricción entre etapas = deals que avanzan más rápido"
  },
  {
    icon: Eye,
    title: "Visibilidad total",
    description: "Un dashboard que responde cualquier pregunta sobre tu funnel"
  },
  {
    icon: Users,
    title: "Equipos alineados",
    description: "Marketing, ventas y CS remando hacia el mismo objetivo"
  },
  {
    icon: Zap,
    title: "Operación escalable",
    description: "Procesos que funcionan con 10 vendedores o con 100"
  },
  {
    icon: Shield,
    title: "Datos confiables",
    description: "Decisiones basadas en una única fuente de verdad"
  }
]

const comparison = [
  {
    feature: "Definición de métricas",
    without: "Cada área usa su propia definición",
    with: "Métricas unificadas y documentadas"
  },
  {
    feature: "Handoff entre equipos",
    without: "Informal, depende de personas",
    with: "Automatizado con SLAs claros"
  },
  {
    feature: "Reporting",
    without: "Manual, inconsistente, reactivo",
    with: "Automatizado, confiable, proactivo"
  },
  {
    feature: "Tecnología",
    without: "Herramientas aisladas, datos duplicados",
    with: "Stack integrado, datos unificados"
  },
  {
    feature: "Forecasting",
    without: "Basado en intuición del gerente",
    with: "Basado en data histórica y pipeline real"
  }
]

export function RevOpsBenefits() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Beneficios
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            QUÉ CAMBIA CON{" "}
            <span className="text-gradient-mdk">REVOPS</span>
          </h2>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="font-display text-xl text-foreground uppercase">
              ANTES VS. DESPUÉS DE REVOPS
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Aspecto</th>
                  <th className="text-left p-4 text-sm font-medium text-accent">
                    <div className="flex items-center gap-2">
                      <X className="h-4 w-4" />
                      Sin RevOps
                    </div>
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-primary">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4" />
                      Con RevOps
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={index} className="border-b border-border last:border-0">
                    <td className="p-4 text-sm font-medium text-foreground">
                      {row.feature}
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {row.without}
                    </td>
                    <td className="p-4 text-sm text-foreground">
                      {row.with}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
