export const DEFAULT_AGENDA_URL = "https://api.leadconnectorhq.com/widget/booking/29W5obJRlQoAsHILrt5h"
export const PUBLIC_AGENDA_URL = "https://api.leadconnectorhq.com/widget/bookings/diagnostico-mdk-validacion"
export const GHL_FORM_EMBED_SRC = "https://link.msgsndr.com/js/form_embed.js"

export type AgendaLead = {
  nombreCompleto?: string
  email?: string
  telefono?: string
}

export type AgendaUtms = {
  utm_source: string
  utm_medium: string
  utm_campaign: string
  utm_content: string
  utm_term: string
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const

export function getAgendaBaseUrl() {
  return (process.env.NEXT_PUBLIC_AGENDA_URL || DEFAULT_AGENDA_URL).trim()
}

export function readAgendaUtms(): AgendaUtms {
  const empty: AgendaUtms = {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    utm_term: "",
  }

  if (typeof window === "undefined") return empty

  const params = new URLSearchParams(window.location.search)
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_content: params.get("utm_content") || "",
    utm_term: params.get("utm_term") || "",
  }
}

export function isGhlAgendaUrl(url: string) {
  if (!url) return false
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, "")
    return (
      host.includes("leadconnectorhq.com") ||
      host.includes("msgsndr.com") ||
      parsed.pathname.includes("/widget/booking/")
    )
  } catch {
    return /leadconnectorhq\.com|msgsndr\.com|\/widget\/booking\//i.test(url)
  }
}

function splitNombre(nombreCompleto: string) {
  const parts = nombreCompleto.trim().split(/\s+/).filter(Boolean)
  return {
    firstName: parts[0] || "",
    lastName: parts.slice(1).join(" "),
  }
}

export function getAgendaUrl(
  servicio?: string,
  utms?: Partial<AgendaUtms>,
  datosForm?: AgendaLead,
) {
  const baseUrl = getAgendaBaseUrl()
  if (!baseUrl) return ""

  try {
    const url = new URL(baseUrl)
    const resolvedUtms = utms || readAgendaUtms()

    for (const key of UTM_KEYS) {
      const value = resolvedUtms[key]
      if (value) url.searchParams.set(key, value)
    }
    if (servicio) url.searchParams.set("servicio", servicio)

    const nombre = datosForm?.nombreCompleto?.trim() || ""
    const email = datosForm?.email?.trim() || ""
    const phone = datosForm?.telefono?.trim() || ""

    if (isGhlAgendaUrl(baseUrl)) {
      const { firstName, lastName } = splitNombre(nombre)
      if (firstName) url.searchParams.set("first_name", firstName)
      if (lastName) url.searchParams.set("last_name", lastName)
      if (email) url.searchParams.set("email", email)
      if (phone) url.searchParams.set("phone", phone)
    } else {
      if (nombre) url.searchParams.set("name", nombre)
      if (email) url.searchParams.set("email", email)
    }

    return url.toString()
  } catch {
    return baseUrl
  }
}

export function buildAgendaUrl(servicio?: string, lead?: AgendaLead) {
  return getAgendaUrl(servicio, readAgendaUtms(), lead)
}
