import type { Metadata } from "next"
import { ValidacionLanding } from "@/components/validacion/validacion-landing"
import { ecommerceResultados } from "@/components/validacion/content"

export const metadata: Metadata = {
  title: ecommerceResultados.title,
  description: ecommerceResultados.description,
  robots: { index: false, follow: false },
}

export default function EcommerceResultadosPage() {
  return <ValidacionLanding content={ecommerceResultados} />
}
