"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Eye, Heart, MessageCircle, Share2 } from "lucide-react"

export function ContentHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Generación de Demanda
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              CONTENIDO QUE{" "}
              <span className="text-gradient-mdk">
                VENDE
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Creamos contenido estratégico y UGC que posiciona tu marca, educa a tus prospectos y genera demanda real. No likes vacíos, sino pipeline lleno.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div>
                <p className="text-3xl font-bold text-gradient-mdk">5x</p>
                <p className="text-sm text-muted-foreground">más engagement</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient-mdk">+300%</p>
                <p className="text-sm text-muted-foreground">alcance orgánico</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient-mdk">-70%</p>
                <p className="text-sm text-muted-foreground">costo por lead</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-mdk text-white hover:opacity-90 group rounded-full font-medium uppercase tracking-wide"
                asChild
              >
                <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
                  Quiero más contenido
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#tipos">
                  Ver tipos de contenido
                </a>
              </Button>
            </div>
          </div>

          {/* Right visual - Content feed mockup */}
          <div className="relative">
            <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl">
              {/* Video post mockup */}
              <div className="bg-secondary rounded-xl overflow-hidden mb-4">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
                      <Play className="h-6 w-6 text-white ml-1" fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/70 px-2 py-1 rounded text-xs text-white">
                    0:45
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-mdk" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Tu Empresa B2B</p>
                      <p className="text-xs text-muted-foreground">Contenido patrocinado</p>
                    </div>
                  </div>
                  <p className="text-sm text-foreground mb-3">
                    3 errores que están matando tu conversión de leads (y cómo solucionarlos)...
                  </p>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <span className="flex items-center gap-1 text-sm">
                      <Eye className="h-4 w-4" /> 24.5K
                    </span>
                    <span className="flex items-center gap-1 text-sm">
                      <Heart className="h-4 w-4 text-accent" /> 847
                    </span>
                    <span className="flex items-center gap-1 text-sm">
                      <MessageCircle className="h-4 w-4" /> 156
                    </span>
                    <span className="flex items-center gap-1 text-sm">
                      <Share2 className="h-4 w-4" /> 89
                    </span>
                  </div>
                </div>
              </div>

              {/* Engagement metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-secondary rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Leads generados</p>
                  <p className="text-xl font-bold text-primary">+127</p>
                  <p className="text-xs text-green-500">esta semana</p>
                </div>
                <div className="bg-secondary rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Tasa de conversión</p>
                  <p className="text-xl font-bold text-accent">4.8%</p>
                  <p className="text-xs text-green-500">+2.1% vs promedio</p>
                </div>
              </div>
            </div>

            {/* Floating UGC cards */}
            <div className="absolute -left-8 top-1/4 bg-card border border-border rounded-lg p-3 shadow-xl animate-pulse">
              <p className="text-xs text-muted-foreground">Nuevo UGC</p>
              <p className="text-sm font-medium text-foreground">Video testimonial</p>
            </div>
            <div className="absolute -right-4 bottom-1/4 bg-card border border-border rounded-lg p-3 shadow-xl">
              <p className="text-xs text-muted-foreground">Carrusel</p>
              <p className="text-sm font-medium text-primary">+5.2K views</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
