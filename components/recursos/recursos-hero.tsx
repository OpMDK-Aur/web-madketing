import { BookOpen, Headphones, FileText } from "lucide-react"

export function RecursosHero() {
  return (
    <section className="pt-32 pb-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            Recursos
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground uppercase mt-4 mb-6 text-balance">
            APRENDÉ A VENDER MÁS{" "}
            <span className="text-gradient-mdk">CON TECNOLOGÍA</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
            Podcasts, artículos y guías gratuitas sobre ventas, marketing y tecnología. 
            Contenido práctico para gerentes comerciales que quieren profesionalizar su gestión.
          </p>
        </div>

        {/* Content types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <a 
            href="/recursos/podcast"
            className="flex items-center gap-4 p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors group"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Headphones className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Ventas Desde Adentro</h3>
              <p className="text-sm text-muted-foreground">Nuestro podcast de ventas B2B</p>
            </div>
          </a>
          <a 
            href="/recursos/blog"
            className="flex items-center gap-4 p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors group"
          >
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <FileText className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Blog</h3>
              <p className="text-sm text-muted-foreground">Artículos y análisis</p>
            </div>
          </a>
          <a 
            href="/recursos/guias"
            className="flex items-center gap-4 p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors group"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Guías</h3>
              <p className="text-sm text-muted-foreground">Descargables prácticos</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
