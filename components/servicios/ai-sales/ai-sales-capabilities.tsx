"use client"

import { useState } from "react"
import { Phone, MessageSquare, Mail, Headphones, Bot, Brain, Zap, Clock, Globe, CheckCircle2 } from "lucide-react"

const capabilities = [
  {
    id: "voz",
    icon: Phone,
    title: "Llamadas de Voz AI",
    description: "Agentes que hablan, escuchan y responden naturalmente",
    features: [
      "Voces naturales en español neutro y regional",
      "Comprensión de contexto y objeciones",
      "Adaptación en tiempo real al tono del prospecto",
      "Transferencia instantánea a humano cuando es necesario",
      "Grabación y transcripción automática"
    ],
    metric: "500+ llamadas/día por agente"
  },
  {
    id: "whatsapp",
    icon: MessageSquare,
    title: "WhatsApp Business AI",
    description: "Conversaciones fluidas por el canal preferido",
    features: [
      "Respuestas inmediatas 24/7",
      "Envío de documentos, imágenes y audios",
      "Seguimiento de conversaciones multi-hilo",
      "Integración con catálogos y pagos",
      "Escalamiento inteligente a humanos"
    ],
    metric: "Respuesta en <30 segundos"
  },
  {
    id: "email",
    icon: Mail,
    title: "Email Sequences AI",
    description: "Campañas personalizadas que generan respuestas",
    features: [
      "Personalización profunda por prospecto",
      "Secuencias adaptativas según comportamiento",
      "A/B testing automático de subject lines",
      "Detección de intención de compra",
      "Follow-up inteligente sin ser spam"
    ],
    metric: "35% open rate promedio"
  },
  {
    id: "inbound",
    icon: Headphones,
    title: "Atención Inbound AI",
    description: "Recepción de llamadas y consultas sin espera",
    features: [
      "Cero tiempo de espera para el cliente",
      "Resolución de consultas frecuentes",
      "Calificación y ruteo inteligente",
      "Agendamiento automático de citas",
      "Integración con CRM en tiempo real"
    ],
    metric: "94% satisfacción del cliente"
  },
  {
    id: "multicanal",
    icon: Globe,
    title: "Orquestación Multi-canal",
    description: "Experiencia unificada en todos los touchpoints",
    features: [
      "Vista 360° de cada contacto",
      "Continuidad entre canales",
      "Priorización inteligente de leads",
      "Sincronización con tu CRM",
      "Dashboards unificados"
    ],
    metric: "100% trazabilidad"
  },
  {
    id: "learning",
    icon: Brain,
    title: "Mejora Continua",
    description: "El sistema aprende y mejora cada día",
    features: [
      "Análisis de conversaciones exitosas",
      "Optimización automática de scripts",
      "Identificación de nuevas objeciones",
      "Sugerencias para el equipo humano",
      "Reporting de tendencias"
    ],
    metric: "+5% efectividad mensual"
  }
]

export function AISalesCapabilities() {
  const [activeCapability, setActiveCapability] = useState(capabilities[0])

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Capacidades
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            TODO LO QUE PUEDEN HACER{" "}
            <span className="text-gradient-mdk">LOS AGENTES AI</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comunicación multicanal operada por inteligencia artificial, supervisada por expertos
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Capability tabs */}
          <div className="space-y-2">
            {capabilities.map((cap) => (
              <button
                key={cap.id}
                onClick={() => setActiveCapability(cap)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all ${
                  activeCapability.id === cap.id
                    ? "bg-primary/10 border border-primary/30"
                    : "bg-card border border-border hover:border-primary/30"
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  activeCapability.id === cap.id ? "bg-gradient-mdk" : "bg-secondary"
                }`}>
                  <cap.icon className={`h-5 w-5 ${
                    activeCapability.id === cap.id ? "text-white" : "text-muted-foreground"
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium truncate ${
                    activeCapability.id === cap.id ? "text-primary" : "text-foreground"
                  }`}>
                    {cap.title}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">{cap.description}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Active capability details */}
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-mdk flex items-center justify-center">
                  <activeCapability.icon className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{activeCapability.title}</h3>
                  <p className="text-muted-foreground">{activeCapability.description}</p>
                </div>
              </div>
              <div className="hidden sm:block px-3 py-1 bg-primary/10 rounded-full">
                <span className="text-sm text-primary font-medium">{activeCapability.metric}</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              {activeCapability.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-secondary/50">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* Visual demo area */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10">
              <div className="flex items-center gap-2 mb-4">
                <Bot className="h-5 w-5 text-primary" />
                <span className="text-sm text-primary font-medium">Ejemplo en vivo</span>
              </div>
              
              {activeCapability.id === "voz" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-card">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground">"Hola Juan, soy Ana de MDK. ¿Tenés un minuto para contarte cómo ayudamos a empresas como la tuya a triplicar sus reuniones comerciales?"</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Zap className="h-3 w-3" />
                    <span>Voz natural con entonación adaptativa</span>
                  </div>
                </div>
              )}
              
              {activeCapability.id === "whatsapp" && (
                <div className="space-y-2 max-w-sm">
                  <div className="bg-emerald-500/10 rounded-lg rounded-tl-none p-3 self-start">
                    <p className="text-sm text-foreground">Hola! Vi que descargaste nuestra guía de prospección. ¿Te gustaría ver cómo aplicamos estas técnicas con AI?</p>
                    <p className="text-[10px] text-muted-foreground mt-1">10:32 AM</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>Respuesta automática en menos de 30 segundos</span>
                  </div>
                </div>
              )}
              
              {activeCapability.id === "email" && (
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-card border border-border">
                    <p className="text-xs text-muted-foreground mb-1">Asunto: Juan, vi que Acme está expandiendo en Latam</p>
                    <p className="text-sm text-foreground">Hola Juan, noté que Acme anunció su expansión a México. Ayudamos a empresas SaaS a escalar sus equipos comerciales en nuevos mercados usando AI...</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Zap className="h-3 w-3" />
                    <span>Personalización basada en datos públicos del prospecto</span>
                  </div>
                </div>
              )}
              
              {activeCapability.id === "inbound" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-card">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Headphones className="h-4 w-4 text-primary" />
                    </div>
                    <p className="text-sm text-foreground">"Gracias por llamar a MDK. Entiendo que querés información sobre nuestros AI Sales Pods. Te cuento en qué consiste y después agendamos una demo, ¿te parece?"</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>Atención inmediata sin tiempos de espera</span>
                  </div>
                </div>
              )}
              
              {activeCapability.id === "multicanal" && (
                <div className="grid grid-cols-4 gap-2">
                  {[Phone, MessageSquare, Mail, Headphones].map((Icon, i) => (
                    <div key={i} className="aspect-square rounded-lg bg-card border border-border flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                  ))}
                </div>
              )}
              
              {activeCapability.id === "learning" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 rounded bg-card">
                    <span className="text-xs text-muted-foreground">Script de apertura v12</span>
                    <span className="text-xs text-emerald-500">+8% conversión</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-card">
                    <span className="text-xs text-muted-foreground">Manejo objeción precio v7</span>
                    <span className="text-xs text-emerald-500">+12% efectividad</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                    <Brain className="h-3 w-3" />
                    <span>Optimización continua basada en resultados reales</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
