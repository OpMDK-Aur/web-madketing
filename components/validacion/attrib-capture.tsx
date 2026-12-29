"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { captureLandingAttribution } from "@/components/validacion/attrib"

const SERVICIO_BY_PATH: Record<string, string> = {
  "/validacion/prospeccion-b2b": "prospeccion-b2b",
  "/validacion/ads-ia": "ads-ia",
  "/validacion/ecommerce-resultados": "ecommerce-resultados",
  "/validacion/ruta-crecimiento-comercial": "ruta-crecimiento-comercial",
}

export function AttribCapture() {
  const pathname = usePathname()

  useEffect(() => {
    if (!pathname?.startsWith("/validacion/") || pathname === "/validacion/gracias") return
    captureLandingAttribution(SERVICIO_BY_PATH[pathname])
  }, [pathname])

  return null
}
