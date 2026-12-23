"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export function IntegracionesCta() {
  const includes = [
    "Auditoría completa de tu stack actual",
    "Propuesta de arquitectura de integración",
    "Estimación de tiempo y costo",
    "Identificación de quick wins"
  ]

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative p-8 sm:p-12 rounded-3xl border border-border bg-card overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-mdk opacity-10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative text-center">
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-foreground mb-4 uppercase">
              AUDITEMOS TU{" "}
              <span className="text-gradient-mdk">STACK ACTUAL</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              En una sesión de 45 minutos analizamos tus sistemas actuales, 
              identificamos oportunidades de integración y te mostramos cómo conectarlo todo.
            </p>
            
            {/* What's included */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 max-w-xl mx-auto text-left">
              {includes.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg"
                className="bg-gradient-mdk text-white hover:opacity-90 rounded-full group"
                asChild
              >
                <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
                  Agendar auditoría gratuita
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="rounded-full"
                asChild
              >
                <a href="mailto:info@madketing.io">
                  Prefiero escribir por email
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
