import type { Metadata } from "next"
import { S2AdsIaLanding } from "@/components/validacion/s2-ads-ia-landing"

export const metadata: Metadata = {
  title: "Ads + IA | Validación | MDK",
  description:
    "Cada lead que marketing celebra y ventas descarta se paga dos veces: en pauta y en horas de tu equipo comercial.",
  robots: { index: false, follow: false },
}

export default function AdsIaPage() {
  return <S2AdsIaLanding />
}
