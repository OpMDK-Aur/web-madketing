import { AlertTriangle } from "lucide-react"

const problems = [
  {
    quote: "Pago campañas todos los meses, entran leads... pero algunos quedan días sin respuesta.",
  },
  {
    quote: "Cada vendedor maneja su WhatsApp como quiere. Si se va, se pierde todo.",
  },
  {
    quote: "Marketing dice que los leads están bien. Ventas dice que son malos. No sé quién tiene razón.",
  },
  {
    quote: "Descubrí que un lead caliente nunca fue llamado y cerró con la competencia.",
  }
]

export function AureliaProblem() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 uppercase">
            ¿TE SUENA FAMILIAR?
          </h2>
          <p className="text-lg text-muted-foreground">
            Estos problemas nos los contaron dueños de PyMEs como vos
          </p>
        </div>
        
        {/* Problem cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition-colors"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-accent" />
                  </div>
                </div>
                <p className="text-foreground italic leading-relaxed">
                  "{problem.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Solution teaser */}
        <div className="text-center">
          <p className="text-xl text-primary font-medium">
            Si te identificás con alguno, Aurelia es para vos.
          </p>
        </div>
      </div>
    </section>
  )
}
