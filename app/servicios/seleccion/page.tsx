import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SeleccionHero } from "@/components/servicios/seleccion/seleccion-hero"
import { SeleccionVendedores } from "@/components/servicios/seleccion/seleccion-vendedores"
import { SeleccionMarketing } from "@/components/servicios/seleccion/seleccion-marketing"
import { SeleccionAI } from "@/components/servicios/seleccion/seleccion-ai"
import { SeleccionProcess } from "@/components/servicios/seleccion/seleccion-process"
import { SeleccionCTA } from "@/components/servicios/seleccion/seleccion-cta"

export const metadata = {
  title: "Selección de Talento Comercial | MDK",
  description: "Reclutamos vendedores, especialistas en marketing y expertos en AI para tu equipo comercial. Perfiles validados y listos para generar resultados.",
}

export default function SeleccionPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <SeleccionHero />
      <SeleccionVendedores />
      <SeleccionMarketing />
      <SeleccionAI />
      <SeleccionProcess />
      <SeleccionCTA />
      <Footer />
    </main>
  )
}
