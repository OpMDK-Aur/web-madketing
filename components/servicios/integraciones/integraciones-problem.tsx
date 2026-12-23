"use client"

import { AlertTriangle, Clock, FileX, Users, TrendingDown, Database } from "lucide-react"

export function IntegracionesProblem() {
  const problems = [
    {
      icon: Clock,
      title: "Horas perdidas en tareas manuales",
      description: "Tu equipo pasa horas exportando CSVs, copiando datos entre sistemas y actualizando planillas."
    },
    {
      icon: FileX,
      title: "Datos duplicados y errores",
      description: "El mismo lead aparece 3 veces en el CRM, con datos distintos. Nadie sabe cuál es el correcto."
    },
    {
      icon: TrendingDown,
      title: "Información desactualizada",
      description: "Los reportes muestran datos de ayer (o de la semana pasada). Las decisiones se toman con información vieja."
    },
    {
      icon: Users,
      title: "Departamentos desconectados",
      description: "Marketing no sabe qué pasa con sus leads. Ventas no ve las interacciones. Finanzas trabaja con números distintos."
    },
    {
      icon: Database,
      title: "Sistemas que no se hablan",
      description: "Tenés Meta Ads, un CRM, un ERP, y una planilla que une todo. Cada uno es una isla."
    },
    {
      icon: AlertTriangle,
      title: "Leads que se pierden",
      description: "Un lead entra por un formulario y nadie lo contacta porque no llegó al CRM. Se enteran cuando ya es tarde."
    }
  ]

  return (
    <section className="py-20 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-foreground mb-4 uppercase">
            EL PROBLEMA DE LOS{" "}
            <span className="text-gradient-mdk">SISTEMAS DESCONECTADOS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cuando tus herramientas no se hablan entre sí, tu equipo termina siendo el "middleware humano"
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl border border-destructive/20 bg-destructive/5 hover:border-destructive/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                <problem.icon className="h-6 w-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
