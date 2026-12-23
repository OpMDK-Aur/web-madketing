import { Download, BookOpen } from "lucide-react"

export function GuiasHero() {
  return (
    <section className="pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Guías</span>
          </div>
          
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground uppercase mb-6">
            RECURSOS{" "}
            <span className="text-gradient-mdk">DESCARGABLES</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8">
            Playbooks, checklists, templates y guías paso a paso para implementar en tu equipo comercial. Todo gratis, sin humo, basado en lo que realmente funciona.
          </p>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4 text-primary" />
              <span>Descarga inmediata</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>100% gratuito</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
