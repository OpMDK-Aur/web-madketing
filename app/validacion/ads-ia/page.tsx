import type { Metadata } from "next"
import { ValidacionLanding } from "@/components/validacion/validacion-landing"
import { adsIa } from "@/components/validacion/content"

export const metadata: Metadata = {
  title: adsIa.title,
  description: adsIa.description,
  robots: { index: false, follow: false },
}

export default function AdsIaPage() {
  return <ValidacionLanding content={adsIa} />
}
