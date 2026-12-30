export const LANDING_BY_SERVICIO = {
  "prospeccion-b2b": "validacion-prospeccion-b2b",
  "ads-ia": "validacion-ads-ia",
  "ecommerce-resultados": "validacion-ecommerce-resultados",
  "ruta-crecimiento-comercial": "validacion-ruta-crecimiento-comercial",
} as const

const KNOWN_LANDINGS = new Set<string>(Object.values(LANDING_BY_SERVICIO))

export function getLandingTag(servicio?: string) {
  if (!servicio) return ""
  return LANDING_BY_SERVICIO[servicio as keyof typeof LANDING_BY_SERVICIO] ?? ""
}

export function sanitizeLandingTag(value: unknown) {
  const tag = typeof value === "string" ? value.trim() : ""
  return KNOWN_LANDINGS.has(tag) ? tag : ""
}
