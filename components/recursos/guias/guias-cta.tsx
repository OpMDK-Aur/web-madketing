import { Button } from "@/components/ui/button"
import { Lightbulb } from "lucide-react"

export function GuiasCTA() {
  return (
    <section className="py-24 bg-card/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Lightbulb className="h-12 w-12 text-primary mx-auto mb-6" />
        
        <h2 className="font-display text-3xl lg:text-4xl text-foreground uppercase mb-4">
          ¿TENÉS UNA IDEA{" "}
          <span className="text-gradient-mdk">PARA UNA GUÍA?</span>
        </h2>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Si hay un tema que te gustaría que cubramos o un recurso que te sería útil, contanos. Creamos contenido basado en lo que nuestra comunidad necesita.
        </p>
        
        <Button 
          size="lg"
          variant="outline"
          className="rounded-full"
          asChild
        >
          <a href="mailto:hola@madketing.com?subject=Idea para guía">
            Sugerir un tema
          </a>
        </Button>
      </div>
    </section>
  )
}
