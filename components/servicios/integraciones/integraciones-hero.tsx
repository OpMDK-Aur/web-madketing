"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Link2, Zap, RefreshCw } from "lucide-react"

export function IntegracionesHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
      
      {/* Animated connection lines */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute w-full h-full opacity-10" viewBox="0 0 1200 600">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF7F00" stopOpacity="0" />
              <stop offset="50%" stopColor="#FF7F00" stopOpacity="1" />
              <stop offset="100%" stopColor="#FF5500" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Animated paths representing data flow */}
          <path 
            d="M0,300 Q300,200 600,300 T1200,300" 
            stroke="url(#lineGradient)" 
            strokeWidth="2" 
            fill="none"
            className="animate-pulse"
          />
          <path 
            d="M0,350 Q400,450 800,350 T1200,350" 
            stroke="url(#lineGradient)" 
            strokeWidth="2" 
            fill="none"
            className="animate-pulse"
            style={{ animationDelay: "0.5s" }}
          />
        </svg>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge variant="outline" className="mb-6 border-primary/30 text-primary">
            <Link2 className="h-3 w-3 mr-1" />
            TECNOLOGÍA · INTEGRACIONES
          </Badge>
          
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 uppercase">
            CONECTAMOS TUS{" "}
            <span className="text-gradient-mdk">SISTEMAS</span>
            {" "}PARA QUE LOS DATOS FLUYAN
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
            Integramos tu CRM, ERP, plataformas de marketing, facturación y herramientas internas. 
            Sin más copiar y pegar, sin datos duplicados, sin fricción.
          </p>
          
          {/* Key metrics */}
          <div className="flex flex-wrap gap-8 mb-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">+200</div>
                <div className="text-sm text-muted-foreground">integraciones realizadas</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <RefreshCw className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">-80%</div>
                <div className="text-sm text-muted-foreground">tiempo en tareas manuales</div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg"
              className="bg-gradient-mdk text-white hover:opacity-90 rounded-full group"
              asChild
            >
              <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
                Auditar mi stack actual
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="rounded-full"
              asChild
            >
              <a href="#integraciones">
                Ver integraciones comunes
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
