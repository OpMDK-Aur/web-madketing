import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContentHero } from "@/components/servicios/contenido/content-hero"
import { ContentProblem } from "@/components/servicios/contenido/content-problem"
import { ContentTypes } from "@/components/servicios/contenido/content-types"
import { ContentProcess } from "@/components/servicios/contenido/content-process"
import { ContentBenefits } from "@/components/servicios/contenido/content-benefits"
import { ContentCta } from "@/components/servicios/contenido/content-cta"

export const metadata = {
  title: "Contenido & UGC | MDK - Tech Sales Company",
  description: "Creamos contenido que genera demanda real. Estrategia de contenido B2B, UGC y video marketing para llenar tu pipeline de oportunidades calificadas.",
}

export default function ContentUGCPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <ContentHero />
      <ContentProblem />
      <ContentTypes />
      <ContentProcess />
      <ContentBenefits />
      <ContentCta />
      <Footer />
    </main>
  )
}
