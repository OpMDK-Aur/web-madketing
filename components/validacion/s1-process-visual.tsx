"use client"

import { useEffect, useState } from "react"
import { usePrefersReducedMotion } from "@/components/validacion/motion"

const STEPS = [
  {
    id: "perfil",
    label: "Perfil",
    title: "El fundador aparece como autoridad",
    detail: "Headline, prueba y criterio visibles antes del primer mensaje.",
  },
  {
    id: "contenido",
    label: "Contenido IA",
    title: "Publica criterio, no catálogo",
    detail: "La IA arma piezas con tu voz. Vos aprobás antes de publicar.",
  },
  {
    id: "navigator",
    label: "Sales Navigator",
    title: "Cuentas y decisores del ICP",
    detail: "Listas vivas: industria, cargo, señales de compra.",
  },
  {
    id: "ia",
    label: "IA + contacto",
    title: "Mensaje escrito para esa cuenta",
    detail: "Personalización por cargo y contexto. Sin plantilla genérica.",
  },
  {
    id: "reunion",
    label: "Reunión",
    title: "Agenda con quien decide",
    detail: "Confirmamos asistencia y tu equipo recibe el brief.",
  },
] as const

export function S1ProcessVisual() {
  const reduce = usePrefersReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduce) return
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % STEPS.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reduce])

  const step = STEPS[active]

  return (
    <div className="mdk-s1-visual rounded-2xl border border-primary/30 bg-[#1a1a1a] p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between gap-3 mb-4">
        <p className="text-[10px] uppercase tracking-[0.16em] text-primary">Proceso LinkedIn · Sales Navigator + IA</p>
        <span className="text-[10px] text-[#a0a0a0]">{active + 1}/5</span>
      </div>

      <div className="grid sm:grid-cols-[0.92fr_1.08fr] gap-4">
        <div className="rounded-xl border border-white/10 bg-[#141414] overflow-hidden">
          <div className="h-16 bg-gradient-to-r from-[#FF7F00]/40 to-[#FF0049]/30" />
          <div className="px-4 pb-4 -mt-7">
            <div className="h-14 w-14 rounded-full border-2 border-[#1a1a1a] bg-[#2a2a2a] flex items-center justify-center text-sm font-semibold text-primary">
              FD
            </div>
            <p className="mt-2 text-sm font-medium text-[#F0F0F0]">Fundador · B2B</p>
            <p className="text-xs text-[#a0a0a0] leading-snug mt-1">
              Autoridad visible para el decisor que todavía no te conoce.
            </p>
            <div className="mt-3 space-y-1.5">
              <div className="h-2 rounded-full bg-white/10 w-11/12" />
              <div className="h-2 rounded-full bg-white/10 w-8/12" />
              <div className="h-2 rounded-full bg-primary/40 w-6/12" />
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-3 max-w-full">
            {STEPS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                className={`mdk-cta-press rounded-full px-2.5 py-1 text-[11px] border transition-colors ${
                  active === index
                    ? "border-primary bg-primary/15 text-[#F0F0F0]"
                    : "border-white/10 text-[#a0a0a0] hover:border-primary/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="relative pl-4">
            <div className="absolute left-[7px] top-1 bottom-1 w-px bg-white/10" />
            <div
              className="absolute left-[7px] top-1 w-px bg-gradient-mdk transition-[height] duration-500"
              style={{ height: `${((active + 1) / STEPS.length) * 100}%` }}
            />
            <ol className="space-y-2.5">
              {STEPS.map((item, index) => (
                <li key={item.id} className="relative pl-4">
                  <span
                    className={`absolute -left-[13px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                      index <= active ? "bg-primary border-primary" : "bg-[#141414] border-white/20"
                    }`}
                  />
                  <p className={`text-xs ${index === active ? "text-[#F0F0F0]" : "text-[#a0a0a0]"}`}>
                    {item.title}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-4 rounded-xl border border-primary/25 bg-primary/10 p-3">
            <p className="text-sm text-[#F0F0F0]">{step.title}</p>
            <p className="text-xs text-[#d4d4d4] mt-1 leading-relaxed">{step.detail}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
