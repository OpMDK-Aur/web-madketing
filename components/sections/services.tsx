"use client"

import { useState } from "react"
import { Megaphone, GraduationCap, Cog, Users, Bot, ChevronDown, Sparkles, FileText, Search, Phone, Settings, BarChart3, Brain, Puzzle } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Megaphone,
    title: "Generación de Demanda",
    description: "Llenamos tu pipeline con prospectos calificados listos para comprar",
    gradient: "from-primary/20 to-primary/5",
    subservices: [
      {
        icon: Sparkles,
        name: "Ads",
        description: "Campañas de paid media en Google, Meta y LinkedIn optimizadas para generar leads de alta intención"
      },
      {
        icon: FileText,
        name: "Contenido & UGC",
        description: "Estrategia de contenido y user-generated content que posiciona tu marca y genera confianza"
      },
      {
        icon: Search,
        name: "SEO | GEO",
        description: "Posicionamiento orgánico en buscadores tradicionales y optimización para AI (Generative Engine Optimization)"
      },
      {
        icon: Phone,
        name: "SDR Salientes",
        description: "Equipo de prospección outbound que agenda reuniones calificadas para tu equipo de ventas"
      }
    ]
  },
  {
    icon: GraduationCap,
    title: "Consultoría & Formación",
    description: "Profesionalizamos la operación comercial de tu empresa",
    gradient: "from-accent/20 to-accent/5",
    subservices: [
      {
        icon: Settings,
        name: "Optimus",
        description: "Diagnóstico y optimización integral del proceso comercial para eliminar fugas de conversión"
      },
      {
        icon: BarChart3,
        name: "Revenue Operations",
        description: "Alineamos marketing, ventas y customer success bajo una sola estrategia de crecimiento"
      },
      {
        icon: Users,
        name: "Capacitación a Equipos de Venta",
        description: "Formación práctica para que tu equipo domine técnicas modernas de venta consultiva"
      }
    ]
  },
  {
    icon: Cog,
    title: "Tecnología",
    description: "Implementamos el stack tecnológico que tu equipo comercial necesita",
    gradient: "from-primary/20 to-accent/5",
    subservices: [
      {
        icon: Puzzle,
        name: "Integraciones",
        description: "Conectamos tu CRM, herramientas de marketing y sistemas internos para que los datos fluyan"
      },
      {
        icon: Brain,
        name: "AI Workflows & Agentes a Medida",
        description: "Automatizaciones inteligentes y agentes de AI personalizados para tu proceso comercial"
      },
      {
        icon: BarChart3,
        name: "BI",
        description: "Dashboards y reportes en tiempo real para que el gerente comercial tome decisiones con datos"
      }
    ]
  },
  {
    icon: Bot,
    title: "AI Sales",
    description: "AI + Humanos cerrando ventas juntos",
    gradient: "from-primary/10 via-accent/10 to-primary/10",
    badge: "Nuevo",
    subservices: [
      {
        icon: Bot,
        name: "Agentes de AI para Ventas",
        description: "AI que califica, hace seguimiento y agenda reuniones mientras tu equipo se enfoca en cerrar"
      },
      {
        icon: Users,
        name: "Supervisión Humana",
        description: "Tus vendedores supervisan y toman el control en los momentos clave del proceso"
      },
      {
        icon: Sparkles,
        name: "Modelo Híbrido",
        description: "La eficiencia de la AI combinada con la empatía y criterio humano para maximizar conversión"
      }
    ]
  }
]

export function ServicesSection() {
  const [expandedService, setExpandedService] = useState<number | null>(0)

  const toggleService = (index: number) => {
    setExpandedService(expandedService === index ? null : index)
  }

  return (
    <section id="servicios" className="py-24 sm:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header - MDK Style */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Servicios
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            PROFESIONALIZAMOS TU ÁREA COMERCIAL{" "}
            <span className="text-gradient-mdk">DE PUNTA A PUNTA</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Desde la generación de demanda hasta el cierre, optimizamos cada etapa para que tu equipo venda más con menos fricción
          </p>
        </div>

        {/* Services accordion */}
        <div className="space-y-4">
          {services.map((service, index) => (
            <div 
              key={index}
              className={cn(
                "rounded-2xl border border-border overflow-hidden transition-all duration-300",
                expandedService === index ? "bg-gradient-to-br " + service.gradient : "bg-background hover:border-primary/30"
              )}
            >
              {/* Service header - clickable */}
              <button
                onClick={() => toggleService(index)}
                className="w-full p-6 sm:p-8 flex items-center justify-between gap-4 text-left"
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  {/* Icon */}
                  <div className={cn(
                    "w-12 h-12 sm:w-14 sm:h-14 rounded-xl border flex items-center justify-center shrink-0 transition-colors",
                    expandedService === index 
                      ? "bg-primary/10 border-primary/30" 
                      : "bg-background border-border"
                  )}>
                    <service.icon className={cn(
                      "h-6 w-6 sm:h-7 sm:w-7",
                      expandedService === index ? "text-primary" : "text-muted-foreground"
                    )} />
                  </div>

                  {/* Title and description */}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className={cn(
                        "text-xl sm:text-2xl font-semibold transition-colors",
                        expandedService === index ? "text-foreground" : "text-foreground"
                      )}>
                        {service.title}
                      </h3>
                      {service.badge && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                          {service.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm sm:text-base text-muted-foreground mt-1 hidden sm:block">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Expand icon */}
                <ChevronDown className={cn(
                  "h-5 w-5 text-muted-foreground shrink-0 transition-transform duration-300",
                  expandedService === index && "rotate-180"
                )} />
              </button>

              {/* Expanded content - subservices */}
              <div className={cn(
                "grid transition-all duration-300 ease-in-out",
                expandedService === index 
                  ? "grid-rows-[1fr] opacity-100" 
                  : "grid-rows-[0fr] opacity-0"
              )}>
                <div className="overflow-hidden">
                  <div className="px-6 sm:px-8 pb-8">
                    {/* Mobile description */}
                    <p className="text-sm text-muted-foreground mb-6 sm:hidden">
                      {service.description}
                    </p>
                    
                    {/* Subservices grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {service.subservices.map((sub, subIndex) => (
                        <div 
                          key={subIndex}
                          className="p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-colors"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <sub.icon className="h-5 w-5 text-primary shrink-0" />
                            <h4 className="font-medium text-foreground">
                              {sub.name}
                            </h4>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {sub.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
