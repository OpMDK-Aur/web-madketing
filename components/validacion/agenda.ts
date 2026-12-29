export const DEFAULT_AGENDA_URL = "https://calendar.app.google/DUs6tejUYhL5Uzdv9"

export type AgendaLead = {
  nombreCompleto: string
  email: string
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

export function buildAgendaUrl(servicio?: string, lead?: AgendaLead) {
  const baseUrl = getAgendaBaseUrl()
  if (!baseUrl) return ""

  try {
    const url = new URL(baseUrl)
    const utms = readAgendaUtms()

    for (const key of UTM_KEYS) {
      if (utms[key]) url.searchParams.set(key, utms[key])
    }
    if (servicio) url.searchParams.set("servicio", servicio)

    const name = lead?.nombreCompleto.trim() || ""
    const email = lead?.email.trim() || ""
    if (name) url.searchParams.set("name", name)
    if (email) url.searchParams.set("email", email)

    return url.toString()
  } catch {
    return baseUrl
  }
}

export function buildAgendaEmbedUrl(baseUrl: string, lead: AgendaLead) {
  if (!baseUrl) return ""

  try {
    const url = new URL(baseUrl)
    const host = url.hostname.replace(/^www\./, "")
    const name = lead.nombreCompleto.trim()
    const email = lead.email.trim()

    if (name) {
      url.searchParams.set("name", name)
    }
    if (email) {
      url.searchParams.set("email", email)
    }

    if (host.includes("cal.com")) {
      url.searchParams.set("embed", "true")
      url.searchParams.set("layout", "month_view")
    }

    if (host.includes("calendly.com")) {
      url.searchParams.set("hide_gdpr_banner", "1")
      if (name) url.searchParams.set("name", name)
    }

    return url.toString()
  } catch {
    return baseUrl
  }
}

export function agendaProviderOrigin() {
  const base = getAgendaBaseUrl()
  if (!base) return ""
  try {
    return new URL(base).origin
  } catch {
    return ""
  }
}

export function isAgendaBookedMessage(event: MessageEvent) {
  const allowed = agendaProviderOrigin()
  if (!allowed || event.origin !== allowed) return false

  const data = event.data
  if (!data) return false

  if (typeof data === "string") {
    return /calendly\.event_scheduled|bookingSuccessful/i.test(data)
  }

  if (typeof data !== "object") return false

  const payload = data as Record<string, unknown>
  const type = String(payload.event || payload.type || payload.action || "")

  if (type === "calendly.event_scheduled") return true
  if (payload.originator === "CAL" && /bookingSuccessful/i.test(type)) return true
  if (/bookingSuccessful|event_scheduled|appointment[_-]?booked|booking_created/i.test(type)) {
    return true
  }

  return false
}
