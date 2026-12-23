"use client"

import { useState } from "react"
import { Globe, MapPin, CheckCircle2 } from "lucide-react"

export function SEOServices() {
  const [activeTab, setActiveTab] = useState<"seo" | "geo">("seo")

  const seoServices = [
    {
      title: "Auditoría SEO Técnica",
      description: "Análisis profundo de tu sitio actual, velocidad, indexación y problemas crawleables"
    },
    {
      title: "Estrategia de Keywords",
      description: "Identificamos términos de alto intento de compra con volumen y bajo CVL para tu negocio"
    },
    {
      title: "Content Marketing",
      description: "Creamos contenido optimizado que clasifica Y convierte vendedores"
    },
    {
      title: "Link Building B2B",
      description: "Backlinks desde sitios relevantes que mejoran tu autoridad en la industria"
    },
    {
      title: "Optimización On-Page",
      description: "Metadatos, estructura H, mejora de crawleabilidad y experiencia de usuario"
    },
    {
      title: "Tracking & Reporting",
      description: "Reportes claros conectados con CRM mostrando ROI real del SEO"
    }
  ]

  const geoServices = [
    {
      title: "Google Business Optimization",
      description: "Perfil GBP totalmente optimizado, categorías correctas, datos limpios"
    },
    {
      title: "Local Citation Building",
      description: "Presencia en directorios relevantes con datos consistentes (NAP)"
    },
    {
      title: "Review Management",
      description: "Sistema para generar reviews positivas y gestionar reputación online"
    },
    {
      title: "Local Content Strategy",
      description: "Contenido específico por zona que rankea en búsquedas locales"
    },
    {
      title: "Location Pages Optimization",
      description: "Páginas por ciudad/zona optimizadas sin cannibalizar keywords"
    },
    {
      title: "Local Link Building",
      description: "Links de sitios locales y directorios relevantes para tu zona"
    }
  ]

  const currentServices = activeTab === "seo" ? seoServices : geoServices

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4 text-balance uppercase">
            NUESTRA ESTRATEGIA
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 justify-center mb-12">
          <button
            onClick={() => setActiveTab("seo")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium uppercase tracking-wide transition-all ${
              activeTab === "seo"
                ? "bg-gradient-mdk text-white"
                : "border border-border text-muted-foreground hover:border-primary hover:text-foreground"
            }`}
          >
            <Globe className="h-4 w-4" />
            SEO Nacional
          </button>
          <button
            onClick={() => setActiveTab("geo")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium uppercase tracking-wide transition-all ${
              activeTab === "geo"
                ? "bg-gradient-mdk text-white"
                : "border border-border text-muted-foreground hover:border-primary hover:text-foreground"
            }`}
          >
            <MapPin className="h-4 w-4" />
            GEO Local
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {currentServices.map((service, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-border bg-card/50 hover:border-primary/50 transition-all group"
            >
              <div className="flex items-start gap-3 mb-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <h3 className="font-semibold text-foreground">{service.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
