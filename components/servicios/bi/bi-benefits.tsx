import { Clock, Target, Users, TrendingUp, Eye, Zap, CheckCircle2, X } from "lucide-react"

const benefits = [
  {
    icon: Clock,
    title: "Ahorrá 10+ horas/semana",
    description: "Sin reportes manuales ni consolidación de Excel"
  },
  {
    icon: Target,
    title: "Forecast confiable",
    description: "Proyecciones basadas en datos históricos y probabilidades reales"
  },
  {
    icon: Users,
    title: "Equipo alineado",
    description: "Todos ven los mismos números y métricas"
  },
  {
    icon: TrendingUp,
    title: "Decisiones más rápidas",
    description: "Identificá problemas y oportunidades en tiempo real"
  },
  {
    icon: Eye,
    title: "Visibilidad total",
    description: "Desde el lead hasta el cierre, todo medido"
  },
  {
    icon: Zap,
    title: "Siempre actualizado",
    description: "Datos sincronizados automáticamente 24/7"
  }
]

const comparison = [
  { aspect: "Tiempo de reporte", without: "4-6 horas/semana", with: "0 - Automático" },
  { aspect: "Actualización de datos", without: "Manual, cuando alguien lo hace", with: "Real-time, automático" },
  { aspect: "Confianza en números", without: "Baja - múltiples versiones", with: "Alta - única fuente de verdad" },
  { aspect: "Visibilidad del pipeline", without: "Parcial, desactualizada", with: "Total, en tiempo real" },
  { aspect: "Forecast accuracy", without: "60-70%", with: "85-95%" },
  { aspect: "Identificar problemas", without: "Semanas después", with: "Al momento" }
]

export function BiBenefits() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Beneficios
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            POR QUÉ INVERTIR EN{" "}
            <span className="text-gradient-mdk">BUSINESS INTELLIGENCE</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            El ROI de tener datos claros es inmediato: mejores decisiones, menos tiempo perdido, más revenue
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="font-display text-2xl text-foreground uppercase">
              ANTES VS DESPUÉS DE BI
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-muted-foreground font-medium">Aspecto</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">
                    <div className="flex items-center gap-2">
                      <X className="h-4 w-4 text-accent" />
                      Sin BI
                    </div>
                  </th>
                  <th className="text-left p-4 text-muted-foreground font-medium">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      Con MDK BI
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={index} className="border-b border-border last:border-0">
                    <td className="p-4 font-medium text-foreground">{row.aspect}</td>
                    <td className="p-4 text-muted-foreground">{row.without}</td>
                    <td className="p-4 text-primary font-medium">{row.with}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tools integration */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground uppercase tracking-widest mb-6">
            Integramos con las herramientas que ya usás
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {["HubSpot", "Salesforce", "Pipedrive", "Google Ads", "Meta Ads", "Google Sheets", "Looker Studio", "Power BI"].map((tool) => (
              <div 
                key={tool}
                className="px-6 py-3 bg-secondary rounded-lg text-foreground font-medium"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
