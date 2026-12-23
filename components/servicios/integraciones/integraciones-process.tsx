"use client"

import { Badge } from "@/components/ui/badge"
import { Search, PenTool, Code, TestTube, Rocket, HeartHandshake } from "lucide-react"

export function IntegracionesProcess() {
  const steps = [
    {
      step: "01",
      icon: Search,
      title: "Auditoría del Stack",
      duration: "Semana 1",
      description: "Mapeamos todas las herramientas que usás, cómo fluyen los datos hoy y dónde están las fricciones.",
      deliverables: ["Mapa de sistemas actual", "Diagnóstico de gaps", "Oportunidades de automatización"]
    },
    {
      step: "02",
      icon: PenTool,
      title: "Diseño de Arquitectura",
      duration: "Semana 1-2",
      description: "Diseñamos cómo deben conectarse los sistemas, qué datos fluyen y en qué dirección.",
      deliverables: ["Arquitectura de integración", "Flujos de datos", "Triggers y acciones"]
    },
    {
      step: "03",
      icon: Code,
      title: "Desarrollo e Implementación",
      duration: "Semanas 2-4",
      description: "Construimos las integraciones usando las mejores herramientas para cada caso (nativas, iPaaS o custom).",
      deliverables: ["Integraciones configuradas", "Mapeo de campos", "Transformación de datos"]
    },
    {
      step: "04",
      icon: TestTube,
      title: "Testing y QA",
      duration: "Semana 4",
      description: "Probamos cada flujo con casos reales. Verificamos que los datos lleguen correctos y completos.",
      deliverables: ["Tests de flujo completo", "Validación de datos", "Manejo de errores"]
    },
    {
      step: "05",
      icon: Rocket,
      title: "Go-Live y Capacitación",
      duration: "Semana 5",
      description: "Activamos las integraciones en producción y capacitamos a tu equipo sobre el nuevo flujo.",
      deliverables: ["Integraciones en producción", "Documentación", "Capacitación al equipo"]
    },
    {
      step: "06",
      icon: HeartHandshake,
      title: "Soporte y Optimización",
      duration: "Ongoing",
      description: "Monitoreamos las integraciones, resolvemos errores y optimizamos basados en el uso real.",
      deliverables: ["Monitoreo proactivo", "Alertas de errores", "Mejoras continuas"]
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            METODOLOGÍA
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-foreground mb-4 uppercase">
            CÓMO{" "}
            <span className="text-gradient-mdk">TRABAJAMOS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un proceso probado para integrar sistemas sin romper lo que ya funciona
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all group"
            >
              {/* Step number */}
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-mdk flex items-center justify-center">
                <span className="text-xs font-bold text-white">{step.step}</span>
              </div>
              
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              
              {/* Content */}
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
              </div>
              
              <Badge variant="secondary" className="mb-3 text-xs">
                {step.duration}
              </Badge>
              
              <p className="text-sm text-muted-foreground mb-4">
                {step.description}
              </p>
              
              {/* Deliverables */}
              <div className="space-y-1">
                {step.deliverables.map((deliverable, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {deliverable}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
