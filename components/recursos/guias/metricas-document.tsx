"use client"

import { useState } from "react"
import { Download, Printer, ChevronDown, ChevronUp, Mail, Phone, MapPin, Linkedin, Globe, TrendingUp, Target, Users, DollarSign, Clock, BarChart3, AlertTriangle, CheckCircle2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"

const metricsSections = [
  {
    id: 1,
    category: "ACTIVIDAD",
    title: "Métricas de Actividad del Equipo",
    icon: Users,
    color: "bg-primary",
    description: "Lo que mide el esfuerzo y volumen de trabajo de tu equipo comercial.",
    metrics: [
      {
        name: "Llamadas realizadas por día",
        formula: "Total llamadas / Días hábiles",
        benchmark: "40-60 llamadas/día (SDR), 15-25 (AE)",
        why: "Mide el volumen de actividad. Un SDR que hace menos de 40 llamadas diarias probablemente no está siendo productivo.",
        action: "Si está bajo: revisar bloqueos de tiempo, herramientas de marcación, y si hay suficientes leads.",
      },
      {
        name: "Emails enviados por día",
        formula: "Total emails enviados / Días hábiles",
        benchmark: "50-80 emails/día (SDR con secuencias)",
        why: "Complementa las llamadas. El outbound multicanal es más efectivo.",
        action: "Implementar secuencias automatizadas. Un SDR sin automatización pierde el 40% de su tiempo en tareas repetitivas.",
      },
      {
        name: "Reuniones agendadas por semana",
        formula: "Total reuniones agendadas / Semanas",
        benchmark: "8-12 reuniones/semana (SDR B2B)",
        why: "Es el output principal de un SDR. Si hace muchas llamadas pero agenda pocas reuniones, hay un problema de calidad.",
        action: "Revisar scripts, propuesta de valor, y calidad de las listas.",
      },
      {
        name: "Tasa de contacto",
        formula: "(Contactos efectivos / Intentos) x 100",
        benchmark: "15-25% en llamadas frías",
        why: "Mide qué tan bien llegas a tus prospectos. Si es muy baja, puede ser problema de datos o de horarios.",
        action: "Probar diferentes horarios, mejorar calidad de datos, usar múltiples canales.",
      },
    ]
  },
  {
    id: 2,
    category: "CONVERSIÓN",
    title: "Métricas de Conversión del Pipeline",
    icon: TrendingUp,
    color: "bg-accent",
    description: "Lo que mide la eficiencia de tu proceso de ventas en cada etapa.",
    metrics: [
      {
        name: "Lead to Opportunity Rate",
        formula: "(Oportunidades creadas / Leads recibidos) x 100",
        benchmark: "15-30% (depende de la fuente)",
        why: "Mide la calidad de los leads y la efectividad de la calificación inicial.",
        action: "Si es <15%: revisar criterios de calificación o calidad de fuentes de leads.",
      },
      {
        name: "Opportunity to Close Rate",
        formula: "(Deals cerrados / Oportunidades) x 100",
        benchmark: "20-35% para B2B enterprise, 30-50% SMB",
        why: "La métrica más importante de tu equipo de ventas. Indica efectividad de cierre.",
        action: "Analizar por vendedor, por fuente, y por producto. Identificar qué funciona y replicar.",
      },
      {
        name: "Win Rate por etapa",
        formula: "(Avances a siguiente etapa / Total en etapa) x 100",
        benchmark: "Varía por etapa: Discovery 60%, Demo 50%, Propuesta 40%, Negociación 70%",
        why: "Identifica dónde se pierden más deals. Cada etapa tiene sus propias razones de pérdida.",
        action: "Atacar la etapa con menor conversión. Generalmente es donde hay oportunidades de mejora.",
      },
      {
        name: "Lead Response Time",
        formula: "Tiempo promedio desde que llega el lead hasta primer contacto",
        benchmark: "<5 minutos para leads inbound calientes",
        why: "La velocidad de respuesta impacta directamente en conversión. Un lead contactado en <5 min convierte 10x más.",
        action: "Implementar alertas en tiempo real y asignación automática. Prioridad máxima.",
      },
    ]
  },
  {
    id: 3,
    category: "REVENUE",
    title: "Métricas de Ingresos y Valor",
    icon: DollarSign,
    color: "bg-green-500",
    description: "Lo que mide el impacto económico real de tu operación comercial.",
    metrics: [
      {
        name: "Average Contract Value (ACV)",
        formula: "Total ingresos recurrentes anuales / Cantidad de clientes",
        benchmark: "Depende de tu mercado. SMB: $5K-$25K, Mid-Market: $25K-$100K, Enterprise: $100K+",
        why: "Determina tu estrategia de ventas. Un ACV bajo necesita volumen y automatización, uno alto necesita toque humano.",
        action: "Si necesitás subir ACV: vender más productos, ir a cuentas más grandes, o aumentar precios.",
      },
      {
        name: "Average Deal Size",
        formula: "Valor total de deals cerrados / Cantidad de deals",
        benchmark: "Debe crecer con el tiempo si tu estrategia es sound",
        why: "Muestra si estás vendiendo más por cada deal. Crecimiento saludable = ADS creciendo.",
        action: "Capacitar en upselling/cross-selling. Revisar mix de productos en propuestas.",
      },
      {
        name: "Revenue por Vendedor",
        formula: "Ingresos totales / Cantidad de vendedores",
        benchmark: "$500K-$1M/año para vendedores B2B mid-market",
        why: "Mide la productividad individual. Sirve para calcular ROI de contrataciones.",
        action: "Vendedores bajo el promedio necesitan coaching o más leads. O están en mal fit.",
      },
      {
        name: "Sales Efficiency Ratio",
        formula: "Nuevos ingresos / Costo total del equipo de ventas",
        benchmark: ">1.0 es rentable, >2.0 es excelente",
        why: "Indica si tu equipo de ventas es una inversión o un gasto.",
        action: "Si es <1.0: optimizar antes de escalar. Agregar vendedores no resuelve ineficiencias.",
      },
    ]
  },
  {
    id: 4,
    category: "VELOCIDAD",
    title: "Métricas de Velocidad del Pipeline",
    icon: Clock,
    color: "bg-purple-500",
    description: "Lo que mide qué tan rápido se mueven los deals por tu proceso.",
    metrics: [
      {
        name: "Sales Cycle Length",
        formula: "Días desde primer contacto hasta cierre",
        benchmark: "SMB: 14-30 días, Mid-Market: 30-90 días, Enterprise: 90-180+ días",
        why: "Impacta directamente en tu capacidad de forecast y planificación.",
        action: "Identificar etapas que más tiempo toman. Generalmente es entre propuesta y decisión.",
      },
      {
        name: "Time in Stage",
        formula: "Promedio de días que un deal pasa en cada etapa",
        benchmark: "No más de 2 semanas en ninguna etapa para SMB",
        why: "Deals que se estancan tienen menos probabilidad de cerrar. El momentum importa.",
        action: "Crear reglas de stale deal (ej: si pasa >14 días sin actividad, alerta automática).",
      },
      {
        name: "Pipeline Velocity",
        formula: "(Oportunidades x Win Rate x ACV) / Ciclo de venta",
        benchmark: "Debe crecer trimestre a trimestre",
        why: "Es LA métrica de salud del pipeline. Combina cantidad, calidad, valor y velocidad.",
        action: "Mejorar cualquiera de las 4 variables mejora la velocidad. Priorizar la de menor performance.",
      },
      {
        name: "Days to First Meeting",
        formula: "Días desde que un lead entra hasta primera reunión",
        benchmark: "<3 días para inbound, <7 días para outbound",
        why: "Mide la agilidad de tu proceso de prospección.",
        action: "Automatizar agendamiento, tener slots disponibles siempre, responder rápido.",
      },
    ]
  },
  {
    id: 5,
    category: "FORECAST",
    title: "Métricas de Predicción y Pipeline",
    icon: BarChart3,
    color: "bg-primary",
    description: "Lo que te permite predecir ingresos futuros con confianza.",
    metrics: [
      {
        name: "Pipeline Coverage",
        formula: "Valor total del pipeline / Cuota del período",
        benchmark: "3x a 5x para B2B (si tu win rate es 25%, necesitás 4x)",
        why: "Indica si tenés suficiente pipeline para alcanzar tu cuota. Regla: Coverage = 1/Win Rate.",
        action: "Si coverage es <3x, prioridad máxima es generar más pipeline, no cerrar deals.",
      },
      {
        name: "Weighted Pipeline",
        formula: "Suma de (Valor deal x Probabilidad por etapa)",
        benchmark: "Debería ser ~100% de tu cuota si está bien calibrado",
        why: "Es una predicción más realista que el pipeline bruto. Ajusta por probabilidades.",
        action: "Calibrar probabilidades por etapa con datos históricos, no intuición.",
      },
      {
        name: "Forecast Accuracy",
        formula: "(Ingresos reales / Ingresos forecasteados) x 100",
        benchmark: ">80% es bueno, >90% es excelente",
        why: "Mide qué tan confiable es tu proceso de predicción. Fundamental para planificación.",
        action: "Si es <80%: implementar commit reviews semanales, mejorar criterios de etapas.",
      },
      {
        name: "Pipeline por Etapa",
        formula: "Distribución del pipeline por etapa",
        benchmark: "Forma de embudo: más arriba, menos abajo",
        why: "Un pipeline invertido (más abajo que arriba) indica problemas de prospección.",
        action: "Si está invertido: duplicar esfuerzos de top of funnel inmediatamente.",
      },
    ]
  },
  {
    id: 6,
    category: "SALUD",
    title: "Métricas de Salud del Pipeline",
    icon: Target,
    color: "bg-accent",
    description: "Lo que te alerta sobre problemas antes de que impacten los números.",
    metrics: [
      {
        name: "Deals Stale Rate",
        formula: "(Deals sin actividad >14 días / Total deals) x 100",
        benchmark: "<20% del pipeline",
        why: "Deals inactivos contaminan tu pipeline y te dan falsa sensación de seguridad.",
        action: "Implementar proceso de limpieza semanal. Mover a lost o reactivar con nueva acción.",
      },
      {
        name: "Push Rate",
        formula: "(Deals con fecha de cierre movida / Total deals) x 100",
        benchmark: "<25%",
        why: "Un alto push rate indica que los vendedores son optimistas o que no controlan el proceso.",
        action: "Revisar criterios de commit. Un deal debe tener fecha de cierre real, no esperanza.",
      },
      {
        name: "Loss Reasons Distribution",
        formula: "% de deals perdidos por cada razón",
        benchmark: "No más de 40% en una sola razón",
        why: "Identificar la razón #1 de pérdida es encontrar la mayor oportunidad de mejora.",
        action: "Atacar la razón de pérdida más común. Si es precio, revisar calificación. Si es competencia, revisar diferenciación.",
      },
      {
        name: "Average Interactions per Deal",
        formula: "Total actividades / Deals cerrados",
        benchmark: "8-15 touchpoints para B2B",
        why: "Muy pocas interacciones = proceso superficial. Muchas = proceso ineficiente.",
        action: "Analizar deals ganados vs perdidos. Generalmente los ganados tienen más interacciones de calidad.",
      },
    ]
  },
]

const dashboardTemplate = [
  { name: "Daily Check", frequency: "Diario", metrics: ["Llamadas", "Emails", "Reuniones agendadas", "Lead Response Time"] },
  { name: "Weekly Review", frequency: "Semanal", metrics: ["Pipeline por etapa", "Win Rate", "Deals Stale", "Coverage"] },
  { name: "Monthly Deep Dive", frequency: "Mensual", metrics: ["Forecast Accuracy", "Sales Cycle", "Revenue por vendedor", "Loss Reasons"] },
  { name: "Quarterly Strategy", frequency: "Trimestral", metrics: ["Pipeline Velocity", "ACV trends", "Efficiency Ratio", "Benchmark vs industria"] },
]

export function MetricasDocument() {
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2, 3, 4, 5, 6])

  const toggleSection = (sectionId: number) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    )
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-background pt-20">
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
            <span className="inline-block px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-sm font-medium mb-4">
              GUÍA COMPLETA
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase tracking-tight mb-4">
              Métricas <span className="text-primary">Comerciales</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Las únicas métricas que importan para tu equipo de ventas. Cómo medirlas, qué benchmarks usar y cómo actuar sobre ellas.
            </p>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 print:grid-cols-4">
            <div className="bg-background rounded-xl p-4 border border-border text-center">
              <div className="text-2xl font-bold text-primary">24</div>
              <div className="text-xs text-muted-foreground">Métricas cubiertas</div>
            </div>
            <div className="bg-background rounded-xl p-4 border border-border text-center">
              <div className="text-2xl font-bold text-primary">6</div>
              <div className="text-xs text-muted-foreground">Categorías</div>
            </div>
            <div className="bg-background rounded-xl p-4 border border-border text-center">
              <div className="text-2xl font-bold text-primary">100%</div>
              <div className="text-xs text-muted-foreground">Benchmarks incluidos</div>
            </div>
            <div className="bg-background rounded-xl p-4 border border-border text-center">
              <div className="text-2xl font-bold text-primary">+</div>
              <div className="text-xs text-muted-foreground">Acciones sugeridas</div>
            </div>
          </div>
        </div>
      </div>

      {/* Intro Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 rounded-xl p-6 mb-12 print:break-inside-avoid">
          <h2 className="font-display text-xl text-foreground uppercase mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-primary" />
            Antes de empezar
          </h2>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              <strong className="text-foreground">El error más común:</strong> medir todo. Las empresas que intentan trackear 50 métricas terminan sin trackear ninguna bien. Esta guía te da las 24 métricas que realmente importan, organizadas por categoría.
            </p>
            <p>
              <strong className="text-foreground">Cómo usar esta guía:</strong> No implementes todas las métricas de golpe. Empezá con 2-3 por categoría. Una vez que las tengas funcionando y el equipo las use, agregá más.
            </p>
            <p>
              <strong className="text-foreground">Los benchmarks son referencias:</strong> Cada empresa es diferente. Usá estos números como punto de partida, pero construí tus propios benchmarks con datos históricos.
            </p>
          </div>
        </div>

        {/* Metrics Sections */}
        <div className="space-y-6">
          {metricsSections.map((section) => {
            const Icon = section.icon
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
                    <div className={`w-12 h-12 rounded-xl ${section.color} flex items-center justify-center`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 ${section.color} rounded text-[10px] font-bold text-white`}>
                          {section.category}
                        </span>
                      </div>
                      <h2 className="font-display text-lg text-foreground uppercase mt-1">
                        {section.title}
                      </h2>
                      <p className="text-xs text-muted-foreground mt-1 hidden sm:block">
                        {section.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground hidden sm:block">
                      {section.metrics.length} métricas
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground print:hidden" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground print:hidden" />
                    )}
                  </div>
                </button>

                {/* Section Content */}
                {(isExpanded || typeof window === 'undefined') && (
                  <div className="border-t border-border">
                    {section.metrics.map((metric, index) => (
                      <div
                        key={index}
                        className={`p-6 ${index !== section.metrics.length - 1 ? 'border-b border-border/50' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <h3 className="font-semibold text-foreground text-lg">
                            {metric.name}
                          </h3>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          {/* Formula */}
                          <div className="bg-muted/50 rounded-lg p-3">
                            <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 font-semibold">Fórmula</div>
                            <div className="text-sm text-foreground font-mono">{metric.formula}</div>
                          </div>
                          
                          {/* Benchmark */}
                          <div className="bg-green-500/10 rounded-lg p-3">
                            <div className="text-[10px] uppercase tracking-wider text-green-500 mb-1 font-semibold">Benchmark</div>
                            <div className="text-sm text-foreground">{metric.benchmark}</div>
                          </div>
                        </div>

                        {/* Why it matters */}
                        <div className="mb-3">
                          <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 font-semibold">Por qué importa</div>
                          <p className="text-sm text-muted-foreground">{metric.why}</p>
                        </div>

                        {/* Action */}
                        <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <ArrowRight className="h-3 w-3 text-primary" />
                            <div className="text-[10px] uppercase tracking-wider text-primary font-semibold">Qué hacer</div>
                          </div>
                          <p className="text-sm text-foreground">{metric.action}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Dashboard Template */}
        <div className="mt-12 bg-card border border-border rounded-xl p-6 print:break-inside-avoid">
          <h2 className="font-display text-xl text-foreground uppercase mb-6 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Template de Dashboard por Frecuencia
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            No todas las métricas se revisan con la misma frecuencia. Acá te dejamos un template de qué mirar y cuándo.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {dashboardTemplate.map((template, index) => (
              <div key={index} className="bg-background rounded-xl p-4 border border-border">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">{template.name}</h3>
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                    {template.frequency}
                  </span>
                </div>
                <ul className="space-y-1">
                  {template.metrics.map((metric, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-3 w-3 text-primary flex-shrink-0" />
                      {metric}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Implementation Tips */}
        <div className="mt-12 bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 rounded-xl p-6 print:break-inside-avoid">
          <h3 className="font-display text-xl text-foreground uppercase mb-4">
            Tips de Implementación
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">01.</span>
              <span><strong className="text-foreground">Empezá por lo básico:</strong> Si no tenés un CRM con datos limpios, ninguna métrica va a ser confiable. Primero, asegurate de que el equipo registre todas las actividades.</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">02.</span>
              <span><strong className="text-foreground">Automatizá la captura:</strong> Cada dato que requiere input manual es un dato que no se va a cargar. Usá integraciones, zapiers, y automatizaciones.</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">03.</span>
              <span><strong className="text-foreground">Revisá en equipo:</strong> Las métricas que no se discuten son métricas que no importan. Hacé una revisión semanal de pipeline con todo el equipo.</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">04.</span>
              <span><strong className="text-foreground">Actuá sobre los datos:</strong> Una métrica sin acción es vanidad. Cada número debe tener un plan de mejora claro.</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="text-primary font-bold">05.</span>
              <span><strong className="text-foreground">Construí tus propios benchmarks:</strong> Después de 3-6 meses de datos limpios, tus propios históricos son más valiosos que cualquier benchmark de industria.</span>
            </li>
          </ul>
        </div>

        {/* Red Flags Section */}
        <div className="mt-12 bg-red-500/5 border border-red-500/20 rounded-xl p-6 print:break-inside-avoid">
          <h3 className="font-display text-xl text-foreground uppercase mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            Red Flags: Señales de Alerta
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Si ves alguna de estas combinaciones, hay un problema estructural que atender:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-background rounded-lg p-4 border border-border">
              <div className="text-sm font-semibold text-red-500 mb-2">Alta actividad + Baja conversión</div>
              <p className="text-xs text-muted-foreground">Problema de calidad: listas malas, scripts débiles, o mala calificación.</p>
            </div>
            <div className="bg-background rounded-lg p-4 border border-border">
              <div className="text-sm font-semibold text-red-500 mb-2">Buen pipeline + Bajo win rate</div>
              <p className="text-xs text-muted-foreground">Problema de cierre: pricing, competencia, o vendedores que no cierran.</p>
            </div>
            <div className="bg-background rounded-lg p-4 border border-border">
              <div className="text-sm font-semibold text-red-500 mb-2">Pipeline invertido</div>
              <p className="text-xs text-muted-foreground">Problema de prospección: el equipo está cerrando lo que hay pero no genera nuevo.</p>
            </div>
            <div className="bg-background rounded-lg p-4 border border-border">
              <div className="text-sm font-semibold text-red-500 mb-2">Ciclo de venta creciente</div>
              <p className="text-xs text-muted-foreground">Problema de proceso: deals que se alargan innecesariamente. Revisar etapas.</p>
            </div>
          </div>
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
              ¿Necesitás ayuda implementando estas métricas en tu equipo?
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
