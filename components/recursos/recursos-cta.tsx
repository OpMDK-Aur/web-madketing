import { ArrowRight, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function RecursosCTA() {
  return (
    <section className="py-24 bg-card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Mail className="h-8 w-8 text-primary" />
        </div>

        <h2 className="font-display text-3xl lg:text-4xl text-foreground uppercase mb-4">
          RECIBÍ CONTENIDO{" "}
          <span className="text-gradient-mdk">EXCLUSIVO</span>
        </h2>
        
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Suscribite a nuestro newsletter y recibí artículos, guías y novedades sobre ventas, 
          tecnología e IA directamente en tu inbox. Sin spam, solo contenido de valor.
        </p>

        {/* Newsletter form */}
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6">
          <input
            type="email"
            placeholder="tu@email.com"
            className="flex-1 px-4 py-3 rounded-full border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <Button className="bg-gradient-mdk text-white hover:opacity-90 rounded-full px-6">
            Suscribirme
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          +500 gerentes comerciales ya están suscritos
        </p>
      </div>
    </section>
  )
}
