import type { Metadata } from "next"
import { S1ProspeccionLanding } from "@/components/validacion/s1-prospeccion-landing"

export const metadata: Metadata = {
  title: "Prospección B2B | Validación | MDK",
  description:
    "Cada lunes tu equipo comercial arranca la semana con un Excel lleno de leads y una agenda vacía de reuniones.",
  robots: { index: false, follow: false },
}

export default function ProspeccionB2bPage() {
  return <S1ProspeccionLanding />
}
