import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { NosotrosHero } from "@/components/nosotros/nosotros-hero"
import { NosotrosTimeline } from "@/components/nosotros/nosotros-timeline"
import { NosotrosEquipo } from "@/components/nosotros/nosotros-equipo"
import { NosotrosPremios } from "@/components/nosotros/nosotros-premios"
import { NosotrosCTA } from "@/components/nosotros/nosotros-cta"

export const metadata = {
  title: "Nosotros | MDK Tech Sales Company",
  description: "Conocé quiénes somos y el equipo detrás de MDK. Más de 8 años ayudando a empresas a profesionalizar su gestión comercial con tecnología e IA.",
}

export default function NosotrosPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <NosotrosHero />
      <NosotrosTimeline />
      <NosotrosEquipo />
      <NosotrosPremios />
      <NosotrosCTA />
      <Footer />
    </main>
  )
}
