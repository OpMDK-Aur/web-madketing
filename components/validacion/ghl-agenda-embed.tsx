"use client"

import { useEffect } from "react"
import { GHL_FORM_EMBED_SRC } from "@/components/validacion/agenda"

export function GhlAgendaEmbed({ src }: { src: string }) {
  useEffect(() => {
    const existing = document.querySelector(`script[src="${GHL_FORM_EMBED_SRC}"]`)
    if (existing) return

    const script = document.createElement("script")
    script.src = GHL_FORM_EMBED_SRC
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <iframe
      title="Elegí tu horario"
      src={src}
      className="h-[min(720px,70dvh)] w-full rounded-xl border border-zinc-800 bg-zinc-950"
      loading="lazy"
    />
  )
}
