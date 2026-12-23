import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, CreditCard, X } from "lucide-react"

export function AureliaCta() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6 uppercase">
            ¿LISTO PARA DEJAR{" "}
            <span className="text-gradient-mdk">DE PERDER LEADS?</span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-8">
            Creá tu agente IA en 3 minutos. Sin tarjeta, sin compromiso.
          </p>
          
          {/* CTA */}
          <Button 
            size="lg"
            className="bg-gradient-mdk text-white hover:opacity-90 group rounded-full font-medium uppercase tracking-wide text-lg px-10 py-7 h-auto"
            asChild
          >
            <a href="https://www.soyaurelia.com" target="_blank" rel="noopener noreferrer">
              Empezar gratis ahora
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          
          {/* Trust badges */}
          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Setup en 3 min
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Sin tarjeta
            </div>
            <div className="flex items-center gap-2">
              <X className="h-4 w-4" />
              Cancelá cuando quieras
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
