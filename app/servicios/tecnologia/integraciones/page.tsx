import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { IntegracionesHero } from "@/components/servicios/integraciones/integraciones-hero"
import { IntegracionesProblem } from "@/components/servicios/integraciones/integraciones-problem"
import { IntegracionesTypes } from "@/components/servicios/integraciones/integraciones-types"
import { IntegracionesStack } from "@/components/servicios/integraciones/integraciones-stack"
import { IntegracionesProcess } from "@/components/servicios/integraciones/integraciones-process"
import { IntegracionesBenefits } from "@/components/servicios/integraciones/integraciones-benefits"
import { IntegracionesCta } from "@/components/servicios/integraciones/integraciones-cta"

export const metadata = {
  title: "Integraciones de Sistemas | MDK - Tech Sales Company",
  description: "Conectamos tu CRM, ERP, herramientas de marketing y sistemas internos para que los datos fluyan automáticamente. Meta Ads + CRM, CRM + ERP y más.",
}

export default function IntegracionesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <IntegracionesHero />
      <IntegracionesProblem />
      <IntegracionesTypes />
      <IntegracionesStack />
      <IntegracionesProcess />
      <IntegracionesBenefits />
      <IntegracionesCta />
      <Footer />
    </main>
  )
}
