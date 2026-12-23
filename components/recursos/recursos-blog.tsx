import { FileText, ArrowRight, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const articles = [
  {
    id: 1,
    title: "5 métricas que todo gerente comercial debe trackear",
    excerpt: "Pipeline, win rate, ciclo de venta... Las métricas que realmente importan para tomar decisiones basadas en datos.",
    category: "Métricas",
    readTime: "6 min",
    date: "15 Mar 2024",
    slug: "#",
  },
  {
    id: 2,
    title: "Cómo calificar leads con AI: guía práctica",
    excerpt: "Implementá un sistema de lead scoring automatizado que priorice las oportunidades con mayor probabilidad de cierre.",
    category: "AI & Ventas",
    readTime: "8 min",
    date: "10 Mar 2024",
    slug: "#",
  },
  {
    id: 3,
    title: "El modelo SDR as a Service explicado",
    excerpt: "Qué es, cómo funciona y por qué cada vez más PyMEs eligen externalizar la prospección.",
    category: "SDR",
    readTime: "5 min",
    date: "5 Mar 2024",
    slug: "#",
  },
  {
    id: 4,
    title: "CRM: por qué el 70% de las implementaciones fallan",
    excerpt: "Los errores más comunes y cómo asegurarte de que tu equipo realmente adopte la herramienta.",
    category: "Tecnología",
    readTime: "7 min",
    date: "28 Feb 2024",
    slug: "#",
  },
]

export function RecursosBlog() {
  return (
    <section id="blog" className="py-24 bg-card scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FileText className="h-5 w-5 text-accent" />
              <span className="text-xs font-semibold text-accent uppercase tracking-widest">Blog</span>
            </div>
            <h2 className="font-display text-3xl lg:text-4xl text-foreground uppercase">
              ARTÍCULOS{" "}
              <span className="text-gradient-mdk">Y ANÁLISIS</span>
            </h2>
          </div>
          <Button variant="outline" className="border-border hover:border-primary/50 w-fit" asChild>
            <a href="#">
              Ver todos los artículos
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article, index) => (
            <a
              key={article.id}
              href={article.slug}
              className={`group p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition-all duration-300 ${index === 0 ? 'md:col-span-2' : ''}`}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-accent/10 text-accent">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </span>
                  <span className="text-xs text-muted-foreground">{article.date}</span>
                </div>
                <h3 className={`font-semibold text-foreground mb-2 group-hover:text-primary transition-colors ${index === 0 ? 'text-xl lg:text-2xl' : 'text-lg'}`}>
                  {article.title}
                </h3>
                <p className="text-muted-foreground flex-grow">
                  {article.excerpt}
                </p>
                <div className="mt-4 flex items-center text-sm font-medium text-primary">
                  Leer artículo
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
