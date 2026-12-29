export const ATTRIB_KEY = "mdk_attrib"
export const CONFIRM_GUARD_KEY = "mdk_agenda_confirmada"
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000

export const ATTRIB_FIELDS = [
  "servicio",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "urlOrigen",
] as const

export type AttribField = (typeof ATTRIB_FIELDS)[number]

export type Attribution = Record<AttribField, string> & {
  timestamp: number
}

const EMPTY: Attribution = {
  servicio: "",
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
  utm_term: "",
  urlOrigen: "",
  timestamp: 0,
}

function readStore(store: Storage | undefined): Attribution | null {
  if (!store) return null
  try {
    const raw = store.getItem(ATTRIB_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Attribution>
    return {
      servicio: String(parsed.servicio || ""),
      utm_source: String(parsed.utm_source || ""),
      utm_medium: String(parsed.utm_medium || ""),
      utm_campaign: String(parsed.utm_campaign || ""),
      utm_content: String(parsed.utm_content || ""),
      utm_term: String(parsed.utm_term || ""),
      urlOrigen: String(parsed.urlOrigen || ""),
      timestamp: Number(parsed.timestamp || 0),
    }
  } catch {
    return null
  }
}

function writeStore(store: Storage | undefined, value: Attribution) {
  if (!store) return
  try {
    store.setItem(ATTRIB_KEY, JSON.stringify(value))
  } catch {
    // Storage can be blocked; attribution then depends on the query string.
  }
}

function mergeAttrib(current: Attribution | null, incoming: Partial<Attribution>): Attribution {
  const base = current || EMPTY
  const next: Attribution = { ...base, timestamp: Date.now() }
  for (const field of ATTRIB_FIELDS) {
    const value = incoming[field]
    if (value) next[field] = value
  }
  return next
}

export function readUrlAttrib(): Partial<Attribution> {
  if (typeof window === "undefined") return {}
  const params = new URLSearchParams(window.location.search)
  return {
    servicio: params.get("servicio") || "",
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_content: params.get("utm_content") || "",
    utm_term: params.get("utm_term") || "",
    urlOrigen: window.location.href,
  }
}

export function persistAttribution(incoming: Partial<Attribution>) {
  if (typeof window === "undefined") return
  const session = mergeAttrib(readStore(window.sessionStorage), incoming)
  const local = mergeAttrib(readStore(window.localStorage), incoming)
  writeStore(window.sessionStorage, session)
  writeStore(window.localStorage, local)
}

export function captureLandingAttribution(servicio?: string) {
  if (typeof window === "undefined") return
  const fromUrl = readUrlAttrib()
  const session = readStore(window.sessionStorage)
  const incoming: Partial<Attribution> = {}
  if (!session?.urlOrigen) incoming.urlOrigen = window.location.href
  if (servicio && !session?.servicio) incoming.servicio = servicio

  for (const field of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const) {
    if (!session?.[field] && fromUrl[field]) incoming[field] = fromUrl[field]
  }

  persistAttribution(incoming)
}

export function resolveAttribution(search: string) {
  const params = new URLSearchParams(search)
  const session = typeof window === "undefined" ? null : readStore(window.sessionStorage)
  const localRaw = typeof window === "undefined" ? null : readStore(window.localStorage)
  const local = localRaw && Date.now() - localRaw.timestamp <= MAX_AGE_MS ? localRaw : null

  const resolved = { ...EMPTY }
  let fromQuery = false
  let fromStorage = false

  for (const field of ATTRIB_FIELDS) {
    const queryValue = field === "urlOrigen" ? "" : params.get(field) || ""
    if (queryValue) {
      resolved[field] = queryValue
      fromQuery = true
      continue
    }
    if (session?.[field]) {
      resolved[field] = session[field]
      fromStorage = true
      continue
    }
    if (local?.[field]) {
      resolved[field] = local[field]
      fromStorage = true
    }
  }

  const fuente_atribucion = fromQuery ? "query" : fromStorage ? "storage" : "ninguna"
  return { ...resolved, fuente_atribucion }
}

export function markConfirmationSent() {
  try {
    window.sessionStorage.setItem(CONFIRM_GUARD_KEY, "1")
  } catch {
    // Ignore blocked storage.
  }
}

export function confirmationAlreadySent() {
  try {
    return window.sessionStorage.getItem(CONFIRM_GUARD_KEY) === "1"
  } catch {
    return false
  }
}

export function clearConfirmationGuard() {
  try {
    window.sessionStorage.removeItem(CONFIRM_GUARD_KEY)
  } catch {
    // Ignore blocked storage.
  }
}

export function isGhlBookingMessage(event: MessageEvent) {
  let originOk = false
  try {
    const host = new URL(event.origin).hostname
    originOk = host.includes("leadconnectorhq.com") || host.includes("msgsndr.com")
  } catch {
    originOk = false
  }
  if (!originOk) return false

  const data = event.data
  const text = typeof data === "string" ? data : JSON.stringify(data || {})
  return /booking|appointment|scheduled|confirm/i.test(text)
}
