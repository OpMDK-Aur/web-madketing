import { XCircle } from "lucide-react"

const problems = [
  {
    title: "Gastás en ads pero no sabés cuánto vendés",
    description: "Las agencias te muestran clics e impresiones pero no conectan con tu CRM ni con el cierre real de ventas."
  },
  {
    title: "Leads que nunca contestan",
    description: "Tu equipo comercial se frustra persiguiendo contactos que nunca tuvieron intención real de comprar."
  },
  {
    title: "Campañas genéricas que no diferencian",
    description: "Copys y creativos que podrían ser de cualquier empresa de tu industria. Sin propuesta de valor clara."
  },
  {
    title: "Sin estrategia full-funnel",
    description: "Solo campañas de conversión directa, sin nurturing ni remarketing para los que no están listos para comprar."
  }
]

export function AdsProblem() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            ¿POR QUÉ TUS CAMPAÑAS{" "}
            <span className="text-muted-foreground">NO GENERAN VENTAS?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            La mayoría de las agencias optimizan para métricas de marketing, no para resultados comerciales
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="flex gap-4 p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="p-2 rounded-lg bg-accent/10">
                  <XCircle className="h-5 w-5 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">{problem.title}</h3>
                <p className="text-sm text-muted-foreground">{problem.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
