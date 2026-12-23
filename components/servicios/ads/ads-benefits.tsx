import { CheckCircle, XCircle, Award, TrendingUp, Users, Zap, BarChart3, Shield } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Optimización por revenue, no por leads",
    description: "Conectamos con tu CRM para optimizar por valor de venta, no por cantidad de formularios."
  },
  {
    icon: Users,
    title: "Equipo senior dedicado",
    description: "Account manager + media buyer + creativo. Sin juniors aprendiendo con tu presupuesto."
  },
  {
    icon: Zap,
    title: "Respuesta en 24hs",
    description: "Cambios urgentes, nuevas campañas, ajustes de presupuesto. Sin esperar semanas."
  },
  {
    icon: BarChart3,
    title: "Reporting transparente",
    description: "Dashboard en tiempo real con métricas que importan: CPL, CAC, ROAS, pipeline generado."
  },
  {
    icon: Award,
    title: "Google Premier Partner",
    description: "Top 3% de agencias en Argentina. Acceso a betas, soporte directo de Google y mejores prácticas."
  },
  {
    icon: Shield,
    title: "Sin contratos de permanencia",
    description: "Trabajamos mes a mes. Si no te damos resultados, te vas. Así de simple."
  }
]

const comparison = {
  traditional: {
    title: "Agencia tradicional",
    items: [
      "Reportes de vanidad (impresiones, clics)",
      "Sin conexión con tu CRM",
      "Ejecutivos junior rotando",
      "Contratos de 6-12 meses",
      "Creativos genéricos",
      "Reuniones mensuales"
    ]
  },
  mdk: {
    title: "MDK Ads",
    items: [
      "Métricas conectadas a ventas reales",
      "Integración completa con tu CRM",
      "Equipo senior dedicado",
      "Sin permanencia, mes a mes",
      "Creativos custom por industria",
      "Comunicación diaria + weekly"
    ]
  }
}

export function AdsBenefits() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Por qué elegirnos
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            NO SOMOS UNA AGENCIA{" "}
            <span className="text-gradient-mdk">TRADICIONAL</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Somos partners de crecimiento que entienden que el éxito se mide en pesos facturados, no en likes
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            )
          })}
        </div>

        {/* Comparison table */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Traditional agency */}
          <div className="p-6 rounded-2xl bg-muted/50 border border-border">
            <h3 className="font-display text-lg text-muted-foreground mb-6 uppercase">{comparison.traditional.title}</h3>
            <ul className="space-y-4">
              {comparison.traditional.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* MDK */}
          <div className="p-6 rounded-2xl bg-card border-2 border-primary/50">
            <h3 className="font-display text-lg text-primary mb-6 uppercase">{comparison.mdk.title}</h3>
            <ul className="space-y-4">
              {comparison.mdk.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
