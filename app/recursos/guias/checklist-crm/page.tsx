import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ChecklistCRMDocument } from "@/components/recursos/guias/checklist-crm-document"

export const metadata: Metadata = {
  title: "Checklist de Implementación CRM | MDK",
  description: "Los 47 pasos para implementar tu CRM correctamente y que tu equipo realmente lo use. Guía completa con checklist descargable.",
}

export default function ChecklistCRMPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <ChecklistCRMDocument />
      <Footer />
    </main>
  )
}
