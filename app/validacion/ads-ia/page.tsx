import type { Metadata } from "next"
import { S2AdsIaLanding } from "@/components/validacion/s2-ads-ia-landing"

export const metadata: Metadata = {
  title: "Ads + IA | Validación | MDK",
  description:
    "Vos ponés la inversión. En esa guerra, perdés vos.",
  robots: { index: false, follow: false },
}

export default function AdsIaPage() {
  return <S2AdsIaLanding />
}
