import { Award, ExternalLink } from "lucide-react"

const premios = [
  {
    year: "2025 – presente",
    title: "Google Partner Premier",
    description:
      "Reconocimiento anual al top 3% de agencias Google a nivel global. Acredita nivel de inversión gestionada, formación del equipo y resultados sostenidos para clientes.",
    category: "Certificación",
    color: "primary",
  },
  {
    year: "2016 – presente",
    title: "Meta Business Partner",
    description:
      "Certificación como partner oficial de Meta para gestión de campañas de advertising en Facebook e Instagram, reconociendo excelencia en resultados y manejo de cuentas.",
    category: "Certificación",
    color: "accent",
  },
  {
    year: "2021 – presente",
    title: "Make Partner",
    description:
      "Partner certificado de Make para diseño e implementación de automatizaciones e integraciones entre plataformas, AI workflows y sistemas comerciales.",
    category: "Certificación",
    color: "primary",
  },
  {
    year: "2022",
    title: "Mejor Empresa de Comunicación 2022",
    description:
      "Reconocidos por la revista Punto a Punto como la mejor empresa de comunicación del 2022. Premio nominado y votado por la comunidad empresaria de Córdoba.",
    category: "Premio",
    color: "accent",
  },
]

const notas = [
  {
    medio: "La Voz",
    titulo: "Educador para mercado digital: cómo MDK capacita empresas en ventas digitales",
    url: "https://www.lavoz.com.ar/negocios/educador-para-mercado-digital/",
    year: "2021",
  },
  {
    medio: "Punto a Punto",
    titulo: "El secreto de Madketing para generar +100.000 leads mensuales a sus clientes",
    url: "https://puntoapunto.com.ar/cual-es-el-secreto-de-madketing-para-generan-100-000-leads-mensuales-a-sus-clientes/",
    year: "2022",
  },
  {
    medio: "Punto a Punto",
    titulo: "Agencia de Comunicación del Año 2022: MDK entre los ganadores de la noche",
    url: "https://puntoapunto.com.ar/el-empresario-del-ano-y-los-mejores-del-2022-uno-por-uno-los-ganadores-de-la-noche/",
    year: "2022",
  },
  {
    medio: "Desafío Energético",
    titulo: "Endeavor lanza ciclo de charlas con emprendedores destacados incluyendo a MDK",
    url: "https://desafioenergetico.com.ar/contenido/1089/endeavor-lanza-ciclo-de-charlas-y-networking-para-potenciar-a-emprendedores-en-n",
    year: "2022",
  },
  {
    medio: "Economix TV",
    titulo: "Luciano Ranzoni: un empresario que le suma clientes a sus clientes",
    url: "https://economixtv.com/programa/luciano-ranzoni-un-empresario-que-le-suma-clientes-a-sus-clientes/",
    year: "2021",
  },
  {
    medio: "Punto a Punto",
    titulo: "Madketing crece en Latam y ahora le apunta a México",
    url: "https://puntoapunto.com.ar/https-puntoapunto-com-ar-madketing-crece-en-latam-y-ahora-le-apunta-a-mexico/",
    year: "2021",
  },
]

export function NosotrosPremios() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Premios */}
        <div className="mb-20">
          <div className="mb-12">
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">Reconocimientos</span>
            <h2 className="font-display text-4xl lg:text-5xl text-foreground uppercase mt-4 text-balance">
              PREMIOS Y{" "}
              <span className="text-gradient-mdk">CERTIFICACIONES</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {premios.map((premio) => (
              <div
                key={premio.title}
                className="p-6 rounded-xl border border-border bg-card hover:border-primary/40 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    premio.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                  }`}>
                    <Award className={`h-5 w-5 ${
                      premio.color === "primary" ? "text-primary" : "text-accent"
                    }`} />
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded uppercase tracking-wide ${
                    premio.category === "Premio"
                      ? "bg-accent/10 text-accent"
                      : "bg-primary/10 text-primary"
                  }`}>
                    {premio.category}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground mb-2">{premio.year}</div>
                <h3 className="font-semibold text-foreground mb-2 text-balance">{premio.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{premio.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Notas de prensa */}
        <div>
          <div className="mb-12">
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">Medios</span>
            <h2 className="font-display text-4xl lg:text-5xl text-foreground uppercase mt-4 text-balance">
              <span className="text-gradient-mdk">PRENSA</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {notas.map((nota) => (
              <a
                key={nota.titulo}
                href={nota.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between p-6 rounded-xl border border-border bg-card hover:border-primary/40 transition-all"
              >
                <div className="flex-1 pr-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">{nota.medio}</span>
                    <span className="text-xs text-muted-foreground">{nota.year}</span>
                  </div>
                  <p className="text-sm text-foreground group-hover:text-primary transition-colors leading-relaxed text-balance">
                    {nota.titulo}
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
