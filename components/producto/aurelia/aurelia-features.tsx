"use client"

import { useState } from "react"
import { MessageSquare, Settings, Eye, Power } from "lucide-react"

const features = [
  {
    id: "panel",
    icon: MessageSquare,
    title: "Panel de Conversaciones",
    description: "Ve todas las conversaciones en tiempo real. Apagá la IA y respondé vos con un click.",
    visual: "conversations"
  },
  {
    id: "editor",
    icon: Settings,
    title: "Editor de Agentes",
    description: "Editá las instrucciones de tu agente y probalo antes de activar los cambios.",
    visual: "editor"
  }
]

export function AureliaFeatures() {
  const [activeFeature, setActiveFeature] = useState("panel")
  
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 uppercase">
            VOS TENÉS EL CONTROL,{" "}
            <span className="text-gradient-mdk">SIEMPRE</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            No es una caja negra. Ves cada conversación y podés intervenir cuando quieras.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left: Feature selector */}
          <div className="space-y-4">
            {features.map((feature) => (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(feature.id)}
                className={`w-full text-left p-6 rounded-xl border transition-all ${
                  activeFeature === feature.id
                    ? "bg-card border-primary"
                    : "bg-card/50 border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    activeFeature === feature.id
                      ? "bg-gradient-mdk"
                      : "bg-secondary"
                  }`}>
                    <feature.icon className={`h-6 w-6 ${
                      activeFeature === feature.id ? "text-white" : "text-muted-foreground"
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          
          {/* Right: Visual mockup */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            {activeFeature === "panel" ? (
              <div className="p-6">
                {/* Panel header */}
                <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                  <h4 className="font-semibold text-foreground">Conversaciones</h4>
                  <div className="flex items-center gap-2 text-sm text-green-400">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    IA Activa
                  </div>
                </div>
                
                {/* Conversation list */}
                <div className="space-y-3">
                  {[
                    { name: "Juan Pérez", message: "Quiero info sobre precios", time: "Hace 2 min", status: "hot" },
                    { name: "María García", message: "¿Tienen para empresas?", time: "Hace 15 min", status: "warm" },
                    { name: "Carlos López", message: "Gracias, lo pienso", time: "Hace 1 hora", status: "cold" },
                  ].map((conv, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                        {conv.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-foreground truncate">{conv.name}</p>
                          <div className={`w-2 h-2 rounded-full ${
                            conv.status === "hot" ? "bg-red-500" :
                            conv.status === "warm" ? "bg-yellow-500" : "bg-blue-500"
                          }`} />
                        </div>
                        <p className="text-sm text-muted-foreground truncate">{conv.message}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{conv.time}</span>
                    </div>
                  ))}
                </div>
                
                {/* Take over button */}
                <div className="mt-4 pt-4 border-t border-border">
                  <button className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition-colors">
                    <Power className="h-4 w-4" />
                    Tomar control de la conversación
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6">
                {/* Editor header */}
                <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                  <h4 className="font-semibold text-foreground">Editor de Agente</h4>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 text-sm rounded-lg bg-secondary text-muted-foreground">
                      Probar
                    </button>
                    <button className="px-3 py-1 text-sm rounded-lg bg-primary text-primary-foreground">
                      Guardar
                    </button>
                  </div>
                </div>
                
                {/* Editor content */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Nombre del agente</label>
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border text-foreground">
                      Aurelia - Asistente de Ventas
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Instrucciones</label>
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border text-foreground text-sm h-32 overflow-hidden">
                      <p>Sos Aurelia, asistente de ventas de MDK.</p>
                      <p className="mt-2">Tu objetivo es:</p>
                      <p>1. Saludar amablemente</p>
                      <p>2. Calificar al lead (empresa, vendedores)</p>
                      <p>3. Si califica, agendar reunión...</p>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">Tono</label>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 text-sm rounded-full bg-primary/20 text-primary">Amigable</span>
                      <span className="px-3 py-1 text-sm rounded-full bg-secondary text-muted-foreground">Profesional</span>
                      <span className="px-3 py-1 text-sm rounded-full bg-secondary text-muted-foreground">Formal</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
