import { Button } from "@/components/ui/button"
import { Play, Headphones, Youtube } from "lucide-react"

export function PodcastHero() {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Headphones className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary uppercase tracking-widest">Podcast</span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground uppercase mb-6">
              VENTAS{" "}
              <span className="text-gradient-mdk">DESDE ADENTRO</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Conversaciones reales sobre ventas, tecnología, AI y todo lo que necesitás saber para escalar tu equipo comercial. Sin humo, con datos y experiencias concretas.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <Button 
                size="lg"
                className="bg-gradient-mdk text-white hover:opacity-90 rounded-full font-medium uppercase tracking-wide"
                asChild
              >
                <a href="https://www.youtube.com/@madketing4424" target="_blank" rel="noopener noreferrer">
                  <Youtube className="mr-2 h-5 w-5" />
                  Ver en YouTube
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#episodios">
                  <Play className="mr-2 h-4 w-4" />
                  Ver episodios
                </a>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8">
              <div>
                <div className="font-display text-3xl text-primary">+20</div>
                <div className="text-sm text-muted-foreground">Episodios</div>
              </div>
              <div>
                <div className="font-display text-3xl text-primary">+5K</div>
                <div className="text-sm text-muted-foreground">Reproducciones</div>
              </div>
              <div>
                <div className="font-display text-3xl text-primary">45min</div>
                <div className="text-sm text-muted-foreground">Promedio</div>
              </div>
            </div>
          </div>
          
          {/* Visual */}
          <div className="relative">
            <div className="bg-card border border-border rounded-2xl p-8 relative">
              {/* Podcast artwork mock */}
              <div className="aspect-square bg-gradient-to-br from-primary via-accent to-primary rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative text-center text-white p-8">
                  <Headphones className="h-16 w-16 mx-auto mb-4 opacity-90" />
                  <div className="font-display text-2xl uppercase">Ventas</div>
                  <div className="font-display text-3xl uppercase">Desde Adentro</div>
                  <div className="text-sm mt-2 opacity-80">by MDK</div>
                </div>
              </div>
              
              {/* Playing indicator */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-card border border-border rounded-full px-6 py-3 flex items-center gap-3 shadow-lg">
                <div className="flex gap-1">
                  <div className="w-1 h-4 bg-primary rounded-full animate-pulse" />
                  <div className="w-1 h-6 bg-primary rounded-full animate-pulse delay-75" />
                  <div className="w-1 h-3 bg-primary rounded-full animate-pulse delay-150" />
                  <div className="w-1 h-5 bg-primary rounded-full animate-pulse delay-100" />
                </div>
                <span className="text-sm text-muted-foreground">Reproduciendo...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
