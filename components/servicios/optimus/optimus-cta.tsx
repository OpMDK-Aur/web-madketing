import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const includes = [
  "Evaluación inicial del sistema comercial actual",
  "Identificación de brechas en las 3 capas",
  "Oportunidades de mejora de corto plazo",
  "Propuesta de implementación personalizada"
]

export function OptimusCTA() {
  return (
    <section className="py-20 bg-gradient-to-b from-card/50 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase mb-6 text-balance">
            ¿LISTO PARA GOBERNAR{" "}
            <span className="text-gradient-mdk">TUS RESULTADOS?</span>
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Agendá un diagnóstico inicial gratuito de 60 minutos. Analizamos tu sistema comercial 
            actual y te mostramos dónde están las mayores oportunidades de mejora.
          </p>

          {/* What's included */}
          <div className="bg-card border border-border rounded-xl p-6 mb-8 text-left">
            <h3 className="font-semibold text-foreground mb-4">El diagnóstico incluye:</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {includes.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button 
            size="lg"
            className="bg-gradient-mdk text-white hover:opacity-90 text-lg px-10 py-7 h-auto group rounded-full font-medium uppercase tracking-wide"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              SOLICITAR DIAGNÓSTICO GRATUITO
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>

          <p className="mt-6 text-sm text-muted-foreground">
            Solo para empresas con equipo comercial de 10+ vendedores
          </p>
        </div>
      </div>
    </section>
  )
}
