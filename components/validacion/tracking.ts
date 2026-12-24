export type ValidacionEventServicio = "s1" | "s2" | "s3" | "s4"

export function pushDataLayer(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(payload)
}

export function trackOnce(
  key: string,
  payload: Record<string, unknown>,
  seen: { current: boolean },
) {
  if (seen.current) return
  seen.current = true
  pushDataLayer(payload)
  void key
}
