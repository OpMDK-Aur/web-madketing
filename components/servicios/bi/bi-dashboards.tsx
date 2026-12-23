"use client"

import { useState } from "react"
import { Target, Users, TrendingUp, Megaphone, CheckCircle2 } from "lucide-react"

const dashboards = [
  {
    id: "pipeline",
    icon: Target,
    title: "Dashboard de Pipeline",
    description: "Visualizá todo tu embudo de ventas en tiempo real",
    features: [
      "Pipeline por etapa y vendedor",
      "Deals estancados y alertas",
      "Velocidad de cierre por segmento",
      "Conversión entre etapas"
    ],
    metrics: ["Pipeline total", "Win rate", "Ticket promedio", "Ciclo de venta"]
  },
  {
    id: "performance",
    icon: Users,
    title: "Dashboard de Performance",
    description: "Medí el rendimiento individual y del equipo",
    features: [
      "Ranking de vendedores",
      "Actividad diaria/semanal",
      "Cumplimiento de cuotas",
      "Comparativa histórica"
    ],
    metrics: ["Deals cerrados", "Revenue generado", "Actividades", "Conversión"]
  },
  {
    id: "forecast",
    icon: TrendingUp,
    title: "Dashboard de Forecast",
    description: "Proyectá tus ventas con precisión",
    features: [
      "Forecast ponderado por probabilidad",
      "Proyección vs objetivo",
      "Tendencias mensuales",
      "Escenarios optimista/pesimista"
    ],
    metrics: ["Forecast mensual", "Gap vs objetivo", "Probabilidad", "Tendencia"]
  },
  {
    id: "marketing",
    icon: Megaphone,
    title: "Dashboard de Marketing",
    description: "Conectá marketing con revenue real",
    features: [
      "Leads por fuente y campaña",
      "Costo por lead calificado",
      "Atribución de revenue",
      "ROI por canal"
    ],
    metrics: ["MQLs", "SQLs", "CPL", "ROI marketing"]
  }
]

export function BiDashboards() {
  const [activeTab, setActiveTab] = useState("pipeline")
  const activeDashboard = dashboards.find(d => d.id === activeTab)!

  return (
    <section id="dashboards" className="py-20">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Dashboards
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            REPORTES QUE{" "}
            <span className="text-gradient-mdk">REALMENTE USÁS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dashboards diseñados para responder las preguntas que te hacés todos los días sobre tu operación comercial
          </p>
        </div>

        {/* Tab navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {dashboards.map((dashboard) => (
            <button
              key={dashboard.id}
              onClick={() => setActiveTab(dashboard.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${
                activeTab === dashboard.id
                  ? "bg-gradient-mdk text-white"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <dashboard.icon className="h-4 w-4" />
              {dashboard.title.replace("Dashboard de ", "")}
            </button>
          ))}
        </div>

        {/* Active dashboard content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-mdk flex items-center justify-center">
                <activeDashboard.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">{activeDashboard.title}</h3>
            </div>
            
            <p className="text-lg text-muted-foreground mb-8">
              {activeDashboard.description}
            </p>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {activeDashboard.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* Key metrics */}
            <div className="bg-secondary/50 rounded-xl p-6">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
                Métricas clave incluidas
              </p>
              <div className="flex flex-wrap gap-2">
                {activeDashboard.metrics.map((metric, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Visual mockup */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-semibold text-foreground">{activeDashboard.title}</h4>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs text-muted-foreground">Actualizado ahora</span>
              </div>
            </div>

            {/* Dynamic chart based on dashboard type */}
            {activeTab === "pipeline" && (
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-3">
                  {["$2.4M", "34%", "$45K", "28 días"].map((val, i) => (
                    <div key={i} className="bg-secondary/50 rounded-lg p-3 text-center">
                      <p className="text-lg font-bold text-foreground">{val}</p>
                      <p className="text-xs text-muted-foreground">
                        {["Pipeline", "Win rate", "Ticket", "Ciclo"][i]}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="h-48 bg-secondary/30 rounded-lg flex items-end justify-around p-4">
                  {[65, 45, 30, 15, 8].map((h, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <div 
                        className="w-12 bg-gradient-mdk rounded-t"
                        style={{ height: `${h * 2}px` }}
                      />
                      <span className="text-xs text-muted-foreground">
                        {["Pros.", "Calif.", "Prop.", "Neg.", "Cerr."][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "performance" && (
              <div className="space-y-4">
                <div className="space-y-3">
                  {[
                    { name: "María García", value: 125, target: 100 },
                    { name: "Carlos Rodríguez", value: 98, target: 100 },
                    { name: "Ana López", value: 87, target: 100 },
                    { name: "Juan Martínez", value: 72, target: 100 },
                  ].map((rep, i) => (
                    <div key={i} className="bg-secondary/50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">{rep.name}</span>
                        <span className={`text-sm font-bold ${rep.value >= rep.target ? "text-green-500" : "text-accent"}`}>
                          {rep.value}%
                        </span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${rep.value >= rep.target ? "bg-green-500" : "bg-gradient-mdk"}`}
                          style={{ width: `${Math.min(rep.value, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "forecast" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <p className="text-sm text-muted-foreground mb-1">Forecast Q4</p>
                    <p className="text-2xl font-bold text-foreground">$1.2M</p>
                    <p className="text-xs text-green-500">+15% vs objetivo</p>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <p className="text-sm text-muted-foreground mb-1">Probabilidad</p>
                    <p className="text-2xl font-bold text-foreground">78%</p>
                    <p className="text-xs text-muted-foreground">ponderado</p>
                  </div>
                </div>
                <div className="h-40 bg-secondary/30 rounded-lg p-4 flex items-end">
                  <div className="w-full flex items-end justify-between gap-2">
                    {[40, 55, 70, 85, 78, 92].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div 
                          className="w-full bg-gradient-mdk rounded-t opacity-80"
                          style={{ height: `${h}px` }}
                        />
                        <span className="text-xs text-muted-foreground">
                          {["Jul", "Ago", "Sep", "Oct", "Nov", "Dic"][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "marketing" && (
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-3">
                  {["1,234", "456", "$28", "340%"].map((val, i) => (
                    <div key={i} className="bg-secondary/50 rounded-lg p-3 text-center">
                      <p className="text-lg font-bold text-foreground">{val}</p>
                      <p className="text-xs text-muted-foreground">
                        {["MQLs", "SQLs", "CPL", "ROI"][i]}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {[
                    { source: "Google Ads", leads: 45, revenue: "$180K" },
                    { source: "LinkedIn", leads: 32, revenue: "$120K" },
                    { source: "Orgánico", leads: 28, revenue: "$95K" },
                    { source: "Referidos", leads: 18, revenue: "$85K" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between bg-secondary/50 rounded-lg p-3">
                      <span className="text-sm font-medium text-foreground">{item.source}</span>
                      <div className="text-right">
                        <span className="text-sm font-bold text-foreground">{item.revenue}</span>
                        <span className="text-xs text-muted-foreground ml-2">({item.leads} leads)</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
