import type { Metadata } from "next"
import { ValidacionLanding } from "@/components/validacion/validacion-landing"
import { rutaCrecimientoComercial } from "@/components/validacion/content"

export const metadata: Metadata = {
  title: rutaCrecimientoComercial.title,
  description: rutaCrecimientoComercial.description,
  robots: { index: false, follow: false },
}

export default function RutaCrecimientoComercialPage() {
  return <ValidacionLanding content={rutaCrecimientoComercial} />
}
