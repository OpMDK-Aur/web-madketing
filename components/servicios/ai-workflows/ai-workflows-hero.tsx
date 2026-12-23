"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Bot, Workflow, Zap, Clock, Brain, Sparkles } from "lucide-react"

export function AIWorkflowsHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Tecnología
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6 text-balance uppercase">
              AI QUE TRABAJA{" "}
              <span className="text-gradient-mdk">
                MIENTRAS VOS VENDÉS
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Automatizamos las tareas repetitivas que consumen el 60% del tiempo de tu equipo comercial. Workflows inteligentes y agentes de AI que trabajan 24/7 para que tus vendedores se enfoquen en cerrar.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gradient-mdk">-70%</div>
                <p className="text-sm text-muted-foreground">tareas manuales</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gradient-mdk">24/7</div>
                <p className="text-sm text-muted-foreground">operando</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gradient-mdk">+40%</div>
                <p className="text-sm text-muted-foreground">productividad</p>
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
                  Quiero automatizar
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
                  Ver casos de uso
                </a>
              </Button>
            </div>
          </div>

          {/* Visual - AI Workflow Diagram */}
          <div className="relative">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl">
              {/* Workflow visualization */}
              <div className="space-y-6">
                {/* Trigger */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Trigger: Nuevo lead en CRM</p>
                    <p className="text-xs text-muted-foreground">HubSpot, Salesforce, Pipedrive...</p>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>

                {/* Connection line */}
                <div className="ml-6 w-0.5 h-8 bg-gradient-to-b from-primary to-accent" />

                {/* AI Processing */}
                <div className="flex items-center gap-4 bg-secondary/50 rounded-xl p-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Brain className="h-6 w-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">AI Analiza y Enriquece</p>
                    <div className="flex gap-2 mt-1">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">Score</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent">Segmenta</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#FFBC80]/20 text-[#FFBC80]">Prioriza</span>
                    </div>
                  </div>
                </div>

                {/* Connection line */}
                <div className="ml-6 w-0.5 h-8 bg-gradient-to-b from-accent to-primary" />

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 bg-secondary/30 rounded-lg p-3">
                    <Workflow className="h-5 w-5 text-primary" />
                    <span className="text-sm text-foreground">Asigna vendedor</span>
                  </div>
                  <div className="flex items-center gap-3 bg-secondary/30 rounded-lg p-3">
                    <Bot className="h-5 w-5 text-accent" />
                    <span className="text-sm text-foreground">Envía email</span>
                  </div>
                  <div className="flex items-center gap-3 bg-secondary/30 rounded-lg p-3">
                    <Clock className="h-5 w-5 text-[#FFBC80]" />
                    <span className="text-sm text-foreground">Agenda follow-up</span>
                  </div>
                  <div className="flex items-center gap-3 bg-secondary/30 rounded-lg p-3">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <span className="text-sm text-foreground">Notifica Slack</span>
                  </div>
                </div>

                {/* Result */}
                <div className="flex items-center justify-center gap-2 pt-4 border-t border-border">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-sm text-muted-foreground">Lead procesado en 2.3 segundos</span>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-card border border-border rounded-lg px-3 py-2 shadow-lg">
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">AI Agent activo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
