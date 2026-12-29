"use client"

import { useEffect, useRef } from "react"
import { LandingLogo } from "@/components/validacion/landing-logo"
import { MDK_PHONE_DISPLAY, MDK_WHATSAPP_URL } from "@/components/validacion/contact"
import {
  confirmationAlreadySent,
  isGhlBookingMessage,
  markConfirmationSent,
  resolveAttribution,
} from "@/components/validacion/attrib"
import { pushDataLayer } from "@/components/validacion/tracking"

function pushConfirmation() {
  if (confirmationAlreadySent()) return
  const attrib = resolveAttribution(window.location.search)
  pushDataLayer({
    event: "mdk_agenda_confirmada",
    servicio: attrib.servicio,
    utm_source: attrib.utm_source,
    utm_medium: attrib.utm_medium,
    utm_campaign: attrib.utm_campaign,
    utm_content: attrib.utm_content,
    utm_term: attrib.utm_term,
    fuente_atribucion: attrib.fuente_atribucion,
  })
  markConfirmationSent()
}

export function GraciasAgenda() {
  const sent = useRef(false)

  useEffect(() => {
    if (window.top && window.top !== window.self) {
      window.top.location.href = window.location.href
      return
    }

    if (!sent.current) {
      sent.current = true
      pushConfirmation()
    }

    const onMessage = (event: MessageEvent) => {
      if (!isGhlBookingMessage(event)) return
      pushConfirmation()
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  return (
    <main className="mdk-landing min-h-screen bg-[#141414] text-[#f0f0f0]">
      <div className="mdk-wrap flex min-h-screen flex-col justify-center py-16">
        <LandingLogo />
        <h1 className="mt-10 max-w-3xl font-display text-3xl leading-tight sm:text-5xl">
          Tu diagnóstico quedó agendado.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#d4d4d4]">
          Recibimos tu horario. El equipo revisa tus datos antes de la reunión y te llega la confirmación al mail.
          Si necesitás cambiar el horario, escribinos.
        </p>
        <a
          href={MDK_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex w-fit rounded-full bg-gradient-mdk px-5 py-3 text-sm font-semibold text-[#141414]"
        >
          WhatsApp {MDK_PHONE_DISPLAY}
        </a>
      </div>
    </main>
  )
}
