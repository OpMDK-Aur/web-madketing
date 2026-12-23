import { Megaphone, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const perfiles = [
  {
    title: "Growth Marketing Manager",
    description: "Estrategas de crecimiento con visión full-funnel. Dominan paid media, SEO, contenido y analytics para generar demanda calificada.",
    skills: ["Paid Media", "SEO", "Analytics", "CRO"],
  },
  {
    title: "Performance Marketing Specialist",
    description: "Expertos en gestión de campañas de pago en Google, Meta, LinkedIn y TikTok. Optimizan ROAS y escalan inversión rentablemente.",
    skills: ["Google Ads", "Meta Ads", "LinkedIn Ads", "A/B Testing"],
  },
  {
    title: "Content Marketing Manager",
    description: "Creadores de contenido estratégico para B2B. Desarrollan narrativas que posicionan marca y generan leads a través de contenido de valor.",
    skills: ["Copywriting", "SEO Content", "Social Media", "Email Marketing"],
  },
  {
    title: "Marketing Operations",
    description: "Especialistas en automatización y tecnología de marketing. Implementan y optimizan stacks de herramientas para escalar operaciones.",
    skills: ["HubSpot", "Automation", "Integrations", "Reporting"],
  },
]

export function SeleccionMarketing() {
  return (
    <section id="marketing" className="py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                <Megaphone className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm font-medium text-accent uppercase tracking-widest">
                Perfiles de Marketing
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase">
              MARKETING
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl">
              Reclutamos especialistas en marketing digital con foco en generación de demanda B2B. Perfiles que entienden que el objetivo final es vender, no solo generar tráfico.
            </p>
          </div>
          <Button 
            className="bg-gradient-mdk text-white hover:opacity-90 rounded-full font-medium uppercase tracking-wide shrink-0"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              Buscar marketers
            </a>
          </Button>
        </div>

        {/* Perfiles Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {perfiles.map((perfil, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-2xl p-6 hover:border-accent/50 transition-colors group"
            >
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                {perfil.title}
              </h3>
              <p className="text-muted-foreground mb-4">
                {perfil.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {perfil.skills.map((skill, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full"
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
            <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-foreground">Certificaciones verificadas</div>
              <div className="text-sm text-muted-foreground">Google, Meta, HubSpot certified</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-foreground">Portfolio comprobable</div>
              <div className="text-sm text-muted-foreground">Casos y resultados documentados</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-foreground">Mentalidad de ventas</div>
              <div className="text-sm text-muted-foreground">Entienden métricas comerciales</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
