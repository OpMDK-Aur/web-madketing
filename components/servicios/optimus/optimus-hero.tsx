"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Eye, TrendingUp } from "lucide-react"

export function OptimusHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <a href="/" className="hover:text-foreground transition-colors">Inicio</a>
              <span>/</span>
              <a href="#servicios" className="hover:text-foreground transition-colors">Consultoría</a>
              <span>/</span>
              <span className="text-primary">Optimus-SMI</span>
            </div>
            
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Modelo de Gobernabilidad Comercial
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              DEJÁ DE ADIVINAR{" "}
              <span className="text-gradient-mdk">
                POR QUÉ VENDÉS
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
              El modelo Optimus-SMI transforma tu área comercial en un sistema gobernable. 
              Donde los resultados se pueden explicar, controlar y proyectar. Sin depender 
              del talento individual o de la presión de fin de mes.
            </p>
            
            {/* Key question */}
            <div className="bg-card border border-border rounded-xl p-5 mb-8">
              <p className="text-sm text-muted-foreground mb-2">La pregunta que todo director comercial necesita responder:</p>
              <p className="text-foreground font-medium text-lg">
                "¿Qué variables tengo que controlar para explicar, gobernar y predecir los resultados de ventas?"
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-mdk text-white hover:opacity-90 group rounded-full font-medium uppercase tracking-wide"
                asChild
              >
                <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
                  Solicitar diagnóstico
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#modelo">
                  Ver el modelo
                </a>
              </Button>
            </div>
          </div>

          {/* Visual - SMI Layers Preview */}
          <div className="relative">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Optimus-SMI</h3>
                  <p className="text-sm text-muted-foreground">Sistema de Gobernabilidad</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="text-xs text-primary font-medium">3 Capas</span>
                </div>
              </div>

              {/* Layers visualization */}
              <div className="space-y-3">
                {/* Layer 1 */}
                <div className="bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/30 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Target className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-sm">Capa Estratégica</h4>
                      <p className="text-xs text-muted-foreground">Dirección del sistema</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <span className="text-xs px-2 py-1 bg-background/50 rounded text-muted-foreground">Estrategia</span>
                    <span className="text-xs px-2 py-1 bg-background/50 rounded text-muted-foreground">Propuesta de valor</span>
                    <span className="text-xs px-2 py-1 bg-background/50 rounded text-muted-foreground">Forecast</span>
                  </div>
                </div>

                {/* Layer 2 */}
                <div className="bg-gradient-to-r from-accent/20 to-accent/5 border border-accent/30 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
                      <Eye className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-sm">Capa Estructural</h4>
                      <p className="text-xs text-muted-foreground">Cadena de valor comercial</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="text-xs px-2 py-1 bg-background/50 rounded text-muted-foreground">Generación</span>
                    <span className="text-xs px-2 py-1 bg-background/50 rounded text-muted-foreground">Estructura</span>
                    <span className="text-xs px-2 py-1 bg-background/50 rounded text-muted-foreground">Proceso</span>
                    <span className="text-xs px-2 py-1 bg-background/50 rounded text-muted-foreground">Cuentas</span>
                  </div>
                </div>

                {/* Layer 3 */}
                <div className="bg-gradient-to-r from-[#FFBC80]/20 to-[#FFBC80]/5 border border-[#FFBC80]/30 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-[#FFBC80]/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-[#FFBC80]" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-sm">Infraestructura</h4>
                      <p className="text-xs text-muted-foreground">Soporte del sistema</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <span className="text-xs px-2 py-1 bg-background/50 rounded text-muted-foreground">Tecnología</span>
                    <span className="text-xs px-2 py-1 bg-background/50 rounded text-muted-foreground">Habilidades</span>
                    <span className="text-xs px-2 py-1 bg-background/50 rounded text-muted-foreground">Incentivos</span>
                  </div>
                </div>
              </div>

              {/* Result arrow */}
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-center gap-3">
                <ArrowRight className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Efectividad Comercial Medible</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
