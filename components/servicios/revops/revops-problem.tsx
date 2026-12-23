import { AlertTriangle, Users, BarChart3, Repeat } from "lucide-react"

const problems = [
  {
    icon: Users,
    title: "Silos entre equipos",
    description: "Marketing genera leads que ventas no cierra. Ventas culpa a marketing. Nadie se hace cargo del revenue."
  },
  {
    icon: BarChart3,
    title: "Métricas desconectadas",
    description: "Cada área tiene sus propios KPIs. El CEO no puede ver el funnel completo ni entender qué funciona."
  },
  {
    icon: Repeat,
    title: "Procesos manuales y rotos",
    description: "Handoffs informales, datos en Excel, seguimientos perdidos. Cada deal depende de la memoria de alguien."
  },
  {
    icon: AlertTriangle,
    title: "Tecnología subutilizada",
    description: "CRM lleno de campos vacíos, herramientas que no se hablan entre sí, reportes que nadie confía."
  }
]

export function RevOpsProblem() {
  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            EL PROBLEMA NO ES TU EQUIPO.{" "}
            <span className="text-muted-foreground">ES LA ESTRUCTURA.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sin RevOps, cada área optimiza para sus propios objetivos. El resultado: fricción interna y revenue estancado.
          </p>
        </div>

        {/* Problems grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-background border border-border rounded-xl p-6 hover:border-accent/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <problem.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
