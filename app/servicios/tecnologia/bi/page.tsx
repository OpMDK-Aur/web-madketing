import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BiHero } from "@/components/servicios/bi/bi-hero"
import { BiProblem } from "@/components/servicios/bi/bi-problem"
import { BiDashboards } from "@/components/servicios/bi/bi-dashboards"
import { BiProcess } from "@/components/servicios/bi/bi-process"
import { BiBenefits } from "@/components/servicios/bi/bi-benefits"
import { BiCta } from "@/components/servicios/bi/bi-cta"

export const metadata = {
  title: "Business Intelligence | MDK - Tech Sales Company",
  description: "Dashboards y reportes que te muestran exactamente dónde está el dinero. Visualizá tu pipeline, forecast y performance del equipo en tiempo real.",
}

export default function BiPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <BiHero />
      <BiProblem />
      <BiDashboards />
      <BiProcess />
      <BiBenefits />
      <BiCta />
      <Footer />
    </main>
  )
}
