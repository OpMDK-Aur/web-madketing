"use client"

import { useState } from "react"
import Image from "next/image"
import { Clock, ArrowRight, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = ["Todos", "Ventas", "Tecnología", "AI", "RevOps", "Marketing", "Gestión"]

const articles = [
  {
    id: 0,
    title: "Tu empresa creció, pero tu proceso comercial no",
    excerpt: "Muchas empresas tienen más clientes, vendedores, canales y oportunidades que antes, pero siguen vendiendo con la lógica de cuando eran chicas. Ahí aparece la restricción comercial.",
    category: "Ventas",
    readTime: "9 min",
    date: "29 May 2026",
    featured: true,
    slug: "proceso-comercial-heredado",
    image: "/images/blog/proceso-comercial-heredado.png"
  },
  {
    id: 1,
    title: "Guía completa de Revenue Operations para PyMEs en 2024",
    excerpt: "Todo lo que necesitás saber para implementar RevOps en tu empresa: desde la estructura del equipo hasta las métricas que importan.",
    category: "RevOps",
    readTime: "12 min",
    date: "20 Feb 2024",
    featured: false,
    slug: "guia-revenue-operations-pymes"
  },
  {
    id: 2,
    title: "Cómo usar ChatGPT para ventas B2B (sin parecer un robot)",
    excerpt: "Prompts probados y flujos de trabajo para integrar AI en tu proceso de ventas sin perder el toque personal.",
    category: "AI",
    readTime: "8 min",
    date: "15 Feb 2024",
    featured: false,
    slug: "chatgpt-ventas-b2b"
  },
  {
    id: 3,
    title: "Cómo calificar leads comerciales para que tu equipo deje de perseguir oportunidades equivocadas",
    excerpt: "Muchas empresas generan consultas, pero no todas las consultas tienen el mismo valor comercial. Calificar leads permite ordenar la atención y evitar que los vendedores trabajen oportunidades sin necesidad clara.",
    category: "Ventas",
    readTime: "10 min",
    date: "9 Jun 2026",
    featured: false,
    slug: "como-calificar-leads-comerciales",
    image: "/images/blog/como-calificar-leads-comerciales.png"
  },
  {
    id: 4,
    title: "Por qué tu CRM no funciona y cómo solucionarlo",
    excerpt: "Muchas empresas implementan un CRM esperando ordenar la gestión comercial, pero terminan usando la herramienta como una agenda incompleta. El problema aparece cuando el CRM no refleja cómo vende realmente el equipo.",
    category: "Tecnología",
    readTime: "9 min",
    date: "9 Jun 2026",
    featured: false,
    slug: "por-que-crm-no-funciona",
  },
  {
    id: 5,
    title: "Métricas de ventas: las 7 que de verdad ayudan a gestionar",
    excerpt: "Un gerente comercial puede tener muchos datos y, aun así, poca claridad para decidir. La clave está en elegir indicadores que muestren qué pasa en el proceso y dónde se pierden oportunidades.",
    category: "Gestión",
    readTime: "8 min",
    date: "9 Jun 2026",
    featured: false,
    slug: "metricas-ventas-importantes"
  },
  {
    id: 6,
    title: "Automatización de marketing para B2B: por dónde empezar",
    excerpt: "Una guía práctica para implementar tu primera automatización de marketing sin gastar una fortuna.",
    category: "Marketing",
    readTime: "11 min",
    date: "28 Ene 2024",
    featured: false,
    slug: "automatizacion-marketing-b2b"
  },
]

export function BlogArticles() {
  const [activeCategory, setActiveCategory] = useState("Todos")
  
  const filteredArticles = activeCategory === "Todos" 
    ? articles 
    : articles.filter(a => a.category === activeCategory)
  
  const featuredArticle = filteredArticles.find(a => a.featured)
  const regularArticles = filteredArticles.filter(a => !a.featured)
  
  return (
    <section className="py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="flex items-center gap-2 flex-wrap mb-12">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        {/* Featured + Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Featured */}
          {featuredArticle && (
            <a
              href={`/recursos/blog/${featuredArticle.slug}`}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all lg:row-span-2"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {(featuredArticle as any).image ? (
                  <Image
                    src={(featuredArticle as any).image}
                    alt={featuredArticle.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                    {featuredArticle.category}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {featuredArticle.readTime}
                  </span>
                </div>
                <h2 className="font-display text-2xl text-foreground uppercase mb-3 group-hover:text-primary transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="text-muted-foreground mb-4">
                  {featuredArticle.excerpt}
                </p>
                <span className="text-primary font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                  Leer artículo <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          )}
          
          {/* Regular articles */}
          <div className="space-y-6">
            {regularArticles.slice(0, 3).map((article) => (
              <a
                key={article.id}
                href={`/recursos/blog/${article.slug}`}
                className="group flex gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary/50 transition-all"
              >
                <div className="relative w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                  {(article as any).image && (
                    <Image
                      src={(article as any).image}
                      alt={article.title}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-primary font-medium">{article.category}</span>
                    <span className="text-xs text-muted-foreground">{article.readTime}</span>
                  </div>
                  <h3 className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
        
        {/* More articles grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularArticles.slice(3).map((article) => (
            <a
              key={article.id}
              href={`/recursos/blog/${article.slug}`}
              className="group bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-all"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-primary font-medium">{article.category}</span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {article.readTime}
                </span>
              </div>
              <h3 className="font-medium text-foreground group-hover:text-primary transition-colors mb-2">
                {article.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {article.excerpt}
              </p>
            </a>
          ))}
        </div>
        
        {/* Load more */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="rounded-full">
            Ver más artículos
          </Button>
        </div>
      </div>
    </section>
  )
}
