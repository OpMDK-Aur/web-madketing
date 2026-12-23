import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const includes = [
  "Relevamiento de perfil y cultura",
  "Búsqueda en base propia + canales activos",
  "Screening y validación de experiencia",
  "Shortlist de 3-5 candidatos",
  "Coordinación de entrevistas",
  "Acompañamiento en negociación",
  "Seguimiento 90 días post-ingreso",
]

export function SeleccionCTA() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase mb-6">
            ¿NECESITÁS TALENTO{" "}
            <span className="text-gradient-mdk">PARA TU EQUIPO?</span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Contanos qué perfil estás buscando y te ayudamos a encontrarlo. Primera reunión sin compromiso.
          </p>

          {/* What's included */}
          <div className="bg-card border border-border rounded-2xl p-8 mb-10 text-left">
            <h3 className="text-lg font-semibold text-foreground mb-6 text-center">
              Qué incluye el servicio
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {includes.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <Button 
            size="lg"
            className="bg-gradient-mdk text-white hover:opacity-90 text-lg px-10 py-7 h-auto group rounded-full font-medium uppercase tracking-wide"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              AGENDAR REUNIÓN
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>

          <p className="mt-6 text-sm text-muted-foreground">
            Fee de éxito • Solo cobramos si el candidato ingresa
          </p>
        </div>
      </div>
    </section>
  )
}
