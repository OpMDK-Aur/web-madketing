import { Users, Phone, Target, TrendingUp, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const perfiles = [
  {
    title: "SDR (Sales Development Rep)",
    description: "Especialistas en prospección outbound y calificación de leads. Dominan herramientas de outreach y tienen experiencia en cold calling B2B.",
    skills: ["Prospección", "Cold calling", "LinkedIn Sales", "CRM"],
  },
  {
    title: "Account Executive",
    description: "Vendedores consultivos con experiencia en ciclos de venta complejos. Capaces de manejar negociaciones de alto valor y cerrar deals.",
    skills: ["Venta consultiva", "Negociación", "Demos", "Closing"],
  },
  {
    title: "Key Account Manager",
    description: "Gestores de cuentas clave con foco en retención, upselling y expansión. Construyen relaciones de largo plazo con clientes estratégicos.",
    skills: ["Account management", "Upselling", "Customer success", "Renovaciones"],
  },
  {
    title: "Sales Manager",
    description: "Líderes comerciales con experiencia gestionando equipos de venta. Definen procesos, métricas y estrategias de crecimiento.",
    skills: ["Liderazgo", "Coaching", "Forecasting", "RevOps"],
  },
]

export function SeleccionVendedores() {
  return (
    <section id="vendedores" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-mdk flex items-center justify-center">
                <Users className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                Perfiles Comerciales
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase">
              VENDEDORES
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl">
              Reclutamos vendedores B2B con experiencia comprobada en tu industria. Desde SDRs hasta Sales Managers, encontramos el perfil exacto que necesitás.
            </p>
          </div>
          <Button 
            className="bg-gradient-mdk text-white hover:opacity-90 rounded-full font-medium uppercase tracking-wide shrink-0"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              Buscar vendedores
            </a>
          </Button>
        </div>

        {/* Perfiles Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {perfiles.map((perfil, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors group"
            >
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {perfil.title}
              </h3>
              <p className="text-muted-foreground mb-4">
                {perfil.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {perfil.skills.map((skill, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Benefits */}
        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-foreground">Experiencia validada</div>
              <div className="text-sm text-muted-foreground">Verificamos track record y referencias</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-foreground">Fit cultural</div>
              <div className="text-sm text-muted-foreground">Evaluamos soft skills y valores</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-foreground">Garantía 90 días</div>
              <div className="text-sm text-muted-foreground">Reemplazo sin costo si no funciona</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
