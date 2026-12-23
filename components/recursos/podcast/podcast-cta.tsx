import { Button } from "@/components/ui/button"
import { Youtube, Bell } from "lucide-react"

export function PodcastCTA() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Bell className="h-12 w-12 text-primary mx-auto mb-6" />
        
        <h2 className="font-display text-3xl lg:text-4xl text-foreground uppercase mb-4">
          NO TE PIERDAS{" "}
          <span className="text-gradient-mdk">NINGÚN EPISODIO</span>
        </h2>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Suscribite al canal y activá las notificaciones para recibir cada episodio nuevo de Ventas Desde Adentro.
        </p>
        
        <Button 
          size="lg"
          className="bg-[#FF0000] hover:bg-[#CC0000] text-white rounded-full font-medium uppercase tracking-wide"
          asChild
        >
          <a href="https://www.youtube.com/@madketing4424?sub_confirmation=1" target="_blank" rel="noopener noreferrer">
            <Youtube className="mr-2 h-5 w-5" />
            Suscribirse a YouTube
          </a>
        </Button>
      </div>
    </section>
  )
}
