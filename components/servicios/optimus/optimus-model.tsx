"use client"

import { useState } from "react"
import { Target, Eye, Settings, Compass, Award, LineChart, Users, Workflow, Briefcase, Cpu, GraduationCap, Trophy, CheckCircle2 } from "lucide-react"

const layers = [
  {
    id: "strategic",
    name: "Capa Estratégica",
    subtitle: "Define hacia dónde debe ir el sistema comercial",
    question: "¿Qué queremos vender, a quién y cómo vamos a competir?",
    icon: Target,
    color: "primary",
    components: [
      {
        title: "Estrategia Comercial",
        icon: Compass,
        description: "Define el enfoque competitivo del negocio",
        items: ["Segmentos prioritarios", "Mercados a desarrollar", "Canales a utilizar", "Clientes estratégicos"]
      },
      {
        title: "Propuesta de Valor",
        icon: Award,
        description: "¿Por qué un cliente debería elegirnos a nosotros y no a la competencia?",
        items: ["Diferenciación clara", "Beneficios vs. precio", "Argumentos de venta", "Posicionamiento"]
      },
      {
        title: "Pronóstico y Planificación",
        icon: LineChart,
        description: "Donde la estrategia se transforma en un plan medible",
        items: ["Forecast de ventas", "Objetivos comerciales", "Planes de acción", "KPIs estratégicos"]
      }
    ]
  },
  {
    id: "structural",
    name: "Capa Estructural",
    subtitle: "La cadena de valor del sistema comercial",
    question: "¿Cómo construimos la gobernabilidad del área comercial?",
    icon: Eye,
    color: "accent",
    components: [
      {
        title: "Generación de Oportunidades (SMI)",
        icon: Users,
        description: "Integración de Sales & Marketing para flujo constante de leads",
        items: ["Generación desde marketing", "Calificación de leads", "Transfer a ventas", "Prospección outbound"]
      },
      {
        title: "Estructura Comercial",
        icon: Briefcase,
        description: "Cómo se organiza el equipo de ventas",
        items: ["Territorios", "Cuentas", "Roles comerciales", "Especialización"]
      },
      {
        title: "Proceso Comercial",
        icon: Workflow,
        description: "El corazón operativo del sistema - proceso repetible",
        items: ["Etapas de venta", "Criterios de avance", "Prácticas esperadas", "Seguimiento de embudo"]
      },
      {
        title: "Gestión de Cuentas",
        icon: Target,
        description: "Diferenciación por valor de cliente",
        items: ["Cuentas estratégicas", "Clientes recurrentes", "Alto potencial", "Priorización de esfuerzo"]
      }
    ]
  },
  {
    id: "infrastructure",
    name: "Infraestructura",
    subtitle: "Lo que permite que todo el sistema funcione",
    question: "¿Qué necesitamos para que el sistema opere correctamente?",
    icon: Settings,
    color: "tertiary",
    components: [
      {
        title: "Infraestructura Tecnológica",
        icon: Cpu,
        description: "Herramientas para observar el sistema comercial",
        items: ["CRM", "Automatización", "Analítica de ventas", "Inteligencia artificial"]
      },
      {
        title: "Infraestructura de Habilidades",
        icon: GraduationCap,
        description: "Sales Enablement - capacidades del equipo",
        items: ["Conocimientos comerciales", "Prospección", "Negociación", "Gestión de cuentas"]
      },
      {
        title: "Sistema de Incentivos",
        icon: Trophy,
        description: "Alineación de comportamiento con objetivos",
        items: ["Objetivos claros", "Compensaciones", "Variables de desempeño", "Reconocimiento"]
      }
    ]
  }
]

export function OptimusModel() {
  const [activeLayer, setActiveLayer] = useState("strategic")
  
  const currentLayer = layers.find(l => l.id === activeLayer)
  
  const getColorClasses = (color: string, type: "bg" | "border" | "text") => {
    const colors: Record<string, Record<string, string>> = {
      primary: { bg: "bg-primary/10", border: "border-primary/30", text: "text-primary" },
      accent: { bg: "bg-accent/10", border: "border-accent/30", text: "text-accent" },
      tertiary: { bg: "bg-[#FFBC80]/10", border: "border-[#FFBC80]/30", text: "text-[#FFBC80]" }
    }
    return colors[color]?.[type] || ""
  }

  return (
    <section id="modelo" className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">El Modelo</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase mt-4 mb-6 text-balance">
            OPTIMUS-SMI:{" "}
            <span className="text-gradient-mdk">3 CAPAS INTEGRADAS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            El modelo organiza la gestión comercial en tres capas que trabajan de manera integrada. 
            Cuando están alineadas, el área comercial funciona como un sistema previsible.
          </p>
        </div>

        {/* Layer selector tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {layers.map((layer) => (
            <button
              key={layer.id}
              onClick={() => setActiveLayer(layer.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full border transition-all ${
                activeLayer === layer.id
                  ? `${getColorClasses(layer.color, "bg")} ${getColorClasses(layer.color, "border")} ${getColorClasses(layer.color, "text")}`
                  : "border-border text-muted-foreground hover:border-foreground/30"
              }`}
            >
              <layer.icon className="w-4 h-4" />
              <span className="font-medium text-sm">{layer.name}</span>
            </button>
          ))}
        </div>

        {/* Active layer content */}
        {currentLayer && (
          <div className="max-w-5xl mx-auto">
            {/* Layer header */}
            <div className={`${getColorClasses(currentLayer.color, "bg")} ${getColorClasses(currentLayer.color, "border")} border rounded-2xl p-6 mb-8`}>
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${getColorClasses(currentLayer.color, "bg")} rounded-xl flex items-center justify-center`}>
                  <currentLayer.icon className={`w-6 h-6 ${getColorClasses(currentLayer.color, "text")}`} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-1">{currentLayer.name}</h3>
                  <p className="text-muted-foreground mb-3">{currentLayer.subtitle}</p>
                  <p className={`${getColorClasses(currentLayer.color, "text")} font-medium`}>
                    {currentLayer.question}
                  </p>
                </div>
              </div>
            </div>

            {/* Components grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {currentLayer.components.map((component, index) => (
                <div 
                  key={index}
                  className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-10 h-10 ${getColorClasses(currentLayer.color, "bg")} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <component.icon className={`w-5 h-5 ${getColorClasses(currentLayer.color, "text")}`} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{component.title}</h4>
                      <p className="text-sm text-muted-foreground">{component.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {component.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className={`w-4 h-4 ${getColorClasses(currentLayer.color, "text")} flex-shrink-0`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
