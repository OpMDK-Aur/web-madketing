import type { Metadata } from "next"
import { ValidacionLanding } from "@/components/validacion/validacion-landing"
import { prospeccionB2b } from "@/components/validacion/content"

export const metadata: Metadata = {
  title: prospeccionB2b.title,
  description: prospeccionB2b.description,
  robots: { index: false, follow: false },
}

export default function ProspeccionB2bPage() {
  return <ValidacionLanding content={prospeccionB2b} />
}
