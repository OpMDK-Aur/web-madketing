export type AgendaLead = {
  nombreCompleto: string
  email: string
}

export function getAgendaBaseUrl() {
  return (process.env.NEXT_PUBLIC_AGENDA_URL || "").trim()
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
