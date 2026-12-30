"use client"

import { Linkedin, Youtube, Instagram, MapPin, Mail, Phone } from "lucide-react"
import { Logo } from "@/components/logo"

const footerLinks = {
  soluciones: [
    { label: "Generación de Demanda", href: "/servicios/generacion-demanda/ads" },
    { label: "Consultoría", href: "/servicios/consultoria-formacion/optimus" },
    { label: "Tecnología", href: "/servicios/tecnologia/integraciones" },
    { label: "AI Sales Pods", href: "/servicios/ai-sales" },
  ],
  recursos: [
    { label: "Podcast", href: "/recursos/podcast" },
    { label: "Blog", href: "/recursos/blog" },
    { label: "Guías", href: "/recursos/guias" },
  ],
  empresa: [
    { label: "Nosotros", href: "/nosotros" },
    { label: "Contacto", href: "mailto:info@madketing.io" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-card border-t border-border" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Main content - 2 column layout */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          
          {/* Left: Brand + Contact */}
          <div className="flex flex-col sm:flex-row gap-8 lg:gap-12">
            {/* Logo + Description */}
            <div className="flex-shrink-0">
              <Logo className="h-7 w-auto text-foreground mb-3" />
              <p className="text-sm text-muted-foreground max-w-[240px] leading-relaxed">
                Tech Sales Company. Sistemas de ventas digitales para empresas en crecimiento.
              </p>
            </div>
            
            {/* Contact inline */}
            <div className="flex flex-col gap-2 text-sm">
              <a href="mailto:info@madketing.io" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-4 w-4 text-primary" />
                info@madketing.io
              </a>
              <a href="tel:+5493512398012" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4 text-primary" />
                +54 9 351 239-8012
              </a>
              <a href="https://wa.me/5493512398012" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                WhatsApp
              </a>
              <span className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                Córdoba, Argentina
              </span>

              {/* Social icons */}
              <div className="flex items-center gap-2 pt-2">
                <a
                  href="https://www.linkedin.com/company/madketing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="https://www.youtube.com/@madketing4424"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href="https://www.instagram.com/madketing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Right: Nav Links */}
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            {/* Soluciones */}
            <div>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">Soluciones</h4>
              <ul className="space-y-2">
                {footerLinks.soluciones.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Recursos */}
            <div>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">Recursos</h4>
              <ul className="space-y-2">
                {footerLinks.recursos.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Empresa */}
            <div>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">Empresa</h4>
              <ul className="space-y-2">
                {footerLinks.empresa.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mt-8 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright + Badge */}
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs text-muted-foreground">
              <span>© {new Date().getFullYear()} MDK · Madketing S.R.L.</span>
              <span className="hidden sm:inline">·</span>
              <a href="/politicas-de-privacidad" className="hover:text-primary transition-colors">
                Políticas de Privacidad
              </a>
              <span className="hidden sm:inline">·</span>
              <span className="text-primary font-medium">Google Partner Premier · Top 3%</span>
            </div>
          </div>
        </div>
        
      </div>
    </footer>
  )
}
