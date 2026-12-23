"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown, Sparkles } from "lucide-react"
import { Logo } from "@/components/logo"

const servicesMenu = [
  {
    category: "GENERACIÓN DE DEMANDA",
    items: [
      { name: "Ads", href: "/servicios/generacion-demanda/ads" },
      { name: "Contenido & UGC", href: "/servicios/generacion-demanda/contenido-ugc" },
      { name: "SEO | GEO", href: "/servicios/generacion-demanda/seo-geo" },
      { name: "SDR Salientes", href: "/servicios/generacion-demanda/sdr-salientes" }
    ]
  },
  {
    category: "CONSULTORÍA & FORMACIÓN",
    items: [
      { name: "Optimus-SMI", href: "/servicios/consultoria-formacion/optimus" },
      { name: "Revenue Operations", href: "/servicios/consultoria-formacion/revenue-operations" },
      { name: "Capacitación Equipos", href: "/servicios/consultoria-formacion/capacitacion" }
    ]
  },
  {
    category: "TECNOLOGÍA",
    items: [
      { name: "Integraciones", href: "/servicios/tecnologia/integraciones" },
      { name: "AI Workflows & Agentes", href: "/servicios/tecnologia/ai-workflows" },
      { name: "BI", href: "/servicios/tecnologia/bi" }
    ]
  },
  {
    category: "AI SALES",
    isNew: true,
    items: [
      { name: "AI Sales Pods", href: "/servicios/ai-sales" },
      { name: "AI + Human", href: "/servicios/ai-sales#como-funciona" }
    ]
  }
]

const recursosMenu = [
  { name: "Podcast - Ventas Desde Adentro", href: "/recursos/podcast", description: "Conversaciones sobre ventas, tecnología y growth" },
  { name: "Blog", href: "/recursos/blog", description: "Artículos y análisis sobre gestión comercial" },
  { name: "Guías", href: "/recursos/guias", description: "Recursos descargables para tu equipo" }
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false)
  const [isRecursosOpen, setIsRecursosOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-foreground hover:text-foreground/90 transition-colors">
              <Logo className="h-8 w-auto" />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Soluciones Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors py-4">
                Soluciones
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              
              {/* Mega Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-card border border-border rounded-xl shadow-2xl p-6 min-w-[800px]">
                  {/* Services Section */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">Servicios</span>
                    </div>
                    <div className="grid grid-cols-5 gap-6">
                      {servicesMenu.map((service) => (
                        <div key={service.category}>
                          <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                            {service.category}
                            {service.isNew && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-primary/20 text-primary">
                                <Sparkles className="h-2.5 w-2.5" />
                                Nuevo
                              </span>
                            )}
                          </h4>
                          <ul className="space-y-2">
                            {service.items.map((item) => (
                              <li key={item.name}>
                                <a 
                                  href={item.href} 
                                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                >
                                  {item.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Product Section */}
                  <div className="pt-4 border-t border-border">
                    <a 
                      href="/producto/aurelia" 
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors group/product"
                    >
                      <div>
                        <span className="text-xs font-semibold text-primary uppercase tracking-wider">Producto</span>
                        <p className="text-sm text-foreground font-medium mt-1">
                          Aurelia - Agente IA para WhatsApp
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Responde, califica y organiza leads automáticamente
                        </p>
                      </div>
                      <ChevronDown className="h-4 w-4 -rotate-90 text-muted-foreground group-hover/product:text-primary transition-colors" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <a href="/nosotros" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Nosotros
            </a>
            
            {/* Recursos Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors py-4">
                Recursos
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              
              <div className="absolute top-full right-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-card border border-border rounded-xl shadow-2xl p-4 min-w-[280px]">
                  <div className="space-y-1">
                    {recursosMenu.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="block p-3 rounded-lg hover:bg-muted transition-colors"
                      >
                        <span className="text-sm font-medium text-foreground">{item.name}</span>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              asChild
            >
              <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer">
                Agendar diagnóstico
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col gap-4">
              {/* Mobile Soluciones Accordion */}
              <div className="space-y-2">
                <button
                  onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
                  className="flex items-center justify-between w-full text-sm font-medium text-foreground"
                >
                  Soluciones
                  <ChevronDown className={`h-4 w-4 transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isSolutionsOpen && (
                  <div className="pl-3 space-y-4 pt-2">
                    {/* Services */}
                    <div className="space-y-3">
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">Servicios</span>
                      {servicesMenu.map((service) => (
                        <div key={service.category} className="space-y-1">
                          <h4 className="text-xs font-medium text-foreground uppercase tracking-wider flex items-center gap-2">
                            {service.category}
                            {service.isNew && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-primary/20 text-primary">
                                Nuevo
                              </span>
                            )}
                          </h4>
                          <ul className="space-y-1 pl-2">
                            {service.items.map((item) => (
                              <li key={item.name}>
                                <a 
                                  href={item.href}
                                  onClick={() => setIsOpen(false)}
                                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                >
                                  {item.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    
                    {/* Product */}
                    <div className="pt-2 border-t border-border">
                      <a 
                        href="/producto/aurelia"
                        onClick={() => setIsOpen(false)}
                        className="block"
                      >
                        <span className="text-xs font-semibold text-primary uppercase tracking-wider">Producto</span>
                        <p className="text-sm text-muted-foreground mt-1">Aurelia - Agente IA para WhatsApp</p>
                      </a>
                    </div>
                  </div>
                )}
              </div>
              
              <a 
                href="/nosotros" 
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Nosotros
              </a>
              
              {/* Mobile Recursos Accordion */}
              <div className="space-y-2">
                <button
                  onClick={() => setIsRecursosOpen(!isRecursosOpen)}
                  className="flex items-center justify-between w-full text-sm font-medium text-foreground"
                >
                  Recursos
                  <ChevronDown className={`h-4 w-4 transition-transform ${isRecursosOpen ? 'rotate-180' : ''}`} />
                </button>

                {isRecursosOpen && (
                  <div className="pl-3 space-y-2 pt-1">
                    {recursosMenu.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90 w-full"
                asChild
              >
                <a href="https://calendar.app.google/DRMzwKP9XjryxiRT6" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
                  Agendar diagnóstico
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
