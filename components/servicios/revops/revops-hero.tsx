"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Users, Database, Target } from "lucide-react"

export function RevOpsHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Consultoría & Formación
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              UNA OPERACIÓN.{" "}
              <span className="text-gradient-mdk">
                UN REVENUE.
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Alineamos marketing, ventas y customer success bajo una única estrategia de revenue. 
              Eliminamos silos, unificamos datos y creamos procesos que escalan.
            </p>

            {/* Key stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 rounded-lg bg-card border border-border">
                <span className="text-2xl font-bold text-gradient-mdk">+40%</span>
                <p className="text-xs text-muted-foreground mt-1">Eficiencia operativa</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-card border border-border">
                <span className="text-2xl font-bold text-gradient-mdk">-60%</span>
                <p className="text-xs text-muted-foreground mt-1">Tiempo en reporting</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-card border border-border">
                <span className="text-2xl font-bold text-gradient-mdk">100%</span>
                <p className="text-xs text-muted-foreground mt-1">Visibilidad del funnel</p>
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
                  Auditar mi operación
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="#pilares">
                  Ver los 4 pilares
                </a>
              </Button>
            </div>
          </div>

          {/* Right visual - Dynamic RevOps Hub */}
          <div className="relative">
            <div className="bg-card border border-border rounded-2xl p-6 relative overflow-hidden">
              {/* Animated background grid */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(rgba(255,107,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.3) 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} />
              </div>

              {/* SVG Connection Lines with animated pulses */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 380">
                {/* Animated gradient definitions */}
                <defs>
                  <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#FF6B00" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FFD93D" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#FFD93D" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FFD93D" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                
                {/* Connection lines - Marketing to Center */}
                <path d="M200,80 Q200,140 200,160" stroke="url(#lineGradient1)" strokeWidth="2" fill="none" className="animate-pulse" />
                {/* Sales to Center */}
                <path d="M100,260 Q150,200 180,180" stroke="url(#lineGradient2)" strokeWidth="2" fill="none" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
                {/* CS to Center */}
                <path d="M300,260 Q250,200 220,180" stroke="url(#lineGradient1)" strokeWidth="2" fill="none" className="animate-pulse" style={{ animationDelay: '1s' }} />
                {/* Horizontal connections */}
                <path d="M100,260 Q200,300 300,260" stroke="url(#lineGradient2)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
                <path d="M120,80 Q80,170 100,260" stroke="url(#lineGradient1)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" className="animate-pulse" style={{ animationDelay: '0.7s' }} />
                <path d="M280,80 Q320,170 300,260" stroke="url(#lineGradient2)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" className="animate-pulse" style={{ animationDelay: '1.2s' }} />

                {/* Animated data pulses */}
                <circle r="4" fill="#FF6B00">
                  <animateMotion dur="2s" repeatCount="indefinite" path="M200,80 Q200,140 200,160" />
                </circle>
                <circle r="4" fill="#FFD93D">
                  <animateMotion dur="2.5s" repeatCount="indefinite" path="M100,260 Q150,200 180,180" />
                </circle>
                <circle r="4" fill="#FF6B00">
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M300,260 Q250,200 220,180" />
                </circle>
              </svg>

              <div className="relative h-96 flex items-center justify-center">
                {/* Center Hub - RevOps */}
                <div className="absolute z-30 w-28 h-28 rounded-full bg-gradient-mdk flex flex-col items-center justify-center shadow-xl shadow-primary/30 animate-pulse" style={{ animationDuration: '3s' }}>
                  <Database className="h-6 w-6 text-white mb-1" />
                  <span className="text-white font-bold text-sm">RevOps</span>
                  <span className="text-white/70 text-[10px]">Hub Central</span>
                </div>

                {/* Orbital ring */}
                <div className="absolute w-64 h-64 rounded-full border border-primary/20 border-dashed animate-spin" style={{ animationDuration: '30s' }} />
                <div className="absolute w-80 h-80 rounded-full border border-primary/10" />

                {/* Marketing Node */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 group">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex flex-col items-center justify-center transition-all group-hover:scale-110 group-hover:border-primary/60 group-hover:shadow-lg group-hover:shadow-primary/20">
                    <Target className="h-5 w-5 text-primary mb-1" />
                    <span className="text-xs font-medium text-foreground">Marketing</span>
                  </div>
                  {/* Live metric badge */}
                  <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-primary rounded-full text-[10px] font-bold text-white animate-pulse">
                    +12 MQLs
                  </div>
                </div>

                {/* Sales Node */}
                <div className="absolute bottom-12 left-6 group">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 flex flex-col items-center justify-center transition-all group-hover:scale-110 group-hover:border-accent/60 group-hover:shadow-lg group-hover:shadow-accent/20">
                    <TrendingUp className="h-5 w-5 text-accent mb-1" />
                    <span className="text-xs font-medium text-foreground">Ventas</span>
                  </div>
                  {/* Live metric badge */}
                  <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-accent rounded-full text-[10px] font-bold text-background animate-pulse" style={{ animationDelay: '0.5s' }}>
                    $340K pipe
                  </div>
                </div>

                {/* CS Node */}
                <div className="absolute bottom-12 right-6 group">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/30 flex flex-col items-center justify-center transition-all group-hover:scale-110 group-hover:border-emerald-500/60 group-hover:shadow-lg group-hover:shadow-emerald-500/20">
                    <Users className="h-5 w-5 text-emerald-500 mb-1" />
                    <span className="text-xs font-medium text-foreground">CS</span>
                  </div>
                  {/* Live metric badge */}
                  <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-emerald-500 rounded-full text-[10px] font-bold text-white animate-pulse" style={{ animationDelay: '1s' }}>
                    94% NPS
                  </div>
                </div>

                {/* Tech stack indicators */}
                <div className="absolute top-1/2 -translate-y-1/2 left-2 flex flex-col gap-1">
                  <div className="w-8 h-8 rounded bg-card border border-border flex items-center justify-center" title="CRM">
                    <span className="text-[10px] font-medium text-muted-foreground">CRM</span>
                  </div>
                  <div className="w-8 h-8 rounded bg-card border border-border flex items-center justify-center" title="ERP">
                    <span className="text-[10px] font-medium text-muted-foreground">ERP</span>
                  </div>
                </div>

                <div className="absolute top-1/2 -translate-y-1/2 right-2 flex flex-col gap-1">
                  <div className="w-8 h-8 rounded bg-card border border-border flex items-center justify-center" title="BI">
                    <span className="text-[10px] font-medium text-muted-foreground">BI</span>
                  </div>
                  <div className="w-8 h-8 rounded bg-card border border-border flex items-center justify-center" title="AI">
                    <span className="text-[10px] font-medium text-muted-foreground">AI</span>
                  </div>
                </div>
              </div>

              {/* Bottom status bar */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs text-muted-foreground">Sistemas sincronizados</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>4 fuentes</span>
                  <span>·</span>
                  <span>Real-time</span>
                  <span>·</span>
                  <span className="text-primary font-medium">100% visibilidad</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
