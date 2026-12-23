"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle, Zap, Clock } from "lucide-react"

export function AureliaHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            {/* Product badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-primary uppercase tracking-widest">Producto MDK</span>
            </div>
            
            {/* Alert */}
            <p className="text-accent font-medium mb-4">
              El 30-50% de los leads se pierden por demora en las respuestas
            </p>
            
            {/* Main headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6 uppercase leading-tight">
              DEJÁ DE PERDER VENTAS{" "}
              <span className="text-gradient-mdk">POR WHATSAPP</span>
            </h1>
            
            {/* Subheadline */}
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Creá un agente IA en 3 minutos que responde, califica y organiza tus leads automáticamente. Sin código, sin complicaciones.
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                size="lg"
                className="bg-gradient-mdk text-white hover:opacity-90 group rounded-full font-medium uppercase tracking-wide"
                asChild
              >
                <a href="https://www.soyaurelia.com" target="_blank" rel="noopener noreferrer">
                  Crear mi agente gratis
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary rounded-full font-medium"
                asChild
              >
                <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
                  Ver demo en vivo
                </a>
              </Button>
            </div>
            
            {/* Trust badges */}
            <p className="text-sm text-muted-foreground">
              Prueba gratuita por 7 días · Sin tarjeta · Cancelá cuando quieras
            </p>
          </div>
          
          {/* Right: WhatsApp mockup */}
          <div className="relative">
            <div className="bg-card border border-border rounded-3xl p-4 shadow-2xl">
              {/* Phone header */}
              <div className="flex items-center gap-3 pb-4 border-b border-border">
                <div className="w-10 h-10 rounded-full bg-gradient-mdk flex items-center justify-center">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Aurelia IA</p>
                  <p className="text-xs text-green-500">En línea</p>
                </div>
              </div>
              
              {/* Chat messages */}
              <div className="py-4 space-y-3 min-h-[300px]">
                {/* User message */}
                <div className="flex justify-end">
                  <div className="bg-primary/20 rounded-2xl rounded-tr-sm px-4 py-2 max-w-[80%]">
                    <p className="text-sm text-foreground">Hola, quiero info sobre sus servicios</p>
                    <p className="text-xs text-muted-foreground mt-1">14:32</p>
                  </div>
                </div>
                
                {/* AI response */}
                <div className="flex justify-start">
                  <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-2 max-w-[80%]">
                    <p className="text-sm text-foreground">
                      ¡Hola! Soy Aurelia, asistente de MDK. Me encanta que nos escribas.
                    </p>
                    <p className="text-sm text-foreground mt-2">
                      Para darte la mejor info, ¿me contás qué tipo de empresa tenés y cuántos vendedores tienen?
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">14:32 · IA</p>
                  </div>
                </div>
                
                {/* User message */}
                <div className="flex justify-end">
                  <div className="bg-primary/20 rounded-2xl rounded-tr-sm px-4 py-2 max-w-[80%]">
                    <p className="text-sm text-foreground">Somos una empresa de software, 15 vendedores</p>
                    <p className="text-xs text-muted-foreground mt-1">14:33</p>
                  </div>
                </div>
                
                {/* AI response with qualification */}
                <div className="flex justify-start">
                  <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-2 max-w-[80%]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="px-2 py-0.5 bg-green-500/20 rounded text-xs text-green-400 font-medium">
                        Lead Calificado
                      </div>
                    </div>
                    <p className="text-sm text-foreground">
                      Perfecto, están en el perfil ideal. Te paso con Luciano para agendar una call de 30 min esta semana.
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">14:33 · IA</p>
                  </div>
                </div>
              </div>
              
              {/* Typing indicator */}
              <div className="pt-3 border-t border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  <span className="text-xs">Aurelia está escribiendo...</span>
                </div>
              </div>
            </div>
            
            {/* Stats floating cards */}
            <div className="absolute -left-4 top-1/4 bg-card border border-border rounded-xl p-3 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Zap className="h-4 w-4 text-green-400" />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">+45%</p>
                  <p className="text-xs text-muted-foreground">ventas en 90 días</p>
                </div>
              </div>
            </div>
            
            <div className="absolute -right-4 bottom-1/4 bg-card border border-border rounded-xl p-3 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">4h → 15min</p>
                  <p className="text-xs text-muted-foreground">tiempo de respuesta</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
