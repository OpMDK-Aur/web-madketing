"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Bot, Users, Zap, Phone, Headphones, Activity, Cpu } from "lucide-react"

export function AISalesHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,107,0,0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      <div className="container mx-auto px-4 relative">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <a href="/" className="hover:text-foreground transition-colors">Inicio</a>
          <span>/</span>
          <a href="#servicios" className="hover:text-foreground transition-colors">Producto</a>
          <span>/</span>
          <span className="text-primary">AI Sales Pods</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 mb-6">
              <Cpu className="h-4 w-4 text-accent" />
              <span className="text-sm text-accent font-medium uppercase tracking-wider">El Futuro es Ahora</span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              EL CALL CENTER DEL{" "}
              <span className="text-gradient-mdk">
                2050
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Un centro de operaciones comerciales donde agentes de inteligencia artificial ejecutan el trabajo operativo las 24 horas, mientras un equipo humano supervisa, optimiza y mejora constantemente el sistema. Escalá sin límites.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-8">
              <div>
                <p className="text-3xl font-bold text-gradient-mdk">500+</p>
                <p className="text-sm text-muted-foreground">llamadas/día por agente AI</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient-mdk">-80%</p>
                <p className="text-sm text-muted-foreground">costo operativo</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gradient-mdk">24/7</p>
                <p className="text-sm text-muted-foreground">sin pausas ni feriados</p>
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
                  Ver demostración
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#como-funciona">
                  Cómo funciona
                </a>
              </Button>
            </div>
          </div>

          {/* Right visual - Futuristic Call Center Dashboard */}
          <div className="relative">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-2xl overflow-hidden">
              {/* Animated grid background */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(rgba(255,107,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.5) 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} />
              </div>

              {/* Header */}
              <div className="relative flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-mdk flex items-center justify-center">
                    <Headphones className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Centro de Operaciones AI</p>
                    <p className="text-xs text-muted-foreground">8 agentes activos - 127 conversaciones</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs text-emerald-500 font-medium">Operando</span>
                </div>
              </div>

              {/* AI Agents Grid */}
              <div className="relative grid grid-cols-4 gap-2 mb-6">
                {[1,2,3,4,5,6,7,8].map((agent) => (
                  <div key={agent} className="aspect-square rounded-lg bg-primary/10 border border-primary/20 flex flex-col items-center justify-center p-2 relative overflow-hidden group hover:border-primary/50 transition-colors">
                    <Bot className="h-5 w-5 text-primary mb-1" />
                    <span className="text-[10px] text-muted-foreground">Agente {agent}</span>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary/20">
                      <div 
                        className="h-full bg-primary animate-pulse" 
                        style={{ width: `${60 + Math.random() * 40}%` }}
                      />
                    </div>
                    {/* Activity indicator */}
                    <div className="absolute top-1 right-1">
                      <Activity className="h-3 w-3 text-emerald-500 animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Live metrics */}
              <div className="relative grid grid-cols-3 gap-3 mb-6">
                <div className="bg-secondary/50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-primary">127</p>
                  <p className="text-[10px] text-muted-foreground uppercase">Conversaciones activas</p>
                </div>
                <div className="bg-secondary/50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-emerald-500">23</p>
                  <p className="text-[10px] text-muted-foreground uppercase">Reuniones hoy</p>
                </div>
                <div className="bg-secondary/50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-accent">94%</p>
                  <p className="text-[10px] text-muted-foreground uppercase">Satisfacción</p>
                </div>
              </div>

              {/* Human oversight panel */}
              <div className="relative border-t border-border pt-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-accent" />
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Supervisión Humana</span>
                  </div>
                  <span className="text-xs text-accent">2 supervisores online</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-accent/10 border border-accent/20">
                    <div className="w-6 h-6 rounded-full bg-accent/30 flex items-center justify-center">
                      <span className="text-xs font-medium text-accent">ML</span>
                    </div>
                    <span className="text-xs text-foreground flex-1">Optimizando scripts de apertura...</span>
                    <span className="text-[10px] text-accent">Ahora</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-primary/5 border border-primary/10">
                    <div className="w-6 h-6 rounded-full bg-primary/30 flex items-center justify-center">
                      <span className="text-xs font-medium text-primary">JR</span>
                    </div>
                    <span className="text-xs text-foreground flex-1">Revisando 5 oportunidades de cierre</span>
                    <span className="text-[10px] text-muted-foreground">Hace 2m</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-emerald-500/20 border border-emerald-500/30 rounded-full px-3 py-1">
              <span className="text-xs text-emerald-400 font-medium">+400% productividad</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-primary/20 border border-primary/30 rounded-full px-3 py-1">
              <span className="text-xs text-primary font-medium">Sin downtime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
