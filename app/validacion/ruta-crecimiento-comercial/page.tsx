import type { Metadata } from "next"
import { S4RccLanding } from "@/components/validacion/s4-rcc-landing"

export const metadata: Metadata = {
  title: "Ruta de Crecimiento Comercial | Validación | MDK",
  description:
    "Tu próximo CRM va a registrar, con más prolijidad, las mismas visitas y el mismo mix que hoy decide cada vendedor.",
  robots: { index: false, follow: false },
}

export default function RutaCrecimientoComercialPage() {
  return <S4RccLanding />
}
