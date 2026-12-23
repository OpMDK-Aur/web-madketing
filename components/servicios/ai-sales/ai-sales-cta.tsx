import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export function AISalesCta() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 mb-6">
            <span className="text-sm text-accent font-medium uppercase tracking-wider">Programa Piloto</span>
          </div>

          {/* Content */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-foreground mb-6 text-balance uppercase">
            IMPLEMENTÁ TU{" "}
            <span className="text-gradient-mdk">
              AI SALES POD
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
            Empezá con un piloto controlado y medí resultados reales antes de escalar. Sin compromisos a largo plazo.
          </p>

          {/* What's included */}
          <div className="bg-card border border-border rounded-xl p-8 mb-10 text-left">
            <p className="text-sm text-primary uppercase tracking-wider mb-4 text-center">Qué incluye el piloto:</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "Diagnóstico de tu proceso comercial actual",
                "Configuración de agentes de IA personalizados",
                "Integración con tu CRM y herramientas",
                "Secuencias de prospección y seguimiento",
                "Dashboard de métricas en tiempo real",
                "Supervisión humana de MDK incluida",
                "Optimización continua del sistema",
                "Reportes semanales de performance"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <Button 
            size="lg"
            className="bg-gradient-mdk text-white hover:opacity-90 text-lg px-10 py-7 h-auto group rounded-full font-medium uppercase tracking-wide"
            asChild
          >
            <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
              QUIERO UN AI SALES POD
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>

          {/* Trust text */}
          <p className="mt-6 text-sm text-muted-foreground">
            Piloto de 30 días • Resultados medibles • Sin permanencia mínima
          </p>
        </div>
      </div>
    </section>
  )
}
