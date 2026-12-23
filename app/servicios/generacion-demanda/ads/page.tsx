import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AdsHero } from "@/components/servicios/ads/ads-hero"
import { AdsProblem } from "@/components/servicios/ads/ads-problem"
import { AdsChannels } from "@/components/servicios/ads/ads-channels"
import { AdsProcess } from "@/components/servicios/ads/ads-process"
import { AdsBenefits } from "@/components/servicios/ads/ads-benefits"
import { AdsCTA } from "@/components/servicios/ads/ads-cta"

export const metadata: Metadata = {
  title: "Ads | Generación de Demanda | MDK",
  description: "Campañas de publicidad digital que generan leads calificados. Google Ads, Meta Ads, LinkedIn Ads y más. Performance marketing orientado a resultados comerciales.",
}

export default function AdsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <AdsHero />
      <AdsProblem />
      <AdsChannels />
      <AdsProcess />
      <AdsBenefits />
      <AdsCTA />
      <Footer />
    </main>
  )
}
