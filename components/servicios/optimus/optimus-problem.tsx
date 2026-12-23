import { AlertTriangle, HelpCircle, Users, BarChart3, FileQuestion, Clock } from "lucide-react"

const symptoms = [
  {
    icon: HelpCircle,
    text: "Sentís que podrías vender más, pero no sabés exactamente dónde está la oportunidad"
  },
  {
    icon: AlertTriangle,
    text: "No podés identificar en qué parte del proceso se pierden ventas"
  },
  {
    icon: Users,
    text: "Cada vendedor trabaja de manera distinta, sin un proceso común"
  },
  {
    icon: FileQuestion,
    text: "No existe un registro claro de las prácticas comerciales"
  },
  {
    icon: BarChart3,
    text: "El único indicador visible es la facturación al final del período"
  },
  {
    icon: Clock,
    text: "Cuando los resultados llegan, cuesta explicar qué prácticas los generaron"
  },
]

export function OptimusProblem() {
  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase mb-6 text-balance">
              ¿TE IDENTIFICÁS CON{" "}
              <span className="text-gradient-mdk">ESTOS SÍNTOMAS?</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              La mayoría de los gerentes comerciales conviven con estos problemas. 
              Los resultados existen, pero el sistema que los produce no es visible.
            </p>
          </div>

          {/* Symptoms grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {symptoms.map((symptom, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-5 bg-background border border-border rounded-xl hover:border-primary/30 transition-colors"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <symptom.icon className="w-5 h-5 text-accent" />
                </div>
                <p className="text-foreground leading-relaxed">{symptom.text}</p>
              </div>
            ))}
          </div>

          {/* Bottom statement */}
          <div className="mt-12 text-center">
            <div className="inline-block bg-primary/10 border border-primary/20 rounded-xl px-6 py-4">
              <p className="text-lg font-medium text-foreground">
                En otras palabras: <span className="text-primary">los resultados existen, pero el sistema que los produce no es visible.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
