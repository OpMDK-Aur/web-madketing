import { Target, Settings, Cpu, ArrowRight, CheckCircle2 } from "lucide-react"

const pillars = [
  {
    icon: Target,
    title: "Generación de demanda",
    description: "Creamos sistemas para atraer oportunidades de negocio calificadas.",
    items: ["Publicidad digital", "Contenido y UGC", "Estrategias inbound", "Prospección outbound"],
    objective: "Llenar el pipeline comercial",
    href: "/servicios/generacion-demanda/ads",
    color: "primary"
  },
  {
    icon: Settings,
    title: "Consultoría y optimización",
    description: "Estructuramos y optimizamos el proceso de ventas.",
    items: ["Diagnóstico del funnel", "Revenue Operations", "Capacitación de equipos", "Optimización de conversiones"],
    objective: "Aumentar la tasa de cierre",
    href: "/servicios/consultoria-formacion/revenue-operations",
    color: "accent"
  },
  {
    icon: Cpu,
    title: "Tecnología aplicada",
    description: "Implementamos tecnología que permite escalar las ventas.",
    items: ["CRM e integraciones", "Dashboards de datos", "Automatización de procesos", "Agentes de AI"],
    objective: "Mejorar eficiencia y escalabilidad",
    href: "/servicios/tecnologia/ai-workflows",
    color: "primary"
  }
]

export function NewModelSection() {
  return (
    <section id="como-funciona" className="py-24 bg-secondary/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest mb-4 block">
            La solución
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 text-balance uppercase">
            MDK:{" "}
            <span className="text-gradient-mdk">TECH SALES COMPANY</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ayudamos a empresas a diseñar, implementar y operar sistemas de ventas digitales que permiten escalar resultados comerciales. Integramos tres elementos clave:
          </p>
        </div>

        {/* Three pillars */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {pillars.map((pillar, index) => (
            <div 
              key={index}
              className="group relative bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300"
            >
              {/* Number badge */}
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-gradient-mdk rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {index + 1}
              </div>

              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl ${pillar.color === 'primary' ? 'bg-primary/10' : 'bg-accent/10'} flex items-center justify-center mb-6`}>
                <pillar.icon className={`h-7 w-7 ${pillar.color === 'primary' ? 'text-primary' : 'text-accent'}`} />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl text-foreground mb-3 uppercase">{pillar.title}</h3>
              <p className="text-muted-foreground mb-6">{pillar.description}</p>

              {/* Items */}
              <ul className="space-y-2 mb-6">
                {pillar.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className={`h-4 w-4 flex-shrink-0 ${pillar.color === 'primary' ? 'text-primary' : 'text-accent'}`} />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Objective */}
              <div className={`p-4 rounded-xl ${pillar.color === 'primary' ? 'bg-primary/10' : 'bg-accent/10'} mb-6`}>
                <p className="text-sm">
                  <span className="text-muted-foreground">Objetivo: </span>
                  <span className={`font-medium ${pillar.color === 'primary' ? 'text-primary' : 'text-accent'}`}>{pillar.objective}</span>
                </p>
              </div>

              {/* Link */}
              <a 
                href={pillar.href}
                className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 group/link"
              >
                Ver servicios
                <ArrowRight className="ml-1 h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>

        {/* Objective statement */}
        <div className="text-center bg-card border border-border rounded-2xl p-8">
          <p className="text-lg text-muted-foreground mb-4">Nuestro objetivo es simple:</p>
          <p className="font-display text-2xl sm:text-3xl text-foreground uppercase">
            AYUDAR A LAS EMPRESAS A{" "}
            <span className="text-gradient-mdk">VENDER MÁS Y DE FORMA MÁS EFICIENTE</span>
          </p>
        </div>
      </div>
    </section>
  )
}
