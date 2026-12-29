"use client"

import { useEffect, useState } from "react"
import { bumpExplored, sceneState, setScene, subscribeScene } from "@/components/validacion/scene/scene-store"

function riskMode() {
  return sceneState.mode > 0.5 ? "mdk" : "hoy"
}

const ACTORS = [
  { id: "agencia", label: "La agencia", hoy: "Cobra fijo", mdk: "Cobra fijo", riskHoy: 12, riskMdk: 12 },
  { id: "estado", label: "El Estado", hoy: "Cobra fijo", mdk: "Cobra fijo", riskHoy: 8, riskMdk: 8 },
  { id: "proveedor", label: "El proveedor", hoy: "Cobra fijo", mdk: "Cobra fijo", riskHoy: 10, riskMdk: 10 },
  { id: "mdk", label: "MDK", hoy: "No entra", mdk: "Comparte el riesgo", riskHoy: 0, riskMdk: 46 },
  { id: "vos", label: "Vos", hoy: "Ponés todo el riesgo", mdk: "Compartís el riesgo con MDK", riskHoy: 92, riskMdk: 46 },
] as const

export function S3RiskVisual() {
  const [mode, setMode] = useState<"hoy" | "mdk">(riskMode)

  useEffect(() => subscribeScene(() => setMode(riskMode())), [])

  return (
    <div className="mdk-card-dark rounded-[22px] p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <p className="text-[11px] uppercase tracking-[0.16em] text-primary">Quién cobra vs quién arriesga</p>
        <div className="flex shrink-0 rounded-full border border-border p-0.5">
          <button
            type="button"
            onClick={() => {
              setScene({ mode: 0 })
              bumpExplored(4)
            }}
            className={`mdk-cta-press whitespace-nowrap rounded-full px-3 py-1 text-xs ${mode === "hoy" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            Hoy
          </button>
          <button
            type="button"
            onClick={() => {
              setScene({ mode: 1 })
              bumpExplored(6)
            }}
            className={`mdk-cta-press whitespace-nowrap rounded-full px-3 py-1 text-xs ${mode === "mdk" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            Con MDK
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {ACTORS.map((actor) => {
          const risk = mode === "hoy" ? actor.riskHoy : actor.riskMdk
          const caption = mode === "hoy" ? actor.hoy : actor.mdk
          const isYou = actor.id === "vos" || (mode === "mdk" && actor.id === "mdk")
          return (
            <div key={actor.id}>
              <div className="flex justify-between text-xs mb-1">
                <span className={isYou ? "text-foreground font-medium" : "text-muted-foreground"}>{actor.label}</span>
                <span className={isYou ? "text-primary" : "text-muted-foreground"}>{caption}</span>
              </div>
              <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width] duration-500 ${isYou ? "bg-gradient-mdk" : "bg-primary/40"}`}
                  style={{ width: `${risk}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        {mode === "hoy"
          ? "Todos cobran. El riesgo de la inversión queda de un solo lado."
          : "MDK cobra US$ 599 de base + 5% solo sobre ventas atribuibles."}
      </p>
    </div>
  )
}
