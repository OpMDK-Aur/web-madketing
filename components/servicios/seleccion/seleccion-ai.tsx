import { Sparkles, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const perfiles = [
  {
    title: "AI Sales Specialist",
    description: "Expertos en aplicar inteligencia artificial al proceso de ventas. Configuran agentes, diseñan prompts y optimizan workflows de AI para equipos comerciales.",
    skills: ["Prompt Engineering", "AI Agents", "Sales Automation", "ChatGPT/Claude"],
  },
  {
    title: "Automation Engineer",
    description: "Especialistas en conectar sistemas y automatizar procesos comerciales. Dominan herramientas no-code y low-code para crear flujos eficientes.",
    skills: ["Make/Zapier", "API Integrations", "Workflows", "CRM Automation"],
  },
  {
    title: "AI Implementation Consultant",
    description: "Consultores que evalúan, diseñan e implementan soluciones de AI en empresas. Entienden tanto la tecnología como el negocio.",
    skills: ["AI Strategy", "Change Management", "Training", "ROI Analysis"],
  },
  {
    title: "Data & AI Analyst",
    description: "Analistas que combinan datos y AI para generar insights accionables. Construyen dashboards predictivos y modelos de scoring.",
    skills: ["Data Analysis", "Predictive Models", "BI Tools", "Python/SQL"],
  },
]

export function SeleccionAI() {
  return (
    <section id="ai-specialists" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                Perfiles de AI
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase">
              ESPECIALISTAS EN AI
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl">
              Reclutamos talento especializado en inteligencia artificial aplicada a ventas y marketing. Perfiles que saben usar AI como herramienta de productividad comercial.
            </p>
          </div>
          <Button 
            className="bg-gradient-mdk text-white hover:opacity-90 rounded-full font-medium uppercase tracking-wide shrink-0"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              Buscar especialistas AI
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
              <div className="font-medium text-foreground">Expertise validado</div>
              <div className="text-sm text-muted-foreground">Proyectos de AI implementados</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-foreground">Actualización constante</div>
              <div className="text-sm text-muted-foreground">Al día con las últimas herramientas</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-foreground">Visión comercial</div>
              <div className="text-sm text-muted-foreground">Entienden el impacto en ventas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
