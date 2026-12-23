import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function NosotrosCTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-xs font-semibold text-primary uppercase tracking-widest">Trabajemos juntos</span>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground uppercase mt-4 mb-6 text-balance">
          ¿LISTO PARA TRANSFORMAR{" "}
          <span className="text-gradient-mdk">TU GESTIÓN COMERCIAL?</span>
        </h2>

        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
          En 60 minutos analizamos tu proceso comercial actual, identificamos los principales cuellos de botella y te mostramos un plan concreto de acción.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-gradient-mdk text-white hover:opacity-90 text-base px-8 py-6 h-auto group rounded-full font-medium uppercase tracking-wide"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              Agendar diagnóstico gratuito
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="text-base px-8 py-6 h-auto border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
            asChild
          >
            <a href="/servicios/generacion-demanda/ads">
              Ver nuestros servicios
            </a>
          </Button>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          Sin compromiso · Solo para empresas con equipo comercial activo
        </p>
      </div>
    </section>
  )
}
