import { Linkedin } from "lucide-react"

const team = [
  {
    name: "Equipo Marketing",
    role: "Demand Generation",
    bio: "Estrategas de contenido, especialistas en Ads y SEO/GEO. Gestionan más de $500K USD en inversión publicitaria y son responsables del Google Partner Premier.",
    initials: "EM",
    linkedin: "#",
  },
  {
    name: "Equipo Comercial",
    role: "Sales Specialists",
    bio: "SDRs, Account Executives y Revenue Operations specialists con foco en PyMEs de 10 a 200 vendedores. Todos certificados en las principales plataformas de CRM y AI.",
    initials: "EC",
    linkedin: "#",
  },
  {
    name: "Equipo Consultoría & Capacitación",
    role: "Commercial Consulting",
    bio: "Consultores y formadores especializados en desarrollo comercial, Revenue Operations y capacitación de equipos de venta. Acompañan cada implementación con metodologías probadas.",
    initials: "CC",
    linkedin: "#",
  },
  {
    name: "Equipo Tech",
    role: "Technology & AI",
    bio: "Ingenieros y especialistas en automatización, AI Workflows, integraciones y BI. Responsables del desarrollo de Aurelia y los agentes a medida.",
    initials: "ET",
    linkedin: "#",
  },
]

export function NosotrosEquipo() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">El equipo</span>
          <h2 className="font-display text-4xl lg:text-5xl text-foreground uppercase mt-4 text-balance">
            ESPECIALISTAS QUE{" "}
            <span className="text-gradient-mdk">OPERAN CON VOS</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Un equipo interdisciplinario que acompaña cada etapa de la implementación y se hace responsable de los resultados.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="group p-6 rounded-xl border border-border bg-background hover:border-primary/40 transition-all"
            >
              {/* Avatar */}
              <div className="w-14 h-14 rounded-full bg-gradient-mdk flex items-center justify-center mb-4">
                <span className="font-display text-lg text-white uppercase">{member.initials}</span>
              </div>

              <h3 className="font-semibold text-foreground mb-0.5">{member.name}</h3>
              <p className="text-xs text-primary font-medium uppercase tracking-wider mb-3">{member.role}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>

              {member.linkedin !== "#" && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
