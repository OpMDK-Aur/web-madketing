import { NextResponse } from "next/server"
import { sanitizeLandingTag } from "@/components/validacion/landing-tags"

const WEBHOOK_URL =
  process.env.N8N_DIAGNOSTICO_WEBHOOK_URL ||
  "https://n8n.madketing.io/webhook/4f3de018-f45d-4a79-97cd-c320e63876ca"

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Build the payload with individual fields
    const payload = {
      nombreCompleto: String(data.nombreCompleto || ""),
      email: String(data.email || ""),
      telefono: String(data.telefono || ""),
      nombreEmpresa: String(data.nombreEmpresa || ""),
      paginaWeb: String(data.paginaWeb || ""),
      posicion: String(data.posicion || ""),
      cantidadVendedores: String(data.cantidadVendedores || ""),
      urlOrigen: String(data.urlOrigen || ""),
      timestamp: String(data.timestamp || new Date().toISOString()),
      servicio: String(data.servicio || ""),
      landing: sanitizeLandingTag(data.landing),
      utm_source: String(data.utm_source || ""),
      utm_medium: String(data.utm_medium || ""),
      utm_campaign: String(data.utm_campaign || ""),
      utm_content: String(data.utm_content || ""),
      utm_term: String(data.utm_term || ""),
    }

    // Send data to webhook with proper headers
    const webhookResponse = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    })

    if (!webhookResponse.ok) {
      console.error("Webhook responded with", webhookResponse.status)
      return NextResponse.json({ success: false, error: "Failed to send data" }, { status: 502 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error sending to webhook:", error)
    return NextResponse.json({ success: false, error: "Failed to send data" }, { status: 500 })
  }
}
