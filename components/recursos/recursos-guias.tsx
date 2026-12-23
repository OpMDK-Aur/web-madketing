import { BookOpen, Download, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

const guias = [
  {
    id: 1,
    title: "Playbook de SDR",
    description: "Scripts, secuencias y plantillas para prospección outbound. Todo lo que necesitás para arrancar.",
    pages: "32 páginas",
    format: "PDF",
    category: "Prospección",
    downloadUrl: "#",
  },
  {
    id: 2,
    title: "Checklist de implementación CRM",
    description: "Los 47 pasos para implementar un CRM sin morir en el intento. Evitá los errores más comunes.",
    pages: "15 páginas",
    format: "PDF",
    category: "Tecnología",
    downloadUrl: "#",
  },
  {
    id: 3,
    title: "Guía de métricas comerciales",
    description: "Qué medir, cómo calcularlo y cuáles son los benchmarks por industria.",
    pages: "24 páginas",
    format: "PDF",
    category: "Métricas",
    downloadUrl: "#",
  },
]

export function RecursosGuias() {
  return (
    <section id="guias" className="py-24 bg-background scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">Guías descargables</span>
          </div>
          <h2 className="font-display text-3xl lg:text-4xl text-foreground uppercase">
            RECURSOS{" "}
            <span className="text-gradient-mdk">PRÁCTICOS</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Descargá guías, playbooks y checklists gratuitos para implementar en tu equipo comercial.
          </p>
        </div>

        {/* Guias grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guias.map((guia) => (
            <div
              key={guia.id}
              className="group p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300 flex flex-col"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-gradient-mdk flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-white" />
              </div>

              {/* Category */}
              <span className="text-xs font-medium text-primary uppercase tracking-wider mb-2">
                {guia.category}
              </span>

              {/* Title */}
              <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                {guia.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground flex-grow mb-4">
                {guia.description}
              </p>

              {/* Meta */}
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                <span>{guia.pages}</span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                <span>{guia.format}</span>
              </div>

              {/* Download button */}
              <Button 
                className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                asChild
              >
                <a href={guia.downloadUrl}>
                  <Download className="mr-2 h-4 w-4" />
                  Descargar gratis
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
