export type SceneId = "s1" | "s2" | "s3" | "s4"

export type SceneState = {
  id: SceneId
  scroll: number
  control: number
  mode: number
  demoStep: number
  qualified: number
  calc: number
  answers: number[]
  explored: number
  pointerX: number
  pointerY: number
  pointerActive: boolean
}

const listeners = new Set<() => void>()

export const sceneState: SceneState = {
  id: "s1",
  scroll: 0,
  control: 0.35,
  mode: 0,
  demoStep: 0,
  qualified: 1,
  calc: 0.4,
  answers: [0, 0, 0, 0, 0, 0],
  explored: 8,
  pointerX: 0.7,
  pointerY: 0.4,
  pointerActive: false,
}

export function setScene(patch: Partial<SceneState>) {
  Object.assign(sceneState, patch)
  listeners.forEach((listener) => listener())
}

export function setPointer(pointerX: number, pointerY: number) {
  sceneState.pointerX = pointerX
  sceneState.pointerY = pointerY
  sceneState.pointerActive = true
}

export function subscribeScene(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function bumpExplored(amount: number) {
  const next = Math.min(100, Math.round(sceneState.explored + amount))
  if (next !== sceneState.explored) setScene({ explored: next })
}
