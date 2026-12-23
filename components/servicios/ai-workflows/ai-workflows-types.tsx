"use client"

import { useState } from "react"
import { Workflow, Bot, MessageSquare, BarChart3, Users, Mail, Calendar, Database, Sparkles, Check } from "lucide-react"

const solutionTypes = [
  {
    id: "workflows",
    icon: Workflow,
    title: "AI Workflows",
    description: "Automatizaciones inteligentes que conectan tus herramientas y ejecutan procesos sin intervención humana",
    useCases: [
      {
        title: "Lead Routing Inteligente",
        description: "Asigna leads automáticamente al vendedor correcto según territorio, industria o capacidad",
        tools: ["HubSpot", "Salesforce", "Slack"]
      },
      {
        title: "Seguimiento Automático",
        description: "Emails y tareas de follow-up que se crean solos según el comportamiento del lead",
        tools: ["Gmail", "CRM", "Calendar"]
      },
      {
        title: "Enriquecimiento de Datos",
        description: "Completa información de contactos y empresas automáticamente desde múltiples fuentes",
        tools: ["Clearbit", "LinkedIn", "Apollo"]
      },
      {
        title: "Reportes Automáticos",
        description: "Dashboards que se actualizan solos y alertas cuando las métricas salen del rango",
        tools: ["Looker", "Sheets", "Slack"]
      }
    ]
  },
  {
    id: "agents",
    icon: Bot,
    title: "Agentes de AI",
    description: "Asistentes virtuales que pueden tomar decisiones, responder consultas y ejecutar acciones complejas",
    useCases: [
      {
        title: "SDR Virtual",
        description: "Agente que califica leads, responde preguntas frecuentes y agenda reuniones 24/7",
        tools: ["WhatsApp", "Email", "CRM"]
      },
      {
        title: "Asistente de Propuestas",
        description: "Genera propuestas personalizadas basadas en las necesidades del cliente y tu catálogo",
        tools: ["Docs", "CRM", "Pricing"]
      },
      {
        title: "Coach de Ventas",
        description: "Analiza llamadas y da feedback en tiempo real sobre objeciones y técnicas",
        tools: ["Gong", "Zoom", "Slack"]
      },
      {
        title: "Research Assistant",
        description: "Investiga cuentas target, encuentra contactos clave y prepara briefs antes de llamadas",
        tools: ["LinkedIn", "Web", "CRM"]
      }
    ]
  },
  {
    id: "chatbots",
    icon: MessageSquare,
    title: "Chatbots Inteligentes",
    description: "Conversaciones naturales que califican, educan y convierten visitantes en leads calificados",
    useCases: [
      {
        title: "Calificación en Web",
        description: "Chatbot que hace las preguntas correctas y solo pasa leads calificados a ventas",
        tools: ["Website", "CRM", "Slack"]
      },
      {
        title: "Soporte Pre-Venta",
        description: "Responde preguntas de producto, pricing y disponibilidad sin intervención humana",
        tools: ["Website", "WhatsApp", "Docs"]
      },
      {
        title: "Booking Assistant",
        description: "Agenda demos y reuniones encontrando el mejor horario para ambas partes",
        tools: ["Calendly", "CRM", "Email"]
      },
      {
        title: "Onboarding Bot",
        description: "Guía a nuevos clientes por el proceso de onboarding paso a paso",
        tools: ["App", "Email", "CRM"]
      }
    ]
  }
]

export function AIWorkflowsTypes() {
  const [activeType, setActiveType] = useState("workflows")
  
  const currentType = solutionTypes.find(t => t.id === activeType)

  return (
    <section id="tipos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Soluciones
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            TRES FORMAS DE{" "}
            <span className="text-gradient-mdk">AUTOMATIZAR TU OPERACIÓN</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cada negocio es diferente. Diseñamos la solución que mejor se adapta a tu proceso comercial
          </p>
        </div>

        {/* Type selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {solutionTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-full border transition-all ${
                activeType === type.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              <type.icon className="h-5 w-5" />
              <span className="font-medium">{type.title}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        {currentType && (
          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
                <currentType.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{currentType.title}</h3>
              <p className="text-muted-foreground max-w-xl mx-auto">{currentType.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {currentType.useCases.map((useCase, index) => (
                <div 
                  key={index}
                  className="bg-secondary/50 rounded-xl p-6 hover:bg-secondary/70 transition-colors"
                >
                  <h4 className="text-lg font-semibold text-foreground mb-2">{useCase.title}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{useCase.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {useCase.tools.map((tool, i) => (
                      <span 
                        key={i}
                        className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Integration logos hint */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">Integramos con las herramientas que ya usás</p>
          <div className="flex flex-wrap justify-center gap-8 opacity-60">
            <span className="text-sm font-medium">HubSpot</span>
            <span className="text-sm font-medium">Salesforce</span>
            <span className="text-sm font-medium">Pipedrive</span>
            <span className="text-sm font-medium">Slack</span>
            <span className="text-sm font-medium">Google Workspace</span>
            <span className="text-sm font-medium">WhatsApp</span>
            <span className="text-sm font-medium">Zapier</span>
            <span className="text-sm font-medium">Make</span>
          </div>
        </div>
      </div>
    </section>
  )
}
