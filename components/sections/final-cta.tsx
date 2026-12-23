import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FinalCTASection() {
  return (
    <section id="contacto" className="py-24 bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Content */}
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-foreground mb-6 text-balance uppercase">
          ESCALÁ TUS VENTAS{" "}
          <span className="text-gradient-mdk">
            CON TECNOLOGÍA
          </span>
        </h2>
        
        <p className="text-xl text-muted-foreground mb-4 max-w-2xl mx-auto text-pretty">
          La forma de vender está cambiando.
        </p>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
          Las empresas que integren tecnología, inteligencia artificial y procesos comerciales eficientes serán las que lideren los próximos años.
        </p>

        {/* CTA Button */}
        <Button 
          size="lg"
          className="bg-gradient-mdk text-white hover:opacity-90 text-lg px-10 py-7 h-auto group rounded-full font-medium uppercase tracking-wide"
          asChild
        >
          <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
            HABLAR CON UN ESPECIALISTA
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>

        {/* Trust text */}
        <p className="mt-6 text-sm text-muted-foreground">
          60 minutos • Sin compromiso • Diagnóstico gratuito
        </p>
      </div>
    </section>
  )
}
