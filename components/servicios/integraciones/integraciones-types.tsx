"use client"

import { Badge } from "@/components/ui/badge"
import { ArrowRight, Megaphone, Users, DollarSign, BarChart3, MessageSquare, FileText } from "lucide-react"

export function IntegracionesTypes() {
  const integrations = [
    {
      category: "Marketing + Ventas",
      icon: Megaphone,
      color: "from-blue-500 to-cyan-500",
      description: "Conectamos tus fuentes de leads con tu CRM para que no se pierda ninguna oportunidad",
      connections: [
        { from: "Meta Ads", to: "HubSpot / Salesforce", benefit: "Leads en CRM en tiempo real" },
        { from: "Google Ads", to: "CRM + Atribución", benefit: "Costo por lead y ROAS real" },
        { from: "LinkedIn Ads", to: "CRM + Enriquecimiento", benefit: "Datos de empresa automáticos" },
        { from: "Landing Pages", to: "CRM + WhatsApp", benefit: "Contacto inmediato al lead" },
      ]
    },
    {
      category: "CRM + Operaciones",
      icon: Users,
      color: "from-orange-500 to-red-500",
      description: "Sincronizamos tu CRM con las herramientas que usa tu equipo día a día",
      connections: [
        { from: "HubSpot", to: "WhatsApp Business", benefit: "Conversaciones en el CRM" },
        { from: "Salesforce", to: "Slack / Teams", benefit: "Notificaciones de deals" },
        { from: "CRM", to: "Calendly / Cal.com", benefit: "Reuniones auto-agendadas" },
        { from: "CRM", to: "Email corporativo", benefit: "Tracking de emails" },
      ]
    },
    {
      category: "Ventas + Finanzas",
      icon: DollarSign,
      color: "from-green-500 to-emerald-500",
      description: "Conectamos el cierre de ventas con facturación y cobranzas",
      connections: [
        { from: "CRM", to: "Facturador (AFIP)", benefit: "Facturación automática al cerrar" },
        { from: "CRM", to: "ERP / Contabilidad", benefit: "Sync de clientes y ventas" },
        { from: "Propuestas", to: "E-signature", benefit: "Contratos firmados en minutos" },
        { from: "Pagos", to: "CRM", benefit: "Estado de cobranza actualizado" },
      ]
    },
    {
      category: "Datos + Reporting",
      icon: BarChart3,
      color: "from-purple-500 to-pink-500",
      description: "Centralizamos toda la información para reportes y dashboards en tiempo real",
      connections: [
        { from: "Todas las fuentes", to: "Data Warehouse", benefit: "Single source of truth" },
        { from: "CRM + Ads + ERP", to: "Looker / Power BI", benefit: "Dashboards unificados" },
        { from: "Métricas", to: "Alertas automáticas", benefit: "Notificaciones de anomalías" },
        { from: "Pipeline", to: "Forecast automático", benefit: "Proyecciones precisas" },
      ]
    },
    {
      category: "Comunicación Omnicanal",
      icon: MessageSquare,
      color: "from-cyan-500 to-blue-500",
      description: "Unificamos todos los canales de comunicación en un solo lugar",
      connections: [
        { from: "WhatsApp", to: "CRM", benefit: "Historial completo del cliente" },
        { from: "Instagram DMs", to: "CRM + Tickets", benefit: "Leads sociales capturados" },
        { from: "Email", to: "CRM + Automatización", benefit: "Secuencias personalizadas" },
        { from: "Chatbot", to: "CRM + Calificación", benefit: "Leads pre-calificados 24/7" },
      ]
    },
    {
      category: "Documentos + Procesos",
      icon: FileText,
      color: "from-amber-500 to-orange-500",
      description: "Automatizamos la generación y gestión de documentos",
      connections: [
        { from: "CRM", to: "Generador de propuestas", benefit: "Propuestas en 1 click" },
        { from: "Formularios", to: "Google Drive / Dropbox", benefit: "Archivos organizados" },
        { from: "Contratos", to: "Workflow aprobación", benefit: "Proceso de firma ágil" },
        { from: "Onboarding", to: "Checklist automático", benefit: "Nada se pierde" },
      ]
    },
  ]

  return (
    <section id="integraciones" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            TIPOS DE INTEGRACIONES
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-foreground mb-4 uppercase">
            CONECTAMOS{" "}
            <span className="text-gradient-mdk">TODO TU STACK</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estas son las integraciones más comunes que implementamos. Si no ves la tuya, preguntanos.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {integrations.map((integration, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${integration.color} flex items-center justify-center`}>
                  <integration.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {integration.category}
                </h3>
              </div>
              
              <p className="text-sm text-muted-foreground mb-6">
                {integration.description}
              </p>
              
              {/* Connections */}
              <div className="space-y-3">
                {integration.connections.map((conn, connIndex) => (
                  <div 
                    key={connIndex}
                    className="p-3 rounded-lg bg-muted/50 group-hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-2 text-sm mb-1">
                      <span className="font-medium text-foreground">{conn.from}</span>
                      <ArrowRight className="h-3 w-3 text-primary" />
                      <span className="font-medium text-foreground">{conn.to}</span>
                    </div>
                    <div className="text-xs text-primary">
                      {conn.benefit}
                    </div>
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
