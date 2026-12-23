"use client"

import { useState } from "react"
import { Settings, Database, GitBranch, BarChart3, ChevronRight } from "lucide-react"

const pillars = [
  {
    id: "procesos",
    icon: GitBranch,
    title: "Procesos",
    subtitle: "Flujos que escalan",
    description: "Diseñamos y documentamos cada etapa del customer journey. Desde el primer contacto hasta la renovación, cada handoff está definido y automatizado.",
    items: [
      "Mapeo del funnel completo",
      "Definición de etapas y criterios de avance",
      "SLAs entre marketing, ventas y CS",
      "Playbooks de cada proceso crítico"
    ],
    color: "primary"
  },
  {
    id: "tecnologia",
    icon: Settings,
    title: "Tecnología",
    subtitle: "Stack integrado",
    description: "Auditamos tu stack actual, eliminamos redundancias e integramos todo para que los datos fluyan automáticamente entre herramientas.",
    items: [
      "Auditoría del stack tecnológico",
      "Selección e implementación de herramientas",
      "Integraciones nativas y custom",
      "Automatización de workflows"
    ],
    color: "accent"
  },
  {
    id: "datos",
    icon: Database,
    title: "Datos",
    subtitle: "Una fuente de verdad",
    description: "Unificamos tus datos en un modelo consistente. Cada métrica tiene una definición clara y todos miran los mismos números.",
    items: [
      "Data model unificado",
      "Limpieza y estandarización",
      "Gobernanza de datos",
      "Single source of truth"
    ],
    color: "tertiary"
  },
  {
    id: "insights",
    icon: BarChart3,
    title: "Insights",
    subtitle: "Decisiones con data",
    description: "Construimos dashboards accionables que responden las preguntas que importan. No vanity metrics, sino indicadores que mueven la aguja.",
    items: [
      "Dashboards ejecutivos",
      "Reportes automatizados",
      "Forecasting de revenue",
      "Alertas proactivas"
    ],
    color: "primary"
  }
]

const colorMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary border-primary/30",
  accent: "bg-accent/10 text-accent border-accent/30",
  tertiary: "bg-[#FFBC80]/10 text-[#FFBC80] border-[#FFBC80]/30"
}

const activeColorMap: Record<string, string> = {
  primary: "bg-primary text-primary-foreground",
  accent: "bg-accent text-white",
  tertiary: "bg-[#FFBC80] text-background"
}

export function RevOpsPillars() {
  const [activePillar, setActivePillar] = useState(pillars[0])

  return (
    <section id="pilares" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Metodología
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            LOS 4 PILARES DE{" "}
            <span className="text-gradient-mdk">REVENUE OPERATIONS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un framework probado para alinear tu operación comercial y maximizar el revenue
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Pillar selector */}
          <div className="lg:col-span-4 space-y-3">
            {pillars.map((pillar) => (
              <button
                key={pillar.id}
                onClick={() => setActivePillar(pillar)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  activePillar.id === pillar.id
                    ? "bg-card border-primary"
                    : "bg-card/50 border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    activePillar.id === pillar.id 
                      ? activeColorMap[pillar.color]
                      : colorMap[pillar.color]
                  }`}>
                    <pillar.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{pillar.title}</h3>
                    <p className="text-sm text-muted-foreground">{pillar.subtitle}</p>
                  </div>
                  <ChevronRight className={`h-5 w-5 text-muted-foreground transition-transform ${
                    activePillar.id === pillar.id ? "rotate-90 text-primary" : ""
                  }`} />
                </div>
              </button>
            ))}
          </div>

          {/* Pillar detail */}
          <div className="lg:col-span-8">
            <div className="bg-card border border-border rounded-2xl p-8 h-full">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-6 ${colorMap[activePillar.color]}`}>
                <activePillar.icon className="h-4 w-4" />
                {activePillar.title}
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-4">
                {activePillar.subtitle}
              </h3>

              <p className="text-muted-foreground mb-8 leading-relaxed">
                {activePillar.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {activePillar.items.map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-lg bg-background border border-border"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${activeColorMap[activePillar.color]}`}>
                      {index + 1}
                    </div>
                    <span className="text-sm text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
