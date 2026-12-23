"use client"

import { Badge } from "@/components/ui/badge"

export function IntegracionesStack() {
  const tools = {
    crm: [
      { name: "HubSpot", logo: "🟠" },
      { name: "Salesforce", logo: "☁️" },
      { name: "Pipedrive", logo: "🟢" },
      { name: "Zoho CRM", logo: "🔴" },
      { name: "Monday Sales", logo: "🟡" },
      { name: "Clientify", logo: "🔵" },
    ],
    marketing: [
      { name: "Meta Ads", logo: "📘" },
      { name: "Google Ads", logo: "🔍" },
      { name: "LinkedIn Ads", logo: "💼" },
      { name: "TikTok Ads", logo: "🎵" },
      { name: "Mailchimp", logo: "🐵" },
      { name: "ActiveCampaign", logo: "📧" },
    ],
    comunicacion: [
      { name: "WhatsApp Business", logo: "💬" },
      { name: "Slack", logo: "💜" },
      { name: "Microsoft Teams", logo: "🟦" },
      { name: "Intercom", logo: "🗨️" },
      { name: "Zendesk", logo: "🎧" },
      { name: "Twilio", logo: "📱" },
    ],
    erp: [
      { name: "SAP", logo: "🏢" },
      { name: "Odoo", logo: "🟣" },
      { name: "Xero", logo: "💙" },
      { name: "QuickBooks", logo: "💚" },
      { name: "Facturadores AFIP", logo: "🇦🇷" },
      { name: "MercadoPago", logo: "🤝" },
    ],
    automation: [
      { name: "Make (Integromat)", logo: "🔮" },
      { name: "Zapier", logo: "⚡" },
      { name: "n8n", logo: "🔗" },
      { name: "Power Automate", logo: "🌀" },
      { name: "Tray.io", logo: "🔷" },
      { name: "APIs custom", logo: "🛠️" },
    ],
    data: [
      { name: "Google Sheets", logo: "📊" },
      { name: "Looker Studio", logo: "📈" },
      { name: "Power BI", logo: "📉" },
      { name: "BigQuery", logo: "🗄️" },
      { name: "Notion", logo: "📝" },
      { name: "Airtable", logo: "🗃️" },
    ],
  }

  const categories = [
    { key: "crm", label: "CRM", color: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
    { key: "marketing", label: "Marketing", color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
    { key: "comunicacion", label: "Comunicación", color: "bg-green-500/10 text-green-500 border-green-500/20" },
    { key: "erp", label: "ERP / Finanzas", color: "bg-purple-500/10 text-purple-500 border-purple-500/20" },
    { key: "automation", label: "Automatización", color: "bg-pink-500/10 text-pink-500 border-pink-500/20" },
    { key: "data", label: "Data / BI", color: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20" },
  ]

  return (
    <section className="py-20 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            HERRAMIENTAS
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight text-foreground mb-4 uppercase">
            +100 HERRAMIENTAS{" "}
            <span className="text-gradient-mdk">QUE INTEGRAMOS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trabajamos con las herramientas que ya usás. Si no está en la lista, la conectamos igual.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div 
              key={category.key}
              className="p-6 rounded-2xl border border-border bg-card"
            >
              <Badge variant="outline" className={`mb-4 ${category.color}`}>
                {category.label}
              </Badge>
              
              <div className="grid grid-cols-2 gap-3">
                {tools[category.key as keyof typeof tools].map((tool, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2 p-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <span className="text-lg">{tool.logo}</span>
                    <span className="text-sm text-foreground truncate">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Custom integrations note */}
        <div className="mt-12 text-center p-6 rounded-2xl border border-dashed border-primary/30 bg-primary/5">
          <p className="text-muted-foreground">
            No ves tu herramienta? <span className="text-primary font-medium">No hay problema.</span> 
            <br className="hidden sm:block" />
            Desarrollamos integraciones custom vía API para conectar cualquier sistema.
          </p>
        </div>
      </div>
    </section>
  )
}
