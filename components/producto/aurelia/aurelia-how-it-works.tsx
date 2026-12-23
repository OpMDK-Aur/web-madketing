import { MousePointer, Globe, QrCode, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const steps = [
  {
    number: "01",
    icon: MousePointer,
    title: "Elegí tu caso de uso",
    description: "Calificación de leads, preguntas frecuentes, post-venta o lo que necesites."
  },
  {
    number: "02",
    icon: Globe,
    title: "Pegá tu sitio web",
    description: "Aurelia lee tu web, extrae la info y arma un agente personalizado para tu negocio."
  },
  {
    number: "03",
    icon: QrCode,
    title: "Escaneá un QR",
    description: "Conectá WhatsApp en segundos y empezá a responder automáticamente."
  }
]

export function AureliaHowItWorks() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 uppercase">
            DE CERO A IA VENDIENDO{" "}
            <span className="text-gradient-mdk">EN 3 MINUTOS</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Sin código, sin integraciones complicadas, sin llamadas de demo
          </p>
        </div>
        
        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-8 z-0" />
              )}
              
              <div className="bg-card border border-border rounded-2xl p-8 relative z-10 h-full hover:border-primary/50 transition-colors">
                {/* Number */}
                <div className="text-6xl font-display text-primary/20 mb-4">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-mdk flex items-center justify-center mb-4">
                  <step.icon className="h-7 w-7 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg"
            className="bg-gradient-mdk text-white hover:opacity-90 group rounded-full font-medium uppercase tracking-wide"
            asChild
          >
            <a href="https://www.soyaurelia.com" target="_blank" rel="noopener noreferrer">
              Crear mi agente ahora
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
