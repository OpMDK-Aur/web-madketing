import type { Metadata } from "next"
import { S1ProspeccionLanding } from "@/components/validacion/s1-prospeccion-landing"

export const metadata: Metadata = {
  title: "Prospección B2B | Validación | MDK",
  description:
    "Excel lleno de leads. Agenda vacía de reuniones.",
  robots: { index: false, follow: false },
}

export default function ProspeccionB2bPage() {
  return <S1ProspeccionLanding />
}
