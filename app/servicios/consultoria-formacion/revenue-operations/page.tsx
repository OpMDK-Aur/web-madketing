import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { RevOpsHero } from "@/components/servicios/revops/revops-hero"
import { RevOpsProblem } from "@/components/servicios/revops/revops-problem"
import { RevOpsPillars } from "@/components/servicios/revops/revops-pillars"
import { RevOpsProcess } from "@/components/servicios/revops/revops-process"
import { RevOpsBenefits } from "@/components/servicios/revops/revops-benefits"
import { RevOpsCta } from "@/components/servicios/revops/revops-cta"

export const metadata = {
  title: "Revenue Operations | MDK - Tech Sales Company",
  description: "Alineamos marketing, ventas y customer success bajo una única estrategia de revenue. Procesos, tecnología y datos unificados para escalar tu operación comercial.",
}

export default function RevOpsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <RevOpsHero />
      <RevOpsProblem />
      <RevOpsPillars />
      <RevOpsProcess />
      <RevOpsBenefits />
      <RevOpsCta />
      <Footer />
    </main>
  )
}
