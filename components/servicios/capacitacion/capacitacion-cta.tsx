import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export function CapacitacionCta() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Content */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 text-balance uppercase">
            TRANSFORMÁ A TU EQUIPO EN{" "}
            <span className="text-gradient-mdk">
              UNA MÁQUINA DE VENTAS
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
            Agendá una sesión de diagnóstico gratuita donde evaluamos el nivel de tu equipo y diseñamos un plan de capacitación a medida.
          </p>

          {/* What's included */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <span>Evaluación del equipo actual</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <span>Identificación de gaps</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <span>Propuesta de programa</span>
            </div>
          </div>

          {/* CTA Button */}
          <Button 
            size="lg"
            className="bg-gradient-mdk text-white hover:opacity-90 text-lg px-10 py-7 h-auto group rounded-full font-medium uppercase tracking-wide"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              SOLICITAR DIAGNÓSTICO
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>

          {/* Trust text */}
          <p className="mt-6 text-sm text-muted-foreground">
            45 minutos | Sin compromiso | Solo para empresas con equipo comercial activo
          </p>
        </div>
      </div>
    </section>
  )
}
