"use client"

import { useState } from "react"

const NODES = [
  { id: "pauta", label: "Pauta", detail: "La inversión sale de tu caja." },
  { id: "ia", label: "IA califica", detail: "Aurelia aplica el criterio acordado." },
  { id: "ventas", label: "Ventas", detail: "Llega solo el lead calificado." },
  { id: "venta", label: "Costo por venta", detail: "El número que importa queda a la vista." },
] as const

export function S2CycleVisual() {
  const [active, setActive] = useState(0)

  return (
    <div className="rounded-2xl border border-primary/25 bg-[#1a1a1a] p-4 sm:p-5">
      <p className="text-[11px] uppercase tracking-[0.16em] text-primary mb-4">Ciclo cerrado · ads + IA + ventas</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {NODES.map((node, index) => (
          <button
            key={node.id}
            type="button"
            onClick={() => setActive(index)}
            className={`mdk-cta-press rounded-xl border p-3 text-left transition-colors ${
              active === index ? "border-primary bg-primary/15" : "border-white/10 hover:border-primary/40"
            }`}
          >
            <p className="text-[10px] text-primary mb-1">0{index + 1}</p>
            <p className="text-sm text-[#F0F0F0]">{node.label}</p>
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-[#d4d4d4] leading-relaxed">{NODES[active].detail}</p>
    </div>
  )
}
