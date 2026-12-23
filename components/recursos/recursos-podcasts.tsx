"use client"

import { useState } from "react"
import { Play, Clock, Headphones, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const podcasts = [
  {
    id: 1,
    title: "Cómo implementar AI en tu equipo comercial sin caos",
    description: "Hablamos sobre los errores más comunes al adoptar inteligencia artificial en ventas y cómo evitarlos.",
    duration: "45 min",
    date: "Mar 2024",
    guest: "Luciano Ranzoni",
    category: "AI & Ventas",
    spotifyUrl: "#",
    youtubeUrl: "https://www.youtube.com/@madketing4424",
    image: "/podcast-1.jpg",
  },
  {
    id: 2,
    title: "Revenue Operations: alineando marketing, ventas y CS",
    description: "Qué es RevOps, por qué importa y cómo empezar a implementarlo en PyMEs.",
    duration: "38 min",
    date: "Feb 2024",
    guest: "Equipo MDK",
    category: "RevOps",
    spotifyUrl: "#",
    youtubeUrl: "https://www.youtube.com/@madketing4424",
    image: "/podcast-2.jpg",
  },
  {
    id: 3,
    title: "De 10 a 100 vendedores: escalar sin perder cultura",
    description: "Estrategias para crecer tu equipo comercial manteniendo la calidad y los procesos.",
    duration: "52 min",
    date: "Ene 2024",
    guest: "Invitado especial",
    category: "Scaling",
    spotifyUrl: "#",
    youtubeUrl: "https://www.youtube.com/@madketing4424",
    image: "/podcast-3.jpg",
  },
]

export function RecursosPodcasts() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="podcasts" className="py-24 bg-background scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Headphones className="h-5 w-5 text-primary" />
              <span className="text-xs font-semibold text-primary uppercase tracking-widest">Podcasts</span>
            </div>
            <h2 className="font-display text-3xl lg:text-4xl text-foreground uppercase">
              CONVERSACIONES{" "}
              <span className="text-gradient-mdk">SOBRE VENTAS</span>
            </h2>
          </div>
          <Button variant="outline" className="border-border hover:border-primary/50 w-fit" asChild>
            <a href="https://www.youtube.com/@madketing4424" target="_blank" rel="noopener noreferrer">
              Ver todos en YouTube
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>

        {/* Podcast grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {podcasts.map((podcast) => (
            <article
              key={podcast.id}
              className="group rounded-xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-300"
              onMouseEnter={() => setHoveredId(podcast.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className={`w-16 h-16 rounded-full bg-primary flex items-center justify-center transition-transform duration-300 ${hoveredId === podcast.id ? 'scale-110' : ''}`}>
                  <Play className="h-6 w-6 text-primary-foreground ml-1" />
                </div>
                <span className="absolute top-3 left-3 text-xs font-medium px-2 py-1 rounded-full bg-background/80 text-foreground">
                  {podcast.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {podcast.duration}
                  </span>
                  <span>{podcast.date}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {podcast.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {podcast.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    con {podcast.guest}
                  </span>
                  <a 
                    href={podcast.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Escuchar
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
