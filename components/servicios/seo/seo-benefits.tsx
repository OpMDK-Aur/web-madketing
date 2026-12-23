import { TrendingUp, Zap, Eye, Users, PieChart, Clock } from "lucide-react"

export function SEOBenefits() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Tráfico Orgánico Estable",
      description: "A diferencia de Ads, no depende de presupuesto. Crece mes a mes"
    },
    {
      icon: Eye,
      title: "Máxima Intención de Compra",
      description: "Usuarios que activamente te buscan en Google están listos para comprar"
    },
    {
      icon: Users,
      title: "Costo Operativo Bajo",
      description: "Después de 6 meses, el costo por cliente es -80% vs Ads"
    },
    {
      icon: Zap,
      title: "Autoridad en tu Industria",
      description: "Posicionarte en top 3 Google te convierte en referente de tu sector"
    },
    {
      icon: PieChart,
      title: "Data de Inteligencia",
      description: "Keywords, comportamiento de clientes, qué mensajes convierten"
    },
    {
      icon: Clock,
      title: "Visibilidad 24/7",
      description: "Tu sitio vende mientras dormís. Generador de leads pasivo"
    }
  ]

  const comparison = [
    {
      aspect: "Costo por Lead",
      ads: "$120-200",
      seo: "$15-40"
    },
    {
      aspect: "Consistencia",
      ads: "Mes a mes",
      seo: "Crece con el tiempo"
    },
    {
      aspect: "Dependencia",
      ads: "De presupuesto",
      seo: "De estrategia"
    },
    {
      aspect: "ROI Acumulado",
      ads: "-100% sin presupuesto",
      seo: "Activo permanente"
    }
  ]

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            VENTAJAS DE TRABAJAR CON NOSOTROS
          </h2>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="p-6 rounded-xl border border-border bg-card/50 hover:border-primary/50 transition-all group"
              >
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors w-fit mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            )
          })}
        </div>

        {/* Comparison Table */}
        <div className="mt-16">
          <h3 className="font-display text-2xl text-foreground mb-8 text-center uppercase">SEO vs. Ads</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Aspecto</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Ads Tradicionales</th>
                  <th className="px-4 py-3 text-left font-semibold text-primary">SEO MDK</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={index} className="border-b border-border hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground">{row.aspect}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.ads}</td>
                    <td className="px-4 py-3 text-primary font-medium">{row.seo}</td>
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
