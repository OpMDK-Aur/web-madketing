import type { Metadata } from "next"
import { Suspense } from "react"
import { GraciasAgenda } from "@/components/validacion/gracias-agenda"

export const metadata: Metadata = {
  title: "Diagnóstico agendado | Validación | MDK",
  description: "Tu diagnóstico quedó agendado.",
  robots: { index: false, follow: false },
}

export default function GraciasPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#141414]" />}>
      <GraciasAgenda />
    </Suspense>
  )
}
