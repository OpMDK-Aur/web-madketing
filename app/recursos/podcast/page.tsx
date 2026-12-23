import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PodcastHero } from "@/components/recursos/podcast/podcast-hero"
import { PodcastEpisodes } from "@/components/recursos/podcast/podcast-episodes"
import { PodcastCTA } from "@/components/recursos/podcast/podcast-cta"

export const metadata = {
  title: "Ventas Desde Adentro - Podcast | MDK",
  description: "El podcast de ventas B2B donde hablamos de estrategia comercial, tecnología, AI y todo lo que necesitás para escalar tu equipo de ventas.",
}

export default function PodcastPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PodcastHero />
      <PodcastEpisodes />
      <PodcastCTA />
      <Footer />
    </main>
  )
}
