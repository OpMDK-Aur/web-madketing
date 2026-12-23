"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Target, Zap } from "lucide-react"

export function SeleccionHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <a href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Inicio
              </a>
              <span className="text-muted-foreground">/</span>
              <span className="text-sm text-primary">Selección</span>
            </div>
            
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Selección de Talento
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              ENCONTRAMOS EL{" "}
              <span className="text-gradient-mdk">
                TALENTO QUE NECESITÁS
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Reclutamos vendedores, especialistas en marketing y expertos en AI para tu equipo comercial. Perfiles validados, con experiencia comprobada y listos para generar resultados desde el día uno.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-display text-2xl text-foreground">+200</div>
                  <div className="text-sm text-muted-foreground">perfiles colocados</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <div className="font-display text-2xl text-foreground">85%</div>
                  <div className="text-sm text-muted-foreground">retención al año</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-display text-2xl text-foreground">21 días</div>
                  <div className="text-sm text-muted-foreground">tiempo promedio</div>
                </div>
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
                  Necesito talento
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#vendedores">
                  Ver perfiles disponibles
                </a>
              </Button>
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative">
            <div className="bg-card border border-border rounded-2xl p-8">
              {/* Profile Cards Stack */}
              <div className="space-y-4">
                {/* Vendedor Card */}
                <div className="bg-secondary/50 border border-border rounded-xl p-4 flex items-center gap-4 transform hover:-translate-y-1 transition-transform cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-gradient-mdk flex items-center justify-center text-white font-bold text-lg">
                    V
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">Vendedor B2B Senior</div>
                    <div className="text-sm text-muted-foreground">5+ años exp. • SaaS • Tech</div>
                  </div>
                  <div className="px-3 py-1 bg-green-500/10 text-green-500 text-xs font-medium rounded-full">
                    Disponible
                  </div>
                </div>

                {/* Marketing Card */}
                <div className="bg-secondary/50 border border-border rounded-xl p-4 flex items-center gap-4 transform hover:-translate-y-1 transition-transform cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white font-bold text-lg">
                    M
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">Growth Marketing Manager</div>
                    <div className="text-sm text-muted-foreground">Ads • SEO • Analytics</div>
                  </div>
                  <div className="px-3 py-1 bg-green-500/10 text-green-500 text-xs font-medium rounded-full">
                    Disponible
                  </div>
                </div>

                {/* AI Specialist Card */}
                <div className="bg-secondary/50 border border-border rounded-xl p-4 flex items-center gap-4 transform hover:-translate-y-1 transition-transform cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
                    AI
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">AI Sales Specialist</div>
                    <div className="text-sm text-muted-foreground">Prompts • Workflows • Agentes</div>
                  </div>
                  <div className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    Entrevista
                  </div>
                </div>
              </div>

              {/* Bottom Stats */}
              <div className="mt-6 pt-6 border-t border-border grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">48</div>
                  <div className="text-xs text-muted-foreground">En proceso</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">12</div>
                  <div className="text-xs text-muted-foreground">Esta semana</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">156</div>
                  <div className="text-xs text-muted-foreground">Base activa</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
