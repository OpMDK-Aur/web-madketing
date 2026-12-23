"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Target, TrendingUp, Award, ChevronRight } from "lucide-react"
import Link from "next/link"

export function CapacitacionHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Inicio</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/#servicios" className="hover:text-foreground transition-colors">Consultoría & Formación</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">Capacitación</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Consultoría & Formación
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              VENDEDORES QUE{" "}
              <span className="text-gradient-mdk">
                CIERRAN MÁS
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Formación práctica y personalizada para tu equipo comercial. No es teoría genérica: es entrenamiento basado en tu producto, tu mercado y tus desafíos reales.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-8">
              <div>
                <div className="text-3xl font-bold text-gradient-mdk">+35%</div>
                <div className="text-sm text-muted-foreground">tasa de cierre</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient-mdk">-40%</div>
                <div className="text-sm text-muted-foreground">ciclo de venta</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient-mdk">100%</div>
                <div className="text-sm text-muted-foreground">práctico</div>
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
                  Solicitar programa
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#programas">
                  Ver programas
                </a>
              </Button>
            </div>
          </div>

          {/* Visual - Training Session Mock */}
          <div className="relative">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-mdk flex items-center justify-center">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Programa de Ventas</div>
                    <div className="text-sm text-muted-foreground">Sesión 4 de 8</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
                  En curso
                </span>
              </div>

              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Progreso del programa</span>
                  <span className="text-foreground font-medium">50%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-1/2 bg-gradient-mdk rounded-full" />
                </div>
              </div>

              {/* Modules */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Award className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">Prospección Efectiva</div>
                    <div className="text-xs text-muted-foreground">Completado</div>
                  </div>
                  <span className="text-green-400 text-sm">100%</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Award className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">Discovery & Calificación</div>
                    <div className="text-xs text-muted-foreground">Completado</div>
                  </div>
                  <span className="text-green-400 text-sm">100%</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/30">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Target className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">Manejo de Objeciones</div>
                    <div className="text-xs text-primary">En progreso</div>
                  </div>
                  <span className="text-primary text-sm">60%</span>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-muted-foreground">Técnicas de Cierre</div>
                    <div className="text-xs text-muted-foreground">Próximo</div>
                  </div>
                  <span className="text-muted-foreground text-sm">0%</span>
                </div>
              </div>

              {/* Next Session */}
              <div className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                <div className="text-xs text-primary uppercase tracking-wider mb-1">Próxima sesión</div>
                <div className="font-medium text-foreground">Roleplay: Objeciones de precio</div>
                <div className="text-sm text-muted-foreground mt-1">Jueves 14:00 - Práctica en vivo</div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-card border border-border rounded-xl p-3 shadow-lg">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Win Rate del equipo</div>
                  <div className="font-bold text-green-400">+28% vs mes anterior</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
