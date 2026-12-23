import { Download, FileText, CheckSquare, BarChart3, Users, Zap, Target } from "lucide-react"
import { Button } from "@/components/ui/button"

const guias = [
  {
    id: 1,
    title: "Playbook del SDR Moderno",
    description: "El manual completo para convertir a tus SDRs en máquinas de agendar reuniones. Incluye scripts, secuencias de emails y métricas clave.",
    icon: Users,
    type: "Playbook",
    pages: "32 páginas",
    downloads: "+500",
    color: "from-orange-500 to-red-500",
    downloadUrl: "/api/guias/playbook-sdr"
  },
  {
    id: 2,
    title: "Checklist de Implementación CRM",
    description: "Los 47 pasos para implementar tu CRM correctamente y que tu equipo realmente lo use. Evitá los errores más comunes.",
    icon: CheckSquare,
    type: "Checklist",
    pages: "47 pasos",
    downloads: "+320",
    color: "from-primary to-accent",
    downloadUrl: "/recursos/guias/checklist-crm"
  },
  {
    id: 3,
    title: "Guía de Métricas Comerciales",
    description: "Las únicas métricas que importan para tu equipo de ventas. Cómo medirlas, qué benchmarks usar y cómo actuar sobre ellas.",
    icon: BarChart3,
    type: "Guía",
    pages: "24 páginas",
    downloads: "+450",
    color: "from-green-500 to-emerald-500",
    downloadUrl: "/recursos/guias/metricas-comerciales"
  },
  {
    id: 4,
    title: "Template de Proceso de Ventas",
    description: "El template en Notion/Excel para diseñar tu proceso de ventas desde cero. Incluye ejemplos para B2B y B2C.",
    icon: FileText,
    type: "Template",
    pages: "Template",
    downloads: "+280",
    color: "from-purple-500 to-pink-500",
    downloadUrl: "#"
  },
  {
    id: 5,
    title: "Guía de Automatización con Make",
    description: "Cómo automatizar tu proceso comercial con Make (Integromat). 10 automatizaciones que podés implementar hoy.",
    icon: Zap,
    type: "Guía",
    pages: "28 páginas",
    downloads: "+180",
    color: "from-yellow-500 to-orange-500",
    downloadUrl: "#"
  },
  {
    id: 6,
    title: "Framework de Calificación BANT+",
    description: "Nuestra versión mejorada del BANT para calificar leads B2B. Incluye scorecard y ejemplos de preguntas.",
    icon: Target,
    type: "Framework",
    pages: "18 páginas",
    downloads: "+390",
    color: "from-red-500 to-pink-500",
    downloadUrl: "#"
  },
]

export function GuiasList() {
  return (
    <section className="py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guias.map((guia) => {
            const Icon = guia.icon
            return (
              <div
                key={guia.id}
                className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all"
              >
                {/* Header with gradient */}
                <div className={`h-32 bg-gradient-to-br ${guia.color} p-6 flex items-end`}>
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                      {guia.type}
                    </span>
                    <span className="text-xs text-muted-foreground">{guia.pages}</span>
                  </div>
                  
                  <h3 className="font-display text-lg text-foreground uppercase mb-2">
                    {guia.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {guia.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {guia.downloads} descargas
                    </span>
                    <Button 
                      size="sm" 
                      className="rounded-full"
                      asChild
                      disabled={guia.downloadUrl === "#"}
                    >
                      <a 
                        href={guia.downloadUrl} 
                        className={guia.downloadUrl === "#" ? "pointer-events-none opacity-50" : ""}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        {guia.downloadUrl === "#" ? "Próximamente" : "Ver guía"}
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
