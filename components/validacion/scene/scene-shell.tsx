import type { ReactNode } from "react"
import type { SceneId } from "./scene-store"

export function SceneShell({ children }: { scene: SceneId; children: ReactNode }) {
  return children
}
