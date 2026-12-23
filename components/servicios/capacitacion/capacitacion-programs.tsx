"use client"

import { useState } from "react"
import { Target, Users, Zap, Award, CheckCircle2, Clock, UserCheck } from "lucide-react"

const programs = [
  {
    id: "ventas-consultivas",
    name: "Ventas Consultivas",
    icon: Target,
    description: "Metodología completa para ventas B2B complejas con ciclos largos y múltiples decisores.",
    duration: "8 semanas",
    format: "Presencial + Virtual",
    participants: "Hasta 15 personas",
    modules: [
      "Prospección estratégica y research de cuentas",
      "Discovery: preguntas que revelan dolor real",
      "Mapeo de decisores y champions",
      "Presentación de valor personalizada",
      "Manejo de objeciones complejas",
      "Negociación y cierre",
      "Gestión de pipeline y forecast",
      "Roleplay con casos reales"
    ]
  },
  {
    id: "social-selling",
    name: "Social Selling",
    icon: Users,
    description: "Cómo usar LinkedIn y redes sociales para generar oportunidades y construir autoridad.",
    duration: "4 semanas",
    format: "Virtual + Workshops",
    participants: "Hasta 20 personas",
    modules: [
      "Optimización de perfil profesional",
      "Estrategia de contenido para vendedores",
      "Prospección vía LinkedIn",
      "Técnicas de outreach que funcionan",
      "Construcción de marca personal",
      "Herramientas y automatización",
      "Medición de resultados",
      "Plan de acción personalizado"
    ]
  },
  {
    id: "closing",
    name: "Técnicas de Cierre",
    icon: Zap,
    description: "Programa intensivo para mejorar la conversión en la etapa final del proceso de venta.",
    duration: "3 semanas",
    format: "Virtual intensivo",
    participants: "Hasta 12 personas",
    modules: [
      "Psicología del comprador en el cierre",
      "Identificar señales de compra",
      "Técnicas de cierre adaptativas",
      "Crear urgencia sin presionar",
      "Manejo de 'lo tengo que pensar'",
      "Negociación de precio efectiva",
      "Cierre de deals estancados",
      "Práctica intensiva con feedback"
    ]
  },
  {
    id: "onboarding",
    name: "Onboarding Comercial",
    icon: UserCheck,
    description: "Programa estructurado para que nuevos vendedores sean productivos en la mitad de tiempo.",
    duration: "6 semanas",
    format: "Híbrido",
    participants: "Por vendedor",
    modules: [
      "Inmersión en producto y mercado",
      "Proceso de venta de la empresa",
      "Herramientas y CRM",
      "Shadowing con top performers",
      "Primeras llamadas con soporte",
      "Roleplay progresivo",
      "Primeros deals propios",
      "Evaluación y certificación"
    ]
  }
]

export function CapacitacionPrograms() {
  const [activeProgram, setActiveProgram] = useState(programs[0].id)
  const currentProgram = programs.find(p => p.id === activeProgram)!

  return (
    <section id="programas" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Programas
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-4 text-balance uppercase">
            FORMACIÓN QUE GENERA{" "}
            <span className="text-gradient-mdk">RESULTADOS MEDIBLES</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Programas personalizados según tu industria, producto y desafíos específicos
          </p>
        </div>

        {/* Program tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {programs.map((program) => (
            <button
              key={program.id}
              onClick={() => setActiveProgram(program.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                activeProgram === program.id
                  ? "bg-gradient-mdk text-white"
                  : "bg-card border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <program.icon className="h-4 w-4" />
              {program.name}
            </button>
          ))}
        </div>

        {/* Program detail */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-mdk flex items-center justify-center">
                <currentProgram.icon className="h-7 w-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">{currentProgram.name}</h3>
                <p className="text-muted-foreground">{currentProgram.description}</p>
              </div>
            </div>

            {/* Program details */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-card border border-border">
                <Clock className="h-5 w-5 text-primary mb-2" />
                <div className="text-sm text-muted-foreground">Duración</div>
                <div className="font-semibold text-foreground">{currentProgram.duration}</div>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <Users className="h-5 w-5 text-primary mb-2" />
                <div className="text-sm text-muted-foreground">Formato</div>
                <div className="font-semibold text-foreground">{currentProgram.format}</div>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <Award className="h-5 w-5 text-primary mb-2" />
                <div className="text-sm text-muted-foreground">Grupo</div>
                <div className="font-semibold text-foreground">{currentProgram.participants}</div>
              </div>
            </div>

            {/* What's included */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h4 className="font-semibold text-foreground mb-4">Incluido en el programa:</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Material de estudio personalizado</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Sesiones de roleplay con feedback</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Grabaciones de todas las sesiones</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Certificación al completar</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>30 días de soporte post-programa</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Modules */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h4 className="font-semibold text-foreground mb-6">Módulos del programa</h4>
            <div className="space-y-3">
              {currentProgram.modules.map((module, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary">{index + 1}</span>
                  </div>
                  <span className="text-foreground">{module}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
