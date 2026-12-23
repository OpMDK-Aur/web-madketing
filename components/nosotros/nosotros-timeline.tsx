const timeline = [
  {
    year: "2016",
    title: "Nacimos como agencia de performance",
    description:
      "Empezamos gestionando campañas de Google y Meta para PyMEs. Desde el primer día el foco estuvo en resultados medibles, no en métricas de vanidad. Nos convertimos en Google Partner, Meta Partner y Make Partner.",
    highlight: "Google Partner | Meta Partner | Make Partner",
  },
  {
    year: "2021",
    title: "Expansión a tecnología y CRM",
    description:
      "Detectamos que los leads que generábamos se perdían por falta de proceso. Empezamos a implementar CRMs, automatizaciones y sistemas de seguimiento junto a nuestros clientes.",
    highlight: "Primeras implementaciones de HubSpot y Salesforce",
  },
  {
    year: "2022",
    title: "Revenue Operations como servicio",
    description:
      "Formalizamos la metodología RevOps: alinear marketing, ventas y customer success bajo una misma visión y tecnología. Las empresas que la adoptaron vieron resultados en menos de 90 días.",
    highlight: "+15 implementaciones RevOps",
  },
  {
    year: "2024",
    title: "Lanzamos Aurelia",
    description:
      "Desarrollamos Aurelia, nuestro agente de IA para WhatsApp que califica leads, agenda reuniones y mantiene conversaciones comerciales en piloto automático. Primer producto 100% propio.",
    highlight: "Primer agente IA comercial para PyMEs en LATAM",
    badge: "Producto propio",
  },
  {
    year: "2025",
    title: "Integración de Alaene",
    description:
      "Integramos a la consultora comercial Alaene para completar nuestro stack de servicios de consultoría comercial. Un paso clave para ofrecer una solución integral de transformación comercial.",
    highlight: "Stack completo de consultoría comercial",
    badge: "Expansión",
  },
  {
    year: "2026",
    title: "Google Partner Premier — Top 3%",
    description:
      "Alcanzamos la certificación Google Partner Premier, que distingue al top 3% de agencias a nivel global. Un reconocimiento al nivel de inversión gestionada y a los resultados sostenidos de nuestros clientes.",
    highlight: "Top 3% agencias Google en Argentina",
    badge: "Hito",
  },
  {
    year: "2026",
    title: "MDK se convierte en Tech Sales Company",
    description:
      "La evolución natural del negocio: de agencia a partner estratégico. Hoy diseñamos, implementamos y operamos sistemas de ventas completos: estrategia, tecnología, AI y equipo especializado.",
    highlight: "Lanzamiento del modelo AI Sales Pods",
    badge: "Hito",
  },
]

export function NosotrosTimeline() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">Historia</span>
          <h2 className="font-display text-4xl lg:text-5xl text-foreground uppercase mt-4 text-balance">
            DE AGENCIA A{" "}
            <span className="text-gradient-mdk">TECH SALES COMPANY</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div key={index} className="relative flex gap-8 pl-16">
                {/* Dot */}
                <div className="absolute left-4 top-1.5 w-4 h-4 rounded-full border-2 border-primary bg-background -translate-x-1/2" />

                <div className="flex-1 pb-12 border-b border-border last:border-0">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-display text-2xl text-primary uppercase">{item.year}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-primary/15 text-primary uppercase tracking-wide">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">{item.description}</p>
                  <span className="text-xs text-primary font-medium">{item.highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
