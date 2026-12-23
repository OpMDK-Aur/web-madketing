import { Zap, TrendingUp, DollarSign, Clock, Users, BarChart3, CheckCircle2, X, Bot, Cpu } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Escala instantánea",
    description: "Pasá de 10 a 1000 conversaciones diarias sin reclutar ni capacitar."
  },
  {
    icon: Clock,
    title: "Operación 24/7/365",
    description: "Tus agentes AI no duermen, no se enferman, no renuncian. Siempre disponibles."
  },
  {
    icon: DollarSign,
    title: "-80% costo operativo",
    description: "Reducí drásticamente el costo por interacción y por reunión agendada."
  },
  {
    icon: TrendingUp,
    title: "Consistencia perfecta",
    description: "Cada conversación sigue el script óptimo. Sin días malos ni variabilidad."
  },
  {
    icon: Users,
    title: "Humanos en lo importante",
    description: "Tu equipo se enfoca en cerrar deals y mejorar el sistema, no en tareas repetitivas."
  },
  {
    icon: BarChart3,
    title: "Data de todo",
    description: "Cada interacción genera insights. Optimizá con datos, no con suposiciones."
  }
]

const comparison = [
  { aspect: "Capacidad diaria", traditional: "50-100 llamadas/agente", aiCenter: "500+ llamadas/agente AI" },
  { aspect: "Tiempo de respuesta", traditional: "Minutos u horas", aiCenter: "Instantáneo" },
  { aspect: "Disponibilidad", traditional: "8-10 horas, L-V", aiCenter: "24/7/365" },
  { aspect: "Costo por interacción", traditional: "$5-15 USD", aiCenter: "$0.50-2 USD" },
  { aspect: "Escalabilidad", traditional: "Semanas/meses", aiCenter: "Minutos" },
  { aspect: "Consistencia", traditional: "Variable por agente", aiCenter: "100% consistente" },
  { aspect: "Rotación de personal", traditional: "30-45% anual", aiCenter: "0%" },
  { aspect: "Capacitación", traditional: "Semanas por agente", aiCenter: "Actualización instantánea" }
]

export function AISalesBenefits() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Beneficios
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            POR QUÉ EL FUTURO ES{" "}
            <span className="text-gradient-mdk">AI + HUMANOS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No se trata de reemplazar personas, sino de potenciarlas con tecnología que multiplica su impacto
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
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
              <p className="text-sm text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="font-display text-2xl text-foreground uppercase">
              CALL CENTER TRADICIONAL VS CALL CENTER 2050
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Aspecto</th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <X className="h-4 w-4 text-accent" />
                      Call Center Tradicional
                    </div>
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      Call Center 2050 (AI + Humanos)
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={index} className="border-b border-border last:border-0">
                    <td className="p-4 text-sm text-foreground font-medium">{row.aspect}</td>
                    <td className="p-4 text-sm text-muted-foreground">{row.traditional}</td>
                    <td className="p-4 text-sm text-primary font-medium">{row.aiCenter}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ROI callout */}
        <div className="mt-8 bg-gradient-mdk rounded-2xl p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-white/80 text-sm uppercase tracking-wider mb-2">ROI Típico</p>
              <p className="text-white text-4xl font-bold mb-1">5-10x</p>
              <p className="text-white/70 text-sm">en los primeros 12 meses</p>
            </div>
            <div>
              <p className="text-white/80 text-sm uppercase tracking-wider mb-2">Tiempo de implementación</p>
              <p className="text-white text-4xl font-bold mb-1">2-4</p>
              <p className="text-white/70 text-sm">semanas hasta operativo</p>
            </div>
            <div>
              <p className="text-white/80 text-sm uppercase tracking-wider mb-2">Empresas transformadas</p>
              <p className="text-white text-4xl font-bold mb-1">50+</p>
              <p className="text-white/70 text-sm">ya operan con AI Sales Pods</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
