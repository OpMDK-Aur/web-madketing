"use client"

import { useEffect } from "react"
import { GHL_FORM_EMBED_SRC } from "@/components/validacion/agenda"
import { isGhlBookingMessage } from "@/components/validacion/attrib"

export function GhlAgendaEmbed({ src }: { src: string }) {
  useEffect(() => {
    const existing = document.querySelector(`script[src="${GHL_FORM_EMBED_SRC}"]`)
    if (!existing) {
      const script = document.createElement("script")
      script.src = GHL_FORM_EMBED_SRC
      script.async = true
      document.body.appendChild(script)
    }

    const onMessage = (event: MessageEvent) => {
      if (!isGhlBookingMessage(event)) return
      const target = window.top && window.top !== window.self ? window.top : window
      target.location.href = "/validacion/gracias"
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  return (
    <iframe
      title="Elegí tu horario"
      src={src}
      scrolling="no"
      className="h-[760px] w-full rounded-xl border border-zinc-800 bg-zinc-950"
      loading="lazy"
    />
  )
}
