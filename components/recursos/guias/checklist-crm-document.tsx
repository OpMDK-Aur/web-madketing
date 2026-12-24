"use client"

import { useState } from "react"
import { Check, Download, Printer, ChevronDown, ChevronUp, Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"

const checklistSections = [
  {
    id: 1,
    phase: "FASE 1",
    title: "Diagnóstico y Planificación",
    color: "bg-primary",
    items: [
      { id: 1, text: "Auditar el proceso comercial actual y documentar flujos existentes" },
      { id: 2, text: "Identificar los pain points del equipo de ventas" },
      { id: 3, text: "Definir objetivos SMART para la implementación del CRM" },
      { id: 4, text: "Mapear el customer journey completo (desde lead hasta cliente)" },
      { id: 5, text: "Listar todas las herramientas actuales que se integrarán" },
      { id: 6, text: "Definir roles y permisos de usuarios" },
      { id: 7, text: "Establecer el presupuesto total (licencias + implementación + capacitación)" },
      { id: 8, text: "Crear un cronograma de implementación con hitos claros" },
    ]
  },
  {
    id: 2,
    phase: "FASE 2",
    title: "Selección del CRM",
    color: "bg-accent",
    items: [
      { id: 9, text: "Evaluar al menos 3 opciones de CRM según necesidades" },
      { id: 10, text: "Verificar integraciones nativas disponibles (email, WhatsApp, etc.)" },
      { id: 11, text: "Probar versiones de prueba con casos de uso reales" },
      { id: 12, text: "Evaluar facilidad de uso para el equipo comercial" },
      { id: 13, text: "Comparar costos totales a 3 años (TCO)" },
      { id: 14, text: "Verificar soporte en español y zona horaria" },
      { id: 15, text: "Confirmar capacidades de reportería y dashboards" },
      { id: 16, text: "Evaluar opciones de personalización sin código" },
    ]
  },
  {
    id: 3,
    phase: "FASE 3",
    title: "Configuración Base",
    color: "bg-primary",
    items: [
      { id: 17, text: "Configurar campos personalizados según tu proceso" },
      { id: 18, text: "Crear etapas del pipeline alineadas al proceso de ventas" },
      { id: 19, text: "Definir probabilidades de cierre por etapa" },
      { id: 20, text: "Configurar tipos de actividades (llamadas, emails, reuniones)" },
      { id: 21, text: "Establecer campos obligatorios por etapa" },
      { id: 22, text: "Crear plantillas de email y secuencias" },
      { id: 23, text: "Configurar automatizaciones básicas (asignación, recordatorios)" },
      { id: 24, text: "Establecer reglas de duplicados" },
    ]
  },
  {
    id: 4,
    phase: "FASE 4",
    title: "Integraciones",
    color: "bg-accent",
    items: [
      { id: 25, text: "Integrar con el email corporativo (Gmail/Outlook)" },
      { id: 26, text: "Conectar WhatsApp Business API" },
      { id: 27, text: "Integrar con herramientas de marketing (Meta Ads, Google Ads)" },
      { id: 28, text: "Conectar con el sitio web (formularios de contacto)" },
      { id: 29, text: "Integrar con calendario (Google Calendar/Outlook)" },
      { id: 30, text: "Configurar integración con facturación/ERP si aplica" },
      { id: 31, text: "Testear sincronización bidireccional de datos" },
      { id: 32, text: "Documentar todas las integraciones activas" },
    ]
  },
  {
    id: 5,
    phase: "FASE 5",
    title: "Migración de Datos",
    color: "bg-primary",
    items: [
      { id: 33, text: "Limpiar y normalizar datos antes de migrar" },
      { id: 34, text: "Eliminar duplicados y registros obsoletos" },
      { id: 35, text: "Mapear campos del sistema anterior al nuevo CRM" },
      { id: 36, text: "Realizar migración de prueba con muestra de datos" },
      { id: 37, text: "Validar integridad de datos migrados" },
      { id: 38, text: "Migrar historial de interacciones si es posible" },
      { id: 39, text: "Verificar que no se perdieron registros en el proceso" },
    ]
  },
  {
    id: 6,
    phase: "FASE 6",
    title: "Capacitación y Adopción",
    color: "bg-accent",
    items: [
      { id: 40, text: "Crear manual de usuario personalizado" },
      { id: 41, text: "Realizar capacitación inicial por roles" },
      { id: 42, text: "Establecer métricas de adopción (login, registros, actividades)" },
      { id: 43, text: "Designar champions internos por equipo" },
      { id: 44, text: "Crear canal de soporte interno (Slack/Teams)" },
      { id: 45, text: "Programar sesiones de refuerzo semanales (mes 1)" },
      { id: 46, text: "Establecer rutina de revisión de datos en reuniones de equipo" },
      { id: 47, text: "Definir consecuencias por no uso del CRM" },
    ]
  },
]

export function ChecklistCRMDocument() {
  const [checkedItems, setCheckedItems] = useState<number[]>([])
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2, 3, 4, 5, 6])

  const toggleItem = (itemId: number) => {
    setCheckedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

  const toggleSection = (sectionId: number) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    )
  }

  const totalItems = checklistSections.reduce((acc, section) => acc + section.items.length, 0)
  const progress = Math.round((checkedItems.length / totalItems) * 100)

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Document Header */}
      <div className="bg-card border-b border-border print:border-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Branding bar */}
          <div className="flex items-center justify-between mb-8 print:mb-4">
            <Logo className="h-8 w-auto" />
            <div className="flex items-center gap-3 print:hidden">
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="h-4 w-4 mr-2" />
                Imprimir
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                <Download className="h-4 w-4 mr-2" />
                Descargar PDF
              </Button>
            </div>
          </div>

          {/* Document title */}
          <div className="text-center mb-8">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              CHECKLIST INTERACTIVO
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase tracking-tight mb-4">
              Implementación de <span className="text-primary">CRM</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Los 47 pasos para implementar tu CRM correctamente y que tu equipo realmente lo use. Evitá los errores más comunes.
            </p>
          </div>

          {/* Progress bar */}
          <div className="bg-background rounded-xl p-4 border border-border print:hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Progreso de implementación</span>
              <span className="text-sm font-bold text-primary">{progress}% completado</span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {checkedItems.length} de {totalItems} tareas completadas
            </p>
          </div>
        </div>
      </div>

      {/* Checklist Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          {checklistSections.map((section) => {
            const sectionChecked = section.items.filter(item => checkedItems.includes(item.id)).length
            const isExpanded = expandedSections.includes(section.id)
            
            return (
              <div 
                key={section.id} 
                className="bg-card border border-border rounded-xl overflow-hidden print:break-inside-avoid"
              >
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center justify-between p-5 hover:bg-muted/50 transition-colors print:hover:bg-transparent"
                >
                  <div className="flex items-center gap-4">
                    <div className={`px-3 py-1 ${section.color} rounded text-xs font-bold text-white`}>
                      {section.phase}
                    </div>
                    <div className="text-left">
                      <h2 className="font-display text-lg text-foreground uppercase">
                        {section.title}
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        {sectionChecked}/{section.items.length} completados
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* Mini progress */}
                    <div className="hidden sm:flex items-center gap-2">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${section.color} transition-all duration-300`}
                          style={{ width: `${(sectionChecked / section.items.length) * 100}%` }}
                        />
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground print:hidden" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground print:hidden" />
                    )}
                  </div>
                </button>

                {/* Section Items */}
                {(isExpanded || typeof window === 'undefined') && (
                  <div className="border-t border-border">
                    {section.items.map((item, index) => (
                      <label
                        key={item.id}
                        className={`flex items-start gap-4 p-4 cursor-pointer hover:bg-muted/30 transition-colors ${
                          index !== section.items.length - 1 ? 'border-b border-border/50' : ''
                        }`}
                      >
                        <div className="flex-shrink-0 mt-0.5">
                          <input
                            type="checkbox"
                            checked={checkedItems.includes(item.id)}
                            onChange={() => toggleItem(item.id)}
                            className="sr-only"
                          />
                          <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
                            checkedItems.includes(item.id)
                              ? 'bg-primary border-primary'
                              : 'border-border hover:border-primary/50'
                          }`}>
                            {checkedItems.includes(item.id) && (
                              <Check className="h-4 w-4 text-white" />
                            )}
                          </div>
                        </div>
                        <div className="flex-1">
                          <span className={`text-sm ${
                            checkedItems.includes(item.id) 
                              ? 'text-muted-foreground line-through' 
                              : 'text-foreground'
                          }`}>
                            <span className="font-medium text-muted-foreground mr-2">
                              {item.id}.
                            </span>
                            {item.text}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 rounded-xl p-6 print:break-inside-avoid">
          <h3 className="font-display text-xl text-foreground uppercase mb-4">
            Tips de Implementación
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">01.</span>
              <span>No intentes personalizar todo de entrada. Empezá simple y agregá complejidad con el tiempo.</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">02.</span>
              <span>El CRM no es un proyecto de IT, es un proyecto de negocio. Involucra al equipo comercial desde el día 1.</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">03.</span>
              <span>La adopción se gana demostrando valor, no obligando. Mostrá wins rápidos en las primeras semanas.</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">04.</span>
              <span>Medí la adopción con datos, no con sensaciones. Revisá métricas de uso semanalmente.</span>
            </li>
          </ul>
        </div>

        {/* Contact Footer */}
        <div className="mt-12 bg-card border border-border rounded-xl p-8 print:break-inside-avoid">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <Logo className="h-8 w-auto mb-3" />
              <p className="text-sm text-muted-foreground max-w-md">
                Tech Sales Company. Diseñamos, implementamos y operamos sistemas de ventas completos para empresas en crecimiento.
              </p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <a href="https://madketing.io" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Globe className="h-4 w-4 text-primary" />
                madketing.io
              </a>
              <a href="mailto:info@madketing.io" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-4 w-4 text-primary" />
                info@madketing.io
              </a>
              <a href="https://wa.me/5493516888063" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4 text-primary" />
                +54 9 3516 88-8063
              </a>
              <span className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                Córdoba, Argentina
              </span>
              <a href="https://www.linkedin.com/company/madketing/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-4 w-4 text-primary" />
                /madketing
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 print:hidden">
            <p className="text-sm text-muted-foreground">
              ¿Necesitás ayuda con tu implementación de CRM?
            </p>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <a href="https://calendar.app.google/Fz9YNMmSy2Jv61kH7" target="_blank" rel="noopener noreferrer">
                Agendar diagnóstico gratuito
              </a>
            </Button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} MDK · Madketing S.R.L. · Google Partner Premier · Top 3%</p>
          <p className="mt-1">Este material es gratuito para uso interno. Prohibida su venta o distribución comercial.</p>
        </div>
      </div>
    </div>
  )
}
