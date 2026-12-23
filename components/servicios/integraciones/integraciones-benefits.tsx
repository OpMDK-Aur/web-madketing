"use client"

import { Badge } from "@/components/ui/badge"
import { Clock, TrendingUp, Shield, Zap, Eye, Users } from "lucide-react"

export function IntegracionesBenefits() {
  const benefits = [
    {
      icon: Clock,
      title: "Ahorro de tiempo masivo",
      description: "Tu equipo deja de ser el middleware. Las horas de copy-paste se convierten en trabajo estratégico.",
      metric: "-80%",
      metricLabel: "tareas manuales"
    },
    {
      icon: Shield,
      title: "Datos confiables",
      description: "Una única fuente de verdad. Sin duplicados, sin inconsistencias, sin datos que no cuadran.",
      metric: "99.9%",
      metricLabel: "precisión de datos"
    },
    {
      icon: Zap,
      title: "Velocidad de respuesta",
      description: "Los leads se contactan en minutos, no en horas. Las oportunidades no se enfrían.",
      metric: "<5min",
      metricLabel: "tiempo de respuesta"
    },
    {
      icon: Eye,
      title: "Visibilidad total",
      description: "Dashboards en tiempo real que muestran el estado real del negocio, no datos de la semana pasada.",
      metric: "Real-time",
      metricLabel: "actualización"
    },
    {
      icon: TrendingUp,
      title: "Escalabilidad",
      description: "Los procesos que automatizamos hoy funcionan igual con 10 o con 1000 leads por día.",
      metric: "10x",
      metricLabel: "capacidad de escala"
    },
    {
      icon: Users,
      title: "Equipos alineados",
      description: "Marketing, ventas y operaciones trabajan con la misma información. Se acabaron los silos.",
      metric: "100%",
      metricLabel: "sincronización"
    },
  ]

  return (
    <section className="py-20 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            RESULTADOS
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-foreground mb-4 uppercase">
            QUÉ LOGRÁS CON{" "}
            <span className="text-gradient-mdk">SISTEMAS INTEGRADOS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No es solo "conectar herramientas". Es transformar cómo opera tu equipo comercial.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{benefit.metric}</div>
                  <div className="text-xs text-muted-foreground">{benefit.metricLabel}</div>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
