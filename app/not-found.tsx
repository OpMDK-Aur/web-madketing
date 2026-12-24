"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Home, ArrowLeft, Search, MessageCircle, BookOpen, Headphones } from "lucide-react"
import { Logo } from "@/components/logo"

export default function NotFound() {
  const router = useRouter()
  const quickLinks = [
    { icon: Home, label: "Inicio", href: "/", description: "Volver a la página principal" },
    { icon: MessageCircle, label: "Contacto", href: "/#contacto", description: "Hablá con nosotros" },
    { icon: BookOpen, label: "Recursos", href: "/recursos/guias", description: "Guías y materiales" },
    { icon: Headphones, label: "Podcast", href: "/recursos/podcast", description: "Ventas Desde Adentro" },
  ]

  const popularServices = [
    { label: "Generación de Demanda", href: "/servicios/generacion-demanda/ads" },
    { label: "Revenue Operations", href: "/servicios/consultoria-formacion/revenue-operations" },
    { label: "AI Sales Pods", href: "/servicios/ai-sales" },
    { label: "Implementación CRM", href: "/servicios/consultoria-formacion/optimus" },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header minimal */}
      <header className="border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Logo className="h-8" />
          </Link>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Error visual */}
          <div className="relative mb-8">
            <div className="text-[180px] sm:text-[220px] font-display font-bold text-primary/10 leading-none select-none">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-gradient-mdk text-transparent bg-clip-text">
                <span className="text-6xl sm:text-8xl font-display font-bold">Oops!</span>
              </div>
            </div>
          </div>

          {/* Message */}
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Esta página no existe
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            Parece que el link que seguiste está roto o la página fue movida. 
            No te preocupes, te ayudamos a encontrar lo que buscás.
          </p>

          {/* Primary actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Ir al inicio
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver atrás
            </Button>
          </div>

          {/* Quick links grid */}
          <div className="border-t border-border pt-10">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
              Links rápidos
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group p-4 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all"
                >
                  <link.icon className="h-6 w-6 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <div className="font-medium text-foreground text-sm">{link.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">{link.description}</div>
                </Link>
              ))}
            </div>

            {/* Popular services */}
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Servicios populares
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {popularServices.map((service) => (
                <Link
                  key={service.label}
                  href={service.href}
                  className="px-4 py-2 rounded-full bg-card border border-border text-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
            <Search className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-2">
              ¿No encontrás lo que buscás?
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Contactanos y te ayudamos a encontrar la información que necesitás.
            </p>
            <Button asChild variant="outline" size="sm" className="rounded-full">
              <a href="https://wa.me/5493516888063" target="_blank" rel="noopener noreferrer">
                Escribinos por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </main>

      {/* Footer minimal */}
      <footer className="border-t border-border py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} MDK · Madketing S.R.L. · 
            <span className="text-primary ml-1">Google Partner Premier · Top 3%</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
