import { TrendingUp, Target, Users, Clock, Award, RefreshCw, CheckCircle2, X } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Resultados medibles",
    description: "Definimos KPIs antes de empezar y los medimos durante todo el programa"
  },
  {
    icon: Target,
    title: "100% personalizado",
    description: "Casos, ejemplos y roleplay basados en tu producto y tus clientes reales"
  },
  {
    icon: Users,
    title: "Trainers con experiencia",
    description: "Formadores que vendieron en B2B, no académicos que solo enseñan teoría"
  },
  {
    icon: Clock,
    title: "Formato flexible",
    description: "Presencial, virtual o híbrido. Adaptamos el formato a tu equipo"
  },
  {
    icon: Award,
    title: "Certificación",
    description: "Los participantes reciben certificación al completar el programa"
  },
  {
    icon: RefreshCw,
    title: "Soporte continuo",
    description: "30 días de acompañamiento post-programa para resolver dudas"
  }
]

const comparison = [
  {
    aspect: "Contenido",
    traditional: "Genérico, igual para todos",
    mdk: "Personalizado a tu empresa"
  },
  {
    aspect: "Formato",
    traditional: "80% teoría, 20% práctica",
    mdk: "70% práctica, 20% feedback, 10% teoría"
  },
  {
    aspect: "Casos",
    traditional: "Ejemplos de otras industrias",
    mdk: "Tu producto, tu mercado, tus clientes"
  },
  {
    aspect: "Duración del impacto",
    traditional: "2-3 semanas de motivación",
    mdk: "Cambio de comportamiento sostenido"
  },
  {
    aspect: "Seguimiento",
    traditional: "Ninguno",
    mdk: "30 días de coaching post-programa"
  },
  {
    aspect: "Medición",
    traditional: "Encuesta de satisfacción",
    mdk: "KPIs de ventas antes y después"
  }
]

export function CapacitacionBenefits() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Ventajas
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            POR QUÉ NUESTRA{" "}
            <span className="text-gradient-mdk">CAPACITACIÓN FUNCIONA</span>
          </h2>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="font-display text-xl text-foreground uppercase">
              CAPACITACIÓN TRADICIONAL VS MDK
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-muted-foreground font-medium">Aspecto</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Capacitación Tradicional</th>
                  <th className="text-left p-4 text-primary font-medium">MDK Training</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={index} className="border-b border-border last:border-0">
                    <td className="p-4 font-medium text-foreground">{row.aspect}</td>
                    <td className="p-4 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <X className="h-4 w-4 text-accent flex-shrink-0" />
                        {row.traditional}
                      </div>
                    </td>
                    <td className="p-4 text-foreground">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                        {row.mdk}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Testimonial/Social proof */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-center">
          <div className="text-4xl font-bold text-gradient-mdk mb-2">+500</div>
          <div className="text-lg text-foreground font-medium mb-1">vendedores capacitados</div>
          <div className="text-muted-foreground">en empresas de Argentina, México y España</div>
        </div>
      </div>
    </section>
  )
}
