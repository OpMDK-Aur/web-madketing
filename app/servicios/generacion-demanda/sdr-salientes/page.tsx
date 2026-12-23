import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SDRHero } from "@/components/servicios/sdr/sdr-hero"
import { SDRProblem } from "@/components/servicios/sdr/sdr-problem"
import { SDRProcess } from "@/components/servicios/sdr/sdr-process"
import { SDRBenefits } from "@/components/servicios/sdr/sdr-benefits"
import { SDRCTA } from "@/components/servicios/sdr/sdr-cta"

export const metadata: Metadata = {
  title: "SDR Salientes | Generación de Demanda | MDK",
  description: "Equipo de SDRs especializados que prospectan, califican y agendan reuniones con tus clientes ideales. Más pipeline, menos carga operativa para tu equipo comercial.",
}

export default function SDRSalientesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <SDRHero />
      <SDRProblem />
      <SDRProcess />
      <SDRBenefits />
      <SDRCTA />
      <Footer />
    </main>
  )
}
