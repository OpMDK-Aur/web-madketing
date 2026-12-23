"use client"

import { useState } from "react"
import { Play, Clock, Calendar, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = ["Todos", "Tecnología", "Ventas", "Marketing"]

const episodes = [
  {
    id: 1,
    title: "¿Tecnología en tu proceso comercial?",
    description: "Exploramos cómo la tecnología está transformando los procesos comerciales y qué herramientas son esenciales para escalar tu equipo de ventas.",
    duration: "45 min",
    date: "2025",
    category: "Tecnología",
    thumbnail: "/podcast-ep1.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=p0hFQWpT2SM"
  },
  {
    id: 2,
    title: "Vender: ¿Arte o Proceso?",
    description: "El eterno debate: ¿las ventas son un talento innato o un proceso replicable? Analizamos ambos enfoques y cómo combinarlos para mejores resultados.",
    duration: "42 min",
    date: "2025",
    category: "Ventas",
    thumbnail: "/podcast-ep2.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=U6yDX--QVn0"
  },
  {
    id: 3,
    title: "¿Inversión o Gasto? Por qué tus campañas no venden",
    description: "Desmitificamos por qué muchas campañas de marketing no generan ventas y cómo transformar tu inversión publicitaria en resultados medibles.",
    duration: "38 min",
    date: "2025",
    category: "Marketing",
    thumbnail: "/podcast-ep3.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=fypOWK7SbRY"
  },
  {
    id: 4,
    title: "Marketing vs. Ventas: Cómo unificar equipos para escalar",
    description: "La desconexión entre marketing y ventas es uno de los mayores problemas en PyMEs. Compartimos estrategias para alinear ambos equipos.",
    duration: "50 min",
    date: "2025",
    category: "Ventas",
    thumbnail: "/podcast-ep4.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=cS6zax1ObOs"
  },
]

export function PodcastEpisodes() {
  const [activeCategory, setActiveCategory] = useState("Todos")
  
  const filteredEpisodes = activeCategory === "Todos" 
    ? episodes 
    : episodes.filter(ep => ep.category === activeCategory)
  
  return (
    <section id="episodios" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl text-foreground uppercase">
              TODOS LOS <span className="text-gradient-mdk">EPISODIOS</span>
            </h2>
            <p className="text-muted-foreground mt-2">{episodes.length} episodios disponibles</p>
          </div>
          
          {/* Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="h-4 w-4 text-muted-foreground" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        {/* Episodes grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEpisodes.map((episode) => (
            <a
              key={episode.id}
              href={episode.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Thumbnail */}
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 text-primary-foreground ml-1" />
                  </div>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-1 bg-card/90 rounded text-xs font-medium text-primary">
                    {episode.category}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="px-2 py-1 bg-black/70 rounded text-xs text-white flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {episode.duration}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                  <Calendar className="h-3 w-3" />
                  {episode.date}
                </div>
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {episode.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {episode.description}
                </p>
              </div>
            </a>
          ))}
        </div>
        

      </div>
    </section>
  )
}
