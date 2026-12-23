import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { GuiasHero } from "@/components/recursos/guias/guias-hero"
import { GuiasList } from "@/components/recursos/guias/guias-list"
import { GuiasCTA } from "@/components/recursos/guias/guias-cta"

export const metadata = {
  title: "Guías y Recursos Descargables | MDK",
  description: "Playbooks, checklists y guías descargables para mejorar tu proceso comercial. Recursos gratuitos basados en experiencia real.",
}

export default function GuiasPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <GuiasHero />
      <GuiasList />
      <GuiasCTA />
      <Footer />
    </main>
  )
}
