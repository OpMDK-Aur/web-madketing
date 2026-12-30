import type { Metadata } from "next"
import { S4RccLanding } from "@/components/validacion/s4-rcc-landing"

export const metadata: Metadata = {
  title: "Ruta de Crecimiento Comercial | Validación | MDK",
  description:
    "Che, ¿y esto qué nos generó?",
  robots: { index: false, follow: false },
}

export default function RutaCrecimientoComercialPage() {
  return <S4RccLanding />
}
