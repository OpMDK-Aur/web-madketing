"use client"

import dynamic from "next/dynamic"
import type { ReactNode } from "react"
import type { SceneId } from "./scene-store"

const SceneCanvas = dynamic(() => import("./scene-canvas").then((mod) => mod.SceneCanvas), {
  ssr: false,
})

export function SceneShell({ scene, children }: { scene: SceneId; children: ReactNode }) {
  return (
    <>
      <SceneCanvas scene={scene} />
      {children}
    </>
  )
}
