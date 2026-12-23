import { Clock, TrendingUp, Shield, Zap, Users, BarChart3, Check, X } from "lucide-react"

const benefits = [
  {
    icon: Clock,
    title: "Recuperás tiempo",
    description: "Tu equipo deja de hacer data entry y tareas repetitivas para enfocarse en actividades de alto valor"
  },
  {
    icon: Zap,
    title: "Velocidad de respuesta",
    description: "Los leads reciben respuesta en segundos, no en horas. Eso aumenta dramáticamente la conversión"
  },
  {
    icon: Shield,
    title: "Procesos a prueba de errores",
    description: "No más leads perdidos por olvidos o pasos saltados. La automatización no se equivoca"
  },
  {
    icon: TrendingUp,
    title: "Escalabilidad real",
    description: "Podés duplicar el volumen de leads sin duplicar el equipo. El sistema escala sin costo lineal"
  },
  {
    icon: Users,
    title: "Mejor experiencia del cliente",
    description: "Respuestas rápidas, seguimiento consistente y comunicación personalizada automática"
  },
  {
    icon: BarChart3,
    title: "Datos para decidir",
    description: "Cada interacción queda registrada. Tenés visibilidad total de qué funciona y qué no"
  }
]

const comparison = [
  {
    aspect: "Tiempo de respuesta",
    before: "Horas o días",
    after: "Segundos"
  },
  {
    aspect: "Data entry",
    before: "Manual por vendedor",
    after: "Automático"
  },
  {
    aspect: "Seguimientos",
    before: "Dependen de la memoria",
    after: "Automáticos y oportunos"
  },
  {
    aspect: "Calificación de leads",
    before: "Subjetiva y lenta",
    after: "Instantánea con scoring"
  },
  {
    aspect: "Horario de atención",
    before: "Horario comercial",
    after: "24/7"
  },
  {
    aspect: "Escalabilidad",
    before: "Contratar más gente",
    after: "Sin costo adicional"
  }
]

export function AIWorkflowsBenefits() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Beneficios
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            MÁS RESULTADOS{" "}
            <span className="text-gradient-mdk">CON MENOS ESFUERZO</span>
          </h2>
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
            <h3 className="font-display text-xl text-foreground uppercase text-center">
              ANTES VS. DESPUÉS DE AI WORKFLOWS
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
                      Sin automatización
                    </div>
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-primary">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4" />
                      Con MDK AI Workflows
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={index} className="border-b border-border last:border-0">
                    <td className="p-4 text-sm font-medium text-foreground">{row.aspect}</td>
                    <td className="p-4 text-sm text-muted-foreground">{row.before}</td>
                    <td className="p-4 text-sm text-primary font-medium">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ROI callout */}
        <div className="mt-12 bg-gradient-mdk rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-2">ROI típico: 3-6 meses</h3>
          <p className="text-white/80">
            La inversión en automatización se recupera rápidamente con el ahorro en tiempo y el aumento en conversión
          </p>
        </div>
      </div>
    </section>
  )
}
