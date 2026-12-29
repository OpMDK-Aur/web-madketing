"use client"

import { useEffect, useState } from "react"
import { bumpExplored, sceneState, setScene, subscribeScene, type SceneId } from "./scene-store"

const COPY: Record<SceneId, { label: string; low: string; high: string }> = {
  s1: { label: "Autoridad del fundador", low: "Poca red", high: "Más autoridad" },
  s2: { label: "Presupuesto de pauta", low: "Menos flujo", high: "Más flujo" },
  s3: { label: "Facturación mensual", low: "Menor volumen", high: "Mayor volumen" },
  s4: { label: "Etapa de la empresa", low: "Inicio", high: "Escala" },
}

export function HeroControl({ scene }: { scene: SceneId }) {
  const [value, setValue] = useState(Math.round(sceneState.control * 100))
  const copy = COPY[scene]

  useEffect(() => subscribeScene(() => setValue(Math.round(sceneState.control * 100))), [])

  return (
    <label className="mdk-hero-control">
      <span className="mdk-hero-control-label">{copy.label}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={copy.label}
        onChange={(event) => {
          const next = Number(event.target.value)
          setValue(next)
          setScene({ control: next / 100 })
          bumpExplored(6)
        }}
      />
      <span className="mdk-hero-control-scale">
        <span>{copy.low}</span>
        <span>{copy.high}</span>
      </span>
    </label>
  )
}

export function SceneProgress() {
  const [value, setValue] = useState(sceneState.explored)

  useEffect(() => subscribeScene(() => setValue(sceneState.explored)), [])

  return (
    <a className="mdk-progress" href="#cierre">
      <span className="mdk-progress-label">Diagnóstico listo</span>
      <span className="mdk-progress-value">{value}%</span>
    </a>
  )
}
