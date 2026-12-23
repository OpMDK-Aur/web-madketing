"use client"

import { Bot, Users, ArrowRight, Cpu, Brain, Settings, BarChart3, Headphones, MessageSquare } from "lucide-react"

export function AISalesHow() {
  return (
    <section id="como-funciona" className="py-20">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Arquitectura del Futuro
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            AGENTES AI OPERANDO,{" "}
            <span className="text-gradient-mdk">HUMANOS SUPERVISANDO</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Un nuevo modelo donde la inteligencia artificial ejecuta el trabajo operativo y los humanos se enfocan en lo que mejor hacen: pensar, mejorar y tomar decisiones estratégicas.
          </p>
        </div>

        {/* Main visual - Operation Center */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="relative bg-card border border-border rounded-2xl p-8 overflow-hidden">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: 'linear-gradient(rgba(255,107,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.3) 1px, transparent 1px)',
                backgroundSize: '30px 30px'
              }} />
            </div>

            <div className="relative grid lg:grid-cols-3 gap-8">
              {/* AI Operations Layer */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-mdk flex items-center justify-center">
                    <Cpu className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Capa de Operación AI</p>
                    <p className="text-xs text-primary">Ejecución automatizada 24/7</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { icon: Headphones, title: "Llamadas salientes", desc: "Prospección, seguimiento, reactivación", metric: "500+/día" },
                    { icon: MessageSquare, title: "Atención entrante", desc: "Consultas, soporte, calificación", metric: "Instant" },
                    { icon: Bot, title: "Multi-canal", desc: "Voz, WhatsApp, email, chat", metric: "Unificado" },
                    { icon: BarChart3, title: "Reporting automático", desc: "Métricas en tiempo real", metric: "Live" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-foreground">{item.title}</p>
                          <span className="text-xs text-primary font-medium">{item.metric}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI Agents visualization */}
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Agentes AI Activos</p>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i} className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center relative group hover:border-primary/50 transition-all">
                        <Bot className="h-5 w-5 text-primary" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">Capacidad: escalable según demanda</p>
                </div>
              </div>

              {/* Human Supervision Layer */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Capa de Supervisión Humana</p>
                    <p className="text-xs text-accent">Optimización continua</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { icon: Brain, title: "Entrenar y mejorar", desc: "Optimizar respuestas, scripts y flujos" },
                    { icon: Settings, title: "Configurar campañas", desc: "Definir ICP, mensajes, objetivos" },
                    { icon: BarChart3, title: "Analizar resultados", desc: "Identificar oportunidades de mejora" },
                    { icon: Users, title: "Cerrar deals complejos", desc: "Intervenir en negociaciones clave" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-accent/5 border border-accent/20">
                      <item.icon className="h-4 w-4 text-accent mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Human team */}
                <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Equipo de Supervisión</p>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {['SM', 'JR', 'ML'].map((initials, i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-accent/30 border-2 border-card flex items-center justify-center">
                          <span className="text-xs font-medium text-accent">{initials}</span>
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">Especialistas MDK dedicados</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Flow diagram */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="flex-1 bg-primary/10 border border-primary/30 rounded-xl p-6 text-center">
              <Cpu className="h-8 w-8 text-primary mx-auto mb-3" />
              <p className="font-semibold text-foreground mb-1">AI Ejecuta</p>
              <p className="text-sm text-muted-foreground">Miles de interacciones en paralelo</p>
            </div>
            
            <ArrowRight className="h-6 w-6 text-primary hidden md:block" />
            <div className="md:hidden h-6 w-px bg-primary/30" />
            
            <div className="flex-1 bg-accent/10 border border-accent/30 rounded-xl p-6 text-center">
              <Users className="h-8 w-8 text-accent mx-auto mb-3" />
              <p className="font-semibold text-foreground mb-1">Humanos Supervisan</p>
              <p className="text-sm text-muted-foreground">Optimizan y mejoran el sistema</p>
            </div>
            
            <ArrowRight className="h-6 w-6 text-primary hidden md:block" />
            <div className="md:hidden h-6 w-px bg-primary/30" />
            
            <div className="flex-1 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 text-center">
              <BarChart3 className="h-8 w-8 text-emerald-500 mx-auto mb-3" />
              <p className="font-semibold text-foreground mb-1">Resultados Escalan</p>
              <p className="text-sm text-muted-foreground">Más ventas, menor costo</p>
            </div>
          </div>
        </div>

        {/* Result statement */}
        <div className="mt-12 bg-gradient-mdk rounded-2xl p-8 text-center max-w-4xl mx-auto">
          <p className="text-white text-lg font-medium mb-2">
            El call center del 2050 ya existe. Y está disponible hoy.
          </p>
          <p className="text-white/80">
            Combinamos la potencia de agentes AI de última generación con la supervisión experta de nuestro equipo para escalar tu operación comercial sin límites.
          </p>
        </div>
      </div>
    </section>
  )
}
