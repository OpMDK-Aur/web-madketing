"use client"

import { useEffect, useState } from "react"
import { sceneState, subscribeScene, type SceneId } from "./scene-store"

const COPY: Record<SceneId, { label: string; prefix?: string; suffix?: string }> = {
  s1: { label: "Reuniones con decisores" },
  s2: { label: "Costo por venta", prefix: "US$ " },
  s3: { label: "Riesgo de tu lado", suffix: "%" },
  s4: { label: "Etapa de la ruta" },
}

function figureValue(scene: SceneId) {
  if (scene === "s1") return Math.round(3 + sceneState.control * 21)
  if (scene === "s2") return Math.max(180, Math.round(920 - sceneState.control * 280 - sceneState.demoStep * 90 - sceneState.qualified * 30))
  if (scene === "s3") return sceneState.mode > 0.5 ? 46 : 92
  return Math.round(1 + sceneState.control * 3)
}

export function HeroFigure({ scene }: { scene: SceneId }) {
  const [value, setValue] = useState(figureValue(scene))
  const copy = COPY[scene]

  useEffect(() => subscribeScene(() => setValue(figureValue(scene))), [scene])

  return (
    <div className="mdk-hero-figure" aria-live="polite">
      <p className="mdk-hero-figure-kicker">Ejemplo ilustrativo</p>
      <p className="mdk-hero-figure-label">{copy.label}</p>
      <p className="mdk-hero-figure-value tabular-nums">
        {copy.prefix}
        {value}
        {copy.suffix}
      </p>
    </div>
  )
}
