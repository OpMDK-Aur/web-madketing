import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { RecursosHero } from "@/components/recursos/recursos-hero"
import { RecursosPodcasts } from "@/components/recursos/recursos-podcasts"
import { RecursosBlog } from "@/components/recursos/recursos-blog"
import { RecursosGuias } from "@/components/recursos/recursos-guias"
import { RecursosCTA } from "@/components/recursos/recursos-cta"

export const metadata = {
  title: "Recursos | MDK Tech Sales Company",
  description: "Podcasts, artículos y guías sobre ventas, tecnología e inteligencia artificial para equipos comerciales. Contenido gratuito para profesionalizar tu gestión comercial.",
}

export default function RecursosPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <RecursosHero />
      <RecursosPodcasts />
      <RecursosBlog />
      <RecursosGuias />
      <RecursosCTA />
      <Footer />
    </main>
  )
}
