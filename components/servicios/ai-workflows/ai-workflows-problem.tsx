import { Clock, Copy, AlertTriangle, TrendingDown } from "lucide-react"

const problems = [
  {
    icon: Clock,
    title: "Vendedores haciendo data entry",
    description: "Tu equipo pierde horas actualizando CRM, copiando datos y completando campos en lugar de vender"
  },
  {
    icon: Copy,
    title: "Tareas repetitivas sin automatizar",
    description: "Emails de seguimiento, recordatorios y reportes que se hacen manualmente todos los días"
  },
  {
    icon: AlertTriangle,
    title: "Leads sin respuesta rápida",
    description: "Mientras dormís o estás en reuniones, los leads esperan horas o días para recibir una respuesta"
  },
  {
    icon: TrendingDown,
    title: "Procesos que dependen de memoria",
    description: "Si alguien se olvida de un paso, el lead se enfría o se pierde la oportunidad"
  }
]

export function AIWorkflowsProblem() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            TU EQUIPO VENDE MENOS{" "}
            <span className="text-muted-foreground">PORQUE TRABAJA DE MÁS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            El 60% del tiempo de un vendedor se va en tareas que no son vender
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <problem.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Time breakdown */}
        <div className="mt-12 bg-card border border-border rounded-2xl p-8">
          <h3 className="text-center text-lg font-medium text-foreground mb-6">
            Distribución típica del tiempo de un vendedor
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded bg-accent" />
              <span className="text-sm text-muted-foreground">Tareas administrativas: 40%</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded bg-[#FFBC80]" />
              <span className="text-sm text-muted-foreground">Buscando información: 20%</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded bg-primary" />
              <span className="text-sm text-muted-foreground">Vendiendo realmente: 40%</span>
            </div>
          </div>
          <div className="mt-4 h-4 rounded-full overflow-hidden flex">
            <div className="w-[40%] bg-accent" />
            <div className="w-[20%] bg-[#FFBC80]" />
            <div className="w-[40%] bg-primary" />
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Con AI Workflows, tu equipo puede invertir el 80% del tiempo en actividades de venta
          </p>
        </div>
      </div>
    </section>
  )
}
