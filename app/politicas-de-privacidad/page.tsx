import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Políticas de Privacidad | MDK Tech Sales Company",
  description:
    "Conocé cómo MDK · Madketing S.R.L. recopila, utiliza y protege tus datos personales de acuerdo con la Ley 25.326 de Protección de Datos Personales de Argentina.",
}

const sections = [
  {
    title: "1. Responsable del tratamiento",
    paragraphs: [
      "El responsable del tratamiento de los datos personales recopilados a través de este sitio web es Madketing S.R.L. (\u201cMDK\u201d, \u201cnosotros\u201d), con domicilio en Córdoba, Argentina.",
      "Para cualquier consulta relacionada con esta política podés escribirnos a info@madketing.io.",
    ],
  },
  {
    title: "2. Datos que recopilamos",
    paragraphs: [
      "Recopilamos los datos que nos proporcionás voluntariamente al completar formularios de contacto, solicitar un diagnóstico, descargar guías o agendar una entrevista. Esto puede incluir nombre, correo electrónico, teléfono, empresa y cargo.",
      "También recopilamos información técnica de navegación de forma automática, como dirección IP, tipo de dispositivo, navegador y páginas visitadas, mediante cookies y tecnologías similares.",
    ],
  },
  {
    title: "3. Finalidad del tratamiento",
    paragraphs: [
      "Utilizamos tus datos para responder consultas, brindar los servicios solicitados, enviarte contenido relevante, mejorar la experiencia del sitio y cumplir con obligaciones legales y contractuales.",
      "No utilizamos tus datos para fines distintos de los aquí descritos sin tu consentimiento previo.",
    ],
  },
  {
    title: "4. Base legal y consentimiento",
    paragraphs: [
      "El tratamiento de tus datos se realiza sobre la base de tu consentimiento, la ejecución de una relación contractual o el cumplimiento de obligaciones legales, conforme a la Ley 25.326 de Protección de Datos Personales de la República Argentina.",
    ],
  },
  {
    title: "5. Compartir datos con terceros",
    paragraphs: [
      "No vendemos ni cedemos tus datos personales. Podemos compartirlos con proveedores tecnológicos que nos prestan servicios (por ejemplo, plataformas de CRM, email marketing o analítica), quienes actúan bajo obligaciones de confidencialidad y solo procesan datos según nuestras instrucciones.",
    ],
  },
  {
    title: "6. Cookies",
    paragraphs: [
      "Este sitio utiliza cookies propias y de terceros para analizar el tráfico y mejorar el servicio. Podés configurar tu navegador para rechazar cookies, aunque esto puede afectar el funcionamiento de algunas secciones del sitio.",
    ],
  },
  {
    title: "7. Conservación de los datos",
    paragraphs: [
      "Conservamos tus datos personales durante el tiempo necesario para cumplir con las finalidades descritas y con las obligaciones legales aplicables. Una vez cumplidos esos plazos, los datos son eliminados o anonimizados.",
    ],
  },
  {
    title: "8. Tus derechos",
    paragraphs: [
      "Podés ejercer en cualquier momento tus derechos de acceso, rectificación, actualización y supresión de tus datos personales escribiéndonos a info@madketing.io.",
      "La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, órgano de control de la Ley 25.326, tiene la atribución de atender denuncias y reclamos relacionados con el incumplimiento de las normas sobre protección de datos personales.",
    ],
  },
  {
    title: "9. Seguridad",
    paragraphs: [
      "Adoptamos medidas técnicas y organizativas razonables para proteger tus datos personales frente a accesos no autorizados, pérdida, alteración o divulgación indebida.",
    ],
  },
  {
    title: "10. Cambios en esta política",
    paragraphs: [
      "Podemos actualizar esta Política de Privacidad periódicamente. La versión vigente estará siempre disponible en esta página, indicando la fecha de última actualización.",
    ],
  },
]

export default function PoliticasDePrivacidadPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <header className="mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Legal</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground uppercase mb-4 text-balance">
            Políticas de Privacidad
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Última actualización: 9 de junio de 2026. Esta política describe cómo MDK · Madketing S.R.L. recopila, utiliza
            y protege tus datos personales.
          </p>
        </header>

        <div className="space-y-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-display text-xl text-foreground mb-3 text-balance">{section.title}</h2>
              <div className="space-y-3">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
