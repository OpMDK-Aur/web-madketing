import { FileText, Search } from "lucide-react"

export function BlogHero() {
  return (
    <section className="pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <FileText className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Blog</span>
          </div>
          
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground uppercase mb-6">
            IDEAS PARA{" "}
            <span className="text-gradient-mdk">VENDER MÁS</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8">
            Artículos, análisis y guías sobre ventas B2B, tecnología comercial, AI y estrategias de crecimiento. Contenido práctico basado en experiencia real.
          </p>
          
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar artículos..."
              className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
