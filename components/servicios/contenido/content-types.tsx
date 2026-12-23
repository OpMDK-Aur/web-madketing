"use client"

import { useState } from "react"
import { Video, FileText, Users, Mic, Image, BookOpen, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

const contentTypes = [
  {
    id: "ugc",
    icon: Users,
    title: "UGC & Testimoniales",
    description: "Contenido generado por usuarios reales que genera confianza y convierte",
    features: [
      "Videos testimoniales de clientes",
      "Reviews y casos de éxito",
      "Unboxing y demos de producto",
      "Contenido de empleados (EGC)",
      "Micro-influencers B2B"
    ],
    highlight: "Mayor credibilidad"
  },
  {
    id: "video",
    icon: Video,
    title: "Video Marketing",
    description: "Videos cortos y largos optimizados para cada plataforma y etapa del funnel",
    features: [
      "Reels y TikToks B2B",
      "Videos explicativos",
      "Webinars y entrevistas",
      "Behind the scenes",
      "Video ads de alto impacto"
    ],
    highlight: "5x más engagement"
  },
  {
    id: "editorial",
    icon: FileText,
    title: "Contenido Editorial",
    description: "Artículos, posts y newsletters que posicionan tu expertise",
    features: [
      "Posts de LinkedIn optimizados",
      "Artículos de blog SEO",
      "Newsletters de alto valor",
      "Whitepapers y ebooks",
      "Casos de estudio"
    ],
    highlight: "Thought leadership"
  },
  {
    id: "podcast",
    icon: Mic,
    title: "Podcast & Audio",
    description: "Contenido de audio para llegar a tu audiencia donde esté",
    features: [
      "Producción de podcast",
      "Episodios con invitados",
      "Audio snippets para redes",
      "Transcripciones optimizadas",
      "Distribución multiplataforma"
    ],
    highlight: "Nuevo canal"
  },
  {
    id: "visual",
    icon: Image,
    title: "Diseño & Carruseles",
    description: "Piezas visuales que capturan atención y comunican valor",
    features: [
      "Carruseles educativos",
      "Infografías de datos",
      "Plantillas descargables",
      "Motion graphics",
      "Diseño de presentaciones"
    ],
    highlight: "Alto guardado"
  },
  {
    id: "educational",
    icon: BookOpen,
    title: "Contenido Educativo",
    description: "Recursos que educan a tu audiencia y los acercan a la compra",
    features: [
      "Guías paso a paso",
      "Tutoriales y how-to",
      "Cursos y masterclasses",
      "Frameworks descargables",
      "Checklists y templates"
    ],
    highlight: "Lead magnets"
  }
]

export function ContentTypes() {
  const [activeType, setActiveType] = useState("ugc")
  const activeContent = contentTypes.find(t => t.id === activeType)

  return (
    <section id="tipos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Tipos de Contenido
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 uppercase">
            CONTENIDO PARA{" "}
            <span className="text-gradient-mdk">CADA ETAPA DEL FUNNEL</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Producimos todo tipo de contenido B2B, siempre con foco en generar demanda y pipeline
          </p>
        </div>

        {/* Type selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {contentTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full border transition-all",
                activeType === type.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary border-border text-muted-foreground hover:border-primary/50"
              )}
            >
              <type.icon className="h-4 w-4" />
              <span className="text-sm font-medium">{type.title}</span>
            </button>
          ))}
        </div>

        {/* Active content details */}
        {activeContent && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-gradient-mdk flex items-center justify-center flex-shrink-0">
                  <activeContent.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      {activeContent.title}
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      {activeContent.highlight}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    {activeContent.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {activeContent.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
