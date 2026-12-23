import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AIWorkflowsHero } from "@/components/servicios/ai-workflows/ai-workflows-hero"
import { AIWorkflowsProblem } from "@/components/servicios/ai-workflows/ai-workflows-problem"
import { AIWorkflowsTypes } from "@/components/servicios/ai-workflows/ai-workflows-types"
import { AIWorkflowsProcess } from "@/components/servicios/ai-workflows/ai-workflows-process"
import { AIWorkflowsBenefits } from "@/components/servicios/ai-workflows/ai-workflows-benefits"
import { AIWorkflowsCTA } from "@/components/servicios/ai-workflows/ai-workflows-cta"

export const metadata = {
  title: "AI Workflows & Agentes | MDK - Tech Sales Company",
  description: "Automatizamos tareas repetitivas y creamos agentes de AI personalizados para que tu equipo comercial se enfoque en vender.",
}

export default function AIWorkflowsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <AIWorkflowsHero />
      <AIWorkflowsProblem />
      <AIWorkflowsTypes />
      <AIWorkflowsProcess />
      <AIWorkflowsBenefits />
      <AIWorkflowsCTA />
      <Footer />
    </main>
  )
}
