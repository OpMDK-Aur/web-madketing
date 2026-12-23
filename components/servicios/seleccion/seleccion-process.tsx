import { FileSearch, Users, UserCheck, Handshake } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: FileSearch,
    title: "Relevamiento",
    description: "Entendemos el rol, la cultura de tu empresa, el perfil ideal y las expectativas salariales. Definimos criterios de éxito.",
    duration: "Día 1-2",
  },
  {
    number: "02",
    icon: Users,
    title: "Búsqueda & Screening",
    description: "Activamos nuestra base de talento y canales de reclutamiento. Hacemos screening inicial y validamos experiencia.",
    duration: "Día 3-10",
  },
  {
    number: "03",
    icon: UserCheck,
    title: "Entrevistas & Evaluación",
    description: "Presentamos shortlist de candidatos pre-evaluados. Coordinamos entrevistas y aplicamos assessments si es necesario.",
    duration: "Día 11-18",
  },
  {
    number: "04",
    icon: Handshake,
    title: "Selección & Onboarding",
    description: "Acompañamos la negociación y el cierre. Hacemos seguimiento durante los primeros 90 días para asegurar el fit.",
    duration: "Día 19-21",
  },
]

export function SeleccionProcess() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Proceso
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 uppercase">
            CÓMO{" "}
            <span className="text-gradient-mdk">TRABAJAMOS</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Un proceso ágil y transparente. En promedio colocamos perfiles en 21 días.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div 
                key={index}
                className="relative bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors"
              >
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                )}
                
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-display text-2xl text-primary">{step.number}</span>
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {step.description}
                </p>
                <div className="text-xs text-primary font-medium uppercase tracking-wider">
                  {step.duration}
                </div>
              </div>
            )
          })}
        </div>

        {/* Guarantee */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 rounded-2xl p-8 text-center">
          <h3 className="font-display text-2xl text-foreground uppercase mb-2">
            GARANTÍA DE 90 DÍAS
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Si el candidato no funciona en los primeros 90 días, buscamos un reemplazo sin costo adicional. Nuestro compromiso es que el perfil genere resultados, no solo cubrir la vacante.
          </p>
        </div>
      </div>
    </section>
  )
}
