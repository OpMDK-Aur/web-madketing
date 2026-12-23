import { TrendingUp, DollarSign, Clock, BarChart3, Users, Zap } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Pipeline predecible",
    description: "Flujo constante de reuniones cada mes. Sin picos ni valles, solo crecimiento sostenido."
  },
  {
    icon: DollarSign,
    title: "Menor costo por reunión",
    description: "Más económico que contratar SDRs internos cuando sumas salario, capacitación y rotación."
  },
  {
    icon: Clock,
    title: "Vendedores vendiendo",
    description: "Tu equipo comercial dedica 100% de su tiempo a cerrar, no a prospectar."
  },
  {
    icon: BarChart3,
    title: "Métricas transparentes",
    description: "Dashboard en tiempo real con contactos, respuestas, reuniones y pipeline generado."
  },
  {
    icon: Users,
    title: "Equipo dedicado",
    description: "SDRs entrenados específicamente en tu industria, producto y propuesta de valor."
  },
  {
    icon: Zap,
    title: "Arranque rápido",
    description: "En 2 semanas estamos operativos. Sin meses de reclutamiento ni onboarding."
  }
]

export function SDRBenefits() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Por qué elegirnos
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6 text-balance">
              SDRs externos que funcionan como{" "}
              <span className="text-primary">tu equipo interno</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              No somos una agencia de leads. Somos una extensión de tu equipo comercial, con la misma dedicación pero sin la carga operativa de gestionar un equipo interno.
            </p>
            
            {/* Comparison */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border">
                <div className="p-2 rounded bg-destructive/10">
                  <span className="text-destructive font-bold text-sm">VS</span>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">SDR interno</h4>
                  <p className="text-sm text-muted-foreground">
                    $2.500-4.000/mes + 3-6 meses de ramp-up + riesgo de rotación + management
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="p-2 rounded bg-primary/10">
                  <span className="text-primary font-bold text-sm">MDK</span>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">SDR as a Service</h4>
                  <p className="text-sm text-muted-foreground">
                    Fee fijo mensual + operativo en 2 semanas + sin rotación + reporting incluido
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Benefits grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="group p-5 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300"
              >
                <div className="p-2 rounded-lg bg-primary/10 w-fit mb-3 group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
