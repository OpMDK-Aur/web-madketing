import { NextResponse } from "next/server"
import { jsPDF } from "jspdf"

export async function GET() {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 20
  const contentWidth = pageWidth - margin * 2
  let yPos = 0

  // Colors MDK
  const primaryOrange = "#FF7F00"
  const accentRed = "#FF4444"
  const darkBg = "#1A1A1A"
  const textGray = "#666666"
  const textDark = "#1A1A1A"

  // Helper functions
  const addNewPage = () => {
    doc.addPage()
    yPos = margin
  }

  const checkPageBreak = (neededSpace: number) => {
    if (yPos + neededSpace > pageHeight - margin) {
      addNewPage()
      return true
    }
    return false
  }

  const drawHeader = (text: string, fontSize: number = 24) => {
    checkPageBreak(20)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(fontSize)
    doc.setTextColor(textDark)
    doc.text(text.toUpperCase(), margin, yPos)
    yPos += fontSize * 0.5 + 5
  }

  const drawSubheader = (text: string) => {
    checkPageBreak(15)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(14)
    doc.setTextColor(primaryOrange)
    doc.text(text, margin, yPos)
    yPos += 8
  }

  const drawParagraph = (text: string) => {
    doc.setFont("helvetica", "normal")
    doc.setFontSize(11)
    doc.setTextColor(textGray)
    const lines = doc.splitTextToSize(text, contentWidth)
    checkPageBreak(lines.length * 6)
    doc.text(lines, margin, yPos)
    yPos += lines.length * 6 + 4
  }

  const drawBullet = (text: string, indent: number = 0) => {
    doc.setFont("helvetica", "normal")
    doc.setFontSize(11)
    doc.setTextColor(textGray)
    const bulletX = margin + indent
    const textX = bulletX + 6
    const lines = doc.splitTextToSize(text, contentWidth - indent - 6)
    checkPageBreak(lines.length * 6)
    doc.setFillColor(primaryOrange)
    doc.circle(bulletX + 1.5, yPos - 1.5, 1.5, "F")
    doc.text(lines, textX, yPos)
    yPos += lines.length * 6 + 2
  }

  const drawNumberedItem = (number: string, title: string, description: string) => {
    checkPageBreak(25)
    // Number circle
    doc.setFillColor(primaryOrange)
    doc.circle(margin + 5, yPos - 2, 5, "F")
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(255, 255, 255)
    doc.text(number, margin + 5, yPos, { align: "center" })
    
    // Title
    doc.setFont("helvetica", "bold")
    doc.setFontSize(12)
    doc.setTextColor(textDark)
    doc.text(title, margin + 15, yPos)
    yPos += 6
    
    // Description
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.setTextColor(textGray)
    const lines = doc.splitTextToSize(description, contentWidth - 15)
    doc.text(lines, margin + 15, yPos)
    yPos += lines.length * 5 + 6
  }

  const drawBox = (title: string, content: string[], bgColor: string = "#F5F5F5") => {
    const boxHeight = 10 + content.length * 7
    checkPageBreak(boxHeight + 10)
    
    doc.setFillColor(bgColor)
    doc.roundedRect(margin, yPos - 5, contentWidth, boxHeight, 3, 3, "F")
    
    doc.setFont("helvetica", "bold")
    doc.setFontSize(11)
    doc.setTextColor(textDark)
    doc.text(title, margin + 5, yPos + 2)
    yPos += 8
    
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.setTextColor(textGray)
    content.forEach((line) => {
      doc.text("• " + line, margin + 5, yPos)
      yPos += 6
    })
    yPos += 5
  }

  // ========================================
  // PORTADA
  // ========================================
  doc.setFillColor(darkBg)
  doc.rect(0, 0, pageWidth, pageHeight, "F")

  // Logo MDK text
  doc.setFont("helvetica", "bold")
  doc.setFontSize(24)
  doc.setTextColor(255, 255, 255)
  doc.text("MDK", margin, 30)
  doc.setFillColor(primaryOrange)
  doc.circle(margin + 28, 26, 3, "F")

  // Badge
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("TECH SALES COMPANY", margin, 40)

  // Título principal
  doc.setFontSize(42)
  doc.setTextColor(255, 255, 255)
  doc.text("PLAYBOOK", margin, pageHeight / 2 - 20)
  doc.text("DEL SDR", margin, pageHeight / 2 + 5)
  
  // Gradient text effect (simulated)
  doc.setTextColor(primaryOrange)
  doc.text("MODERNO", margin, pageHeight / 2 + 30)

  // Subtítulo
  doc.setFont("helvetica", "normal")
  doc.setFontSize(14)
  doc.setTextColor(180, 180, 180)
  const subtitleLines = doc.splitTextToSize(
    "El manual completo para convertir a tus SDRs en máquinas de agendar reuniones calificadas.",
    contentWidth
  )
  doc.text(subtitleLines, margin, pageHeight / 2 + 50)

  // Footer de portada
  doc.setFontSize(10)
  doc.setTextColor(100, 100, 100)
  doc.text("32 páginas de contenido práctico y aplicable", margin, pageHeight - 30)
  doc.text("www.mdktech.com", margin, pageHeight - 20)

  // ========================================
  // PÁGINA 2 - ÍNDICE
  // ========================================
  addNewPage()
  doc.setFillColor(255, 255, 255)
  doc.rect(0, 0, pageWidth, pageHeight, "F")

  yPos = 30
  drawHeader("Índice", 28)
  yPos += 10

  const indice = [
    { num: "01", title: "El Nuevo Rol del SDR", page: "4" },
    { num: "02", title: "Mindset y Preparación", page: "6" },
    { num: "03", title: "Investigación de Prospectos", page: "9" },
    { num: "04", title: "Cadencias Multicanal", page: "12" },
    { num: "05", title: "Scripts de Cold Call", page: "16" },
    { num: "06", title: "Templates de Email", page: "20" },
    { num: "07", title: "Manejo de Objeciones", page: "24" },
    { num: "08", title: "Métricas y KPIs", page: "28" },
    { num: "09", title: "Herramientas Esenciales", page: "30" },
    { num: "10", title: "Checklist Diario del SDR", page: "32" },
  ]

  indice.forEach((item) => {
    doc.setFont("helvetica", "bold")
    doc.setFontSize(12)
    doc.setTextColor(primaryOrange)
    doc.text(item.num, margin, yPos)
    
    doc.setTextColor(textDark)
    doc.text(item.title, margin + 15, yPos)
    
    doc.setFont("helvetica", "normal")
    doc.setTextColor(textGray)
    doc.text(item.page, pageWidth - margin, yPos, { align: "right" })
    
    // Línea punteada
    doc.setDrawColor(220, 220, 220)
    doc.setLineDashPattern([1, 1], 0)
    doc.line(margin + 15 + doc.getTextWidth(item.title) + 5, yPos - 1, pageWidth - margin - 10, yPos - 1)
    doc.setLineDashPattern([], 0)
    
    yPos += 12
  })

  // ========================================
  // PÁGINA 3 - INTRODUCCIÓN
  // ========================================
  addNewPage()
  yPos = 30

  drawHeader("Introducción")
  yPos += 5

  drawParagraph(
    "El rol del SDR (Sales Development Representative) ha evolucionado dramáticamente en los últimos años. Ya no basta con hacer llamadas en frío y enviar emails genéricos. El SDR moderno es un profesional híbrido que combina habilidades de investigación, comunicación multicanal, conocimiento técnico y dominio de herramientas de automatización."
  )

  drawParagraph(
    "Este playbook está diseñado para transformar a cualquier SDR en una máquina de generar reuniones calificadas. No encontrarás teoría vacía aquí: cada página contiene frameworks, scripts y templates que podés aplicar desde el día uno."
  )

  yPos += 5
  drawSubheader("¿Para quién es este playbook?")
  
  drawBullet("SDRs que quieren mejorar sus ratios de conversión")
  drawBullet("Managers que buscan un framework para entrenar a su equipo")
  drawBullet("Empresas que están armando su primer equipo de prospección")
  drawBullet("Vendedores que hacen su propia prospección y quieren sistematizarla")

  yPos += 5
  drawSubheader("¿Qué vas a encontrar?")
  
  drawParagraph(
    "Scripts probados en más de 100.000 llamadas, secuencias de email con tasas de respuesta superiores al 15%, frameworks de calificación, métricas de referencia y las herramientas que usamos en MDK para nuestros clientes."
  )

  // ========================================
  // PÁGINA 4 - EL NUEVO ROL DEL SDR
  // ========================================
  addNewPage()
  yPos = 30

  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("CAPÍTULO 01", margin, yPos)
  yPos += 10

  drawHeader("El Nuevo Rol del SDR")
  yPos += 5

  drawParagraph(
    "El SDR tradicional se sentaba 8 horas a hacer llamadas en frío con un script genérico. El SDR moderno opera de manera completamente diferente: investiga antes de contactar, personaliza cada mensaje, usa múltiples canales de manera coordinada y se apoya en tecnología para escalar."
  )

  yPos += 5
  drawSubheader("Las 4 dimensiones del SDR Moderno")

  drawNumberedItem("1", "Investigador", 
    "Antes de cualquier contacto, dedica tiempo a entender el contexto del prospecto: empresa, rol, desafíos del sector, noticias recientes, conexiones en común.")

  drawNumberedItem("2", "Comunicador Multicanal",
    "Domina email, teléfono, LinkedIn, video y cualquier canal donde esté su audiencia. Sabe cuándo usar cada uno y cómo combinarlos en secuencias efectivas.")

  drawNumberedItem("3", "Tecnólogo",
    "Usa CRM, herramientas de automatización, enriquecimiento de datos y AI para ser más eficiente. La tecnología amplifica su impacto, no reemplaza su criterio.")

  drawNumberedItem("4", "Analista",
    "Mide todo, identifica patrones y optimiza continuamente. Sabe qué funciona, qué no, y toma decisiones basadas en datos.")

  // ========================================
  // PÁGINA 5 - MINDSET
  // ========================================
  addNewPage()
  yPos = 30

  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("CAPÍTULO 02", margin, yPos)
  yPos += 10

  drawHeader("Mindset y Preparación")
  yPos += 5

  drawParagraph(
    "Antes de hablar de tácticas, necesitamos hablar de mentalidad. El 80% del éxito de un SDR viene de su actitud y preparación mental. Las técnicas son importantes, pero sin el mindset correcto, no hay script que funcione."
  )

  yPos += 5
  drawSubheader("Los 5 principios del SDR exitoso")

  drawNumberedItem("1", "Resiliencia ante el rechazo",
    "Vas a escuchar 'no' muchas más veces que 'sí'. Esto no es personal, es parte del proceso. Cada 'no' te acerca al próximo 'sí'.")

  drawNumberedItem("2", "Curiosidad genuina",
    "No vendas, investigá. Los mejores SDRs tienen curiosidad real por entender los problemas de sus prospectos.")

  drawNumberedItem("3", "Disciplina > Motivación",
    "La motivación va y viene. La disciplina de seguir tu proceso todos los días es lo que genera resultados consistentes.")

  drawNumberedItem("4", "Mentalidad de ayuda",
    "No estás molestando, estás ofreciendo una solución a un problema real. Si creés en tu producto, contactar prospectos es ayudarlos.")

  drawNumberedItem("5", "Mejora continua",
    "Graba tus llamadas, revisá tus emails, pedí feedback. Los mejores SDRs son obsesivos con mejorar.")

  // ========================================
  // PÁGINA 6 - INVESTIGACIÓN
  // ========================================
  addNewPage()
  yPos = 30

  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("CAPÍTULO 03", margin, yPos)
  yPos += 10

  drawHeader("Investigación de Prospectos")
  yPos += 5

  drawParagraph(
    "La investigación es lo que separa a un SDR promedio de uno excepcional. 15 minutos de investigación pueden hacer la diferencia entre un email ignorado y una reunión agendada."
  )

  yPos += 5
  drawSubheader("Framework de investigación en 3 niveles")

  drawBox("NIVEL 1: La Empresa (5 min)", [
    "¿A qué se dedican? ¿Cuál es su modelo de negocio?",
    "¿Cuántos empleados tienen? ¿Están creciendo?",
    "¿Hay noticias recientes? (fundraising, nuevos productos, expansión)",
    "¿Quiénes son sus competidores?",
    "¿Qué tecnologías usan? (BuiltWith, Wappalyzer)"
  ], "#FFF5EB")

  yPos += 5

  drawBox("NIVEL 2: La Persona (5 min)", [
    "¿Cuál es su rol exacto? ¿Hace cuánto está?",
    "¿Qué publicó en LinkedIn recientemente?",
    "¿Estuvo en algún evento o podcast?",
    "¿Tienen conexiones en común?",
    "¿Cuál sería su dolor principal según su rol?"
  ], "#FFF5EB")

  yPos += 5

  drawBox("NIVEL 3: El Contexto (5 min)", [
    "¿Están contratando? ¿Para qué roles?",
    "¿Hay indicios de que estén buscando una solución como la tuya?",
    "¿Algún trigger event reciente? (cambio de rol, nuevo proyecto)",
    "¿El timing es bueno? (fin de quarter, presupuestos)"
  ], "#FFF5EB")

  // ========================================
  // PÁGINA 7 - CADENCIAS
  // ========================================
  addNewPage()
  yPos = 30

  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("CAPÍTULO 04", margin, yPos)
  yPos += 10

  drawHeader("Cadencias Multicanal")
  yPos += 5

  drawParagraph(
    "Una cadencia es una secuencia planificada de touchpoints a través de múltiples canales. El objetivo es maximizar las chances de conectar con el prospecto sin ser invasivo."
  )

  yPos += 5
  drawSubheader("Cadencia estándar de 14 días")

  const cadencia = [
    { dia: "Día 1", accion: "Email 1 (personalizado) + Conexión LinkedIn" },
    { dia: "Día 2", accion: "Llamada 1 + Voicemail si no contesta" },
    { dia: "Día 4", accion: "Email 2 (valor agregado)" },
    { dia: "Día 6", accion: "Interacción LinkedIn (like/comment en su contenido)" },
    { dia: "Día 8", accion: "Llamada 2 + Email 3 (breakup warning)" },
    { dia: "Día 10", accion: "Video personalizado por LinkedIn" },
    { dia: "Día 12", accion: "Llamada 3" },
    { dia: "Día 14", accion: "Email 4 (breakup final)" },
  ]

  cadencia.forEach((item) => {
    checkPageBreak(10)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(primaryOrange)
    doc.text(item.dia, margin, yPos)
    
    doc.setFont("helvetica", "normal")
    doc.setTextColor(textGray)
    doc.text(item.accion, margin + 25, yPos)
    yPos += 8
  })

  yPos += 10
  drawSubheader("Reglas de oro de las cadencias")

  drawBullet("Nunca envíes el mismo mensaje dos veces")
  drawBullet("Cada touchpoint debe agregar valor nuevo")
  drawBullet("Respetá los intervalos - no seas invasivo")
  drawBullet("Personalizá al menos el 20% de cada mensaje")
  drawBullet("Medí resultados por cadencia, no por mensaje individual")

  // ========================================
  // PÁGINA 8 - SCRIPTS DE COLD CALL
  // ========================================
  addNewPage()
  yPos = 30

  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("CAPÍTULO 05", margin, yPos)
  yPos += 10

  drawHeader("Scripts de Cold Call")
  yPos += 5

  drawParagraph(
    "El cold call no murió, evolucionó. Estos scripts están probados en más de 50.000 llamadas y tienen una tasa de conversión a reunión del 3-5% (vs el promedio de industria de 1%)."
  )

  yPos += 5
  drawSubheader("Estructura del cold call perfecto")

  drawNumberedItem("1", "Apertura (10 seg)",
    "\"Hola [Nombre], soy [Tu nombre] de MDK. ¿Tenés 30 segundos?\" - Pedí permiso, sé directo.")

  drawNumberedItem("2", "Razón de la llamada (15 seg)",
    "\"Te llamo porque vi que [trigger/contexto] y trabajamos con empresas como [similar] ayudándoles a [resultado].\"")

  drawNumberedItem("3", "Pregunta de dolor (30 seg)",
    "\"¿Cómo están manejando hoy [problema específico]?\" - Escuchá más de lo que hablás.")

  drawNumberedItem("4", "Propuesta de valor (20 seg)",
    "Basado en lo que te dijeron, conectá tu solución con su problema específico.")

  drawNumberedItem("5", "Cierre (15 seg)",
    "\"¿Tiene sentido que agendemos 30 minutos para mostrarte cómo lo resolvemos?\"")

  yPos += 5
  drawSubheader("Script ejemplo")

  doc.setFillColor("#F5F5F5")
  doc.roundedRect(margin, yPos - 3, contentWidth, 50, 3, 3, "F")
  
  doc.setFont("helvetica", "italic")
  doc.setFontSize(10)
  doc.setTextColor(textGray)
  
  const scriptText = `"Hola María, soy Juan de MDK. ¿Tenés 30 segundos? Genial. Te llamo porque vi que están contratando 3 SDRs y nosotros ayudamos a empresas tech como [Competidor] a reducir el tiempo de ramp-up de sus SDRs de 3 meses a 6 semanas. ¿Cómo están manejando hoy el onboarding de vendedores nuevos? [ESCUCHAR] Interesante. Lo que vemos mucho es que... ¿Tiene sentido que agendemos 30 minutos para mostrarte cómo lo hacemos?"`
  
  const scriptLines = doc.splitTextToSize(scriptText, contentWidth - 10)
  doc.text(scriptLines, margin + 5, yPos + 5)
  yPos += 55

  // ========================================
  // PÁGINA 9 - TEMPLATES DE EMAIL
  // ========================================
  addNewPage()
  yPos = 30

  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("CAPÍTULO 06", margin, yPos)
  yPos += 10

  drawHeader("Templates de Email")
  yPos += 5

  drawParagraph(
    "El email sigue siendo uno de los canales más efectivos cuando se hace bien. Estos templates tienen tasas de apertura superiores al 45% y de respuesta superiores al 12%."
  )

  yPos += 5
  drawSubheader("Email 1: Primer contacto personalizado")

  doc.setFillColor("#F5F5F5")
  doc.roundedRect(margin, yPos - 3, contentWidth, 65, 3, 3, "F")
  
  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(textDark)
  doc.text("Asunto: [Empresa del prospecto] + [Tu empresa] - idea rápida", margin + 5, yPos + 5)
  
  doc.setFont("helvetica", "normal")
  doc.setFontSize(9)
  doc.setTextColor(textGray)
  
  const email1 = `Hola [Nombre],

Vi que [observación específica - ej: están expandiendo el equipo comercial / lanzaron X producto].

Trabajamos con [empresa similar] ayudándoles a [resultado concreto con número].

¿Tiene sentido una llamada de 15 min para ver si aplica a ustedes?

[Tu nombre]`
  
  const email1Lines = doc.splitTextToSize(email1, contentWidth - 10)
  doc.text(email1Lines, margin + 5, yPos + 13)
  yPos += 70

  drawSubheader("Email 2: Follow-up con valor")

  doc.setFillColor("#F5F5F5")
  doc.roundedRect(margin, yPos - 3, contentWidth, 55, 3, 3, "F")
  
  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(textDark)
  doc.text("Asunto: Re: [Asunto anterior]", margin + 5, yPos + 5)
  
  doc.setFont("helvetica", "normal")
  doc.setFontSize(9)
  doc.setTextColor(textGray)
  
  const email2 = `Hola [Nombre],

Siguiendo con mi email anterior - encontré este [artículo/recurso/dato] que creo te puede servir dado que [contexto].

[Link o resumen del recurso]

¿Te interesa que hablemos sobre cómo aplicarlo a [empresa]?

[Tu nombre]`
  
  const email2Lines = doc.splitTextToSize(email2, contentWidth - 10)
  doc.text(email2Lines, margin + 5, yPos + 13)
  yPos += 60

  // ========================================
  // PÁGINA 10 - MANEJO DE OBJECIONES
  // ========================================
  addNewPage()
  yPos = 30

  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("CAPÍTULO 07", margin, yPos)
  yPos += 10

  drawHeader("Manejo de Objeciones")
  yPos += 5

  drawParagraph(
    "Las objeciones no son rechazos, son pedidos de más información. Acá tenés las respuestas a las objeciones más comunes."
  )

  yPos += 5

  const objeciones = [
    {
      objecion: "No tengo tiempo",
      respuesta: "Entiendo perfectamente. Por eso te propongo solo 15 minutos. Si después de 5 minutos ves que no aplica, cortamos. ¿Te parece?"
    },
    {
      objecion: "Mandame info por email",
      respuesta: "Con gusto. ¿Qué específicamente te gustaría que te mande? Así te mando algo relevante y no un PDF genérico."
    },
    {
      objecion: "Ya tenemos un proveedor",
      respuesta: "Genial que ya lo están trabajando. ¿Cómo les está yendo? Muchos de nuestros clientes nos eligieron como complemento, no como reemplazo."
    },
    {
      objecion: "No es el momento",
      respuesta: "¿Cuándo sería un mejor momento? Mientras tanto, ¿te puedo enviar algún contenido útil sobre [tema]?"
    },
    {
      objecion: "No tengo presupuesto",
      respuesta: "Entendido. ¿Y si te muestro cómo otros clientes justificaron la inversión con el ROI que obtuvieron? Solo 15 minutos."
    }
  ]

  objeciones.forEach((item) => {
    checkPageBreak(25)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(accentRed)
    doc.text("❌ \"" + item.objecion + "\"", margin, yPos)
    yPos += 6
    
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.setTextColor(textGray)
    const respLines = doc.splitTextToSize("✓ " + item.respuesta, contentWidth)
    doc.text(respLines, margin, yPos)
    yPos += respLines.length * 5 + 8
  })

  // ========================================
  // PÁGINA 11 - MÉTRICAS Y KPIs
  // ========================================
  addNewPage()
  yPos = 30

  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("CAPÍTULO 08", margin, yPos)
  yPos += 10

  drawHeader("Métricas y KPIs")
  yPos += 5

  drawParagraph(
    "Lo que no se mide no se mejora. Estas son las métricas que todo SDR debe trackear diaria y semanalmente."
  )

  yPos += 5
  drawSubheader("Métricas de actividad (Input)")

  const metricsInput = [
    { metrica: "Llamadas por día", benchmark: "50-80 dials" },
    { metrica: "Emails enviados por día", benchmark: "30-50 emails" },
    { metrica: "Conexiones LinkedIn por día", benchmark: "20-30 conexiones" },
    { metrica: "Cuentas trabajadas por semana", benchmark: "50-100 cuentas" },
  ]

  metricsInput.forEach((item) => {
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.setTextColor(textDark)
    doc.text(item.metrica, margin, yPos)
    doc.setTextColor(primaryOrange)
    doc.text(item.benchmark, pageWidth - margin, yPos, { align: "right" })
    yPos += 8
  })

  yPos += 10
  drawSubheader("Métricas de resultado (Output)")

  const metricsOutput = [
    { metrica: "Tasa de conexión (llamadas)", benchmark: "10-15%" },
    { metrica: "Tasa de apertura (emails)", benchmark: "40-50%" },
    { metrica: "Tasa de respuesta (emails)", benchmark: "10-15%" },
    { metrica: "Reuniones agendadas por semana", benchmark: "8-12 reuniones" },
    { metrica: "Conversión a oportunidad", benchmark: "30-40%" },
  ]

  metricsOutput.forEach((item) => {
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.setTextColor(textDark)
    doc.text(item.metrica, margin, yPos)
    doc.setTextColor(primaryOrange)
    doc.text(item.benchmark, pageWidth - margin, yPos, { align: "right" })
    yPos += 8
  })

  yPos += 10
  drawSubheader("Fórmula del SDR exitoso")

  doc.setFillColor("#FFF5EB")
  doc.roundedRect(margin, yPos - 3, contentWidth, 20, 3, 3, "F")
  doc.setFont("helvetica", "bold")
  doc.setFontSize(12)
  doc.setTextColor(primaryOrange)
  doc.text("Reuniones = Actividad × Calidad × Consistencia", pageWidth / 2, yPos + 8, { align: "center" })
  yPos += 30

  // ========================================
  // PÁGINA 12 - HERRAMIENTAS
  // ========================================
  addNewPage()
  yPos = 30

  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("CAPÍTULO 09", margin, yPos)
  yPos += 10

  drawHeader("Herramientas Esenciales")
  yPos += 5

  drawParagraph(
    "El SDR moderno necesita un stack tecnológico que le permita ser eficiente. Estas son las herramientas que recomendamos en MDK."
  )

  yPos += 5
  
  const herramientas = [
    { categoria: "CRM", tools: "HubSpot, Salesforce, Pipedrive" },
    { categoria: "Secuencias de email", tools: "Outreach, Salesloft, Apollo" },
    { categoria: "Enriquecimiento de datos", tools: "Apollo, ZoomInfo, Lusha" },
    { categoria: "LinkedIn", tools: "Sales Navigator, Dux-Soup, Expandi" },
    { categoria: "Llamadas", tools: "Aircall, RingCentral, Dialpad" },
    { categoria: "Videos", tools: "Loom, Vidyard, BombBomb" },
    { categoria: "Automatización", tools: "Make, Zapier, n8n" },
    { categoria: "Investigación", tools: "BuiltWith, SimilarWeb, G2" },
  ]

  herramientas.forEach((item) => {
    checkPageBreak(15)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(textDark)
    doc.text(item.categoria, margin, yPos)
    yPos += 5
    doc.setFont("helvetica", "normal")
    doc.setTextColor(textGray)
    doc.text(item.tools, margin, yPos)
    yPos += 10
  })

  // ========================================
  // PÁGINA 13 - CHECKLIST DIARIO
  // ========================================
  addNewPage()
  yPos = 30

  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(primaryOrange)
  doc.text("CAPÍTULO 10", margin, yPos)
  yPos += 10

  drawHeader("Checklist Diario del SDR")
  yPos += 5

  drawParagraph(
    "Tu rutina diaria determina tus resultados. Usá este checklist todos los días para mantener la consistencia."
  )

  yPos += 5
  drawSubheader("Mañana (8:00 - 12:00)")

  const manana = [
    "Revisar CRM: seguimientos pendientes y tareas del día",
    "Bloque de llamadas 1: 25 dials (9:00 - 10:30)",
    "Responder emails y LinkedIn messages",
    "Bloque de llamadas 2: 25 dials (11:00 - 12:00)",
  ]

  manana.forEach((item) => {
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.setTextColor(textGray)
    doc.text("☐ " + item, margin, yPos)
    yPos += 7
  })

  yPos += 5
  drawSubheader("Tarde (14:00 - 18:00)")

  const tarde = [
    "Investigación de nuevos prospectos (30 min)",
    "Personalizar y enviar 20-30 emails",
    "Bloque de llamadas 3: 20 dials (15:00 - 16:00)",
    "Conexiones y engagement en LinkedIn",
    "Actualizar CRM con notas de todas las interacciones",
  ]

  tarde.forEach((item) => {
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.setTextColor(textGray)
    doc.text("☐ " + item, margin, yPos)
    yPos += 7
  })

  yPos += 5
  drawSubheader("Cierre del día (17:30 - 18:00)")

  const cierre = [
    "Revisar métricas del día vs objetivos",
    "Preparar lista de seguimientos para mañana",
    "Identificar 1 cosa a mejorar para mañana",
  ]

  cierre.forEach((item) => {
    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.setTextColor(textGray)
    doc.text("☐ " + item, margin, yPos)
    yPos += 7
  })

  // ========================================
  // PÁGINA FINAL - CIERRE Y CTA
  // ========================================
  addNewPage()
  doc.setFillColor(darkBg)
  doc.rect(0, 0, pageWidth, pageHeight, "F")

  yPos = pageHeight / 2 - 40

  doc.setFont("helvetica", "bold")
  doc.setFontSize(28)
  doc.setTextColor(255, 255, 255)
  doc.text("¿LISTO PARA", pageWidth / 2, yPos, { align: "center" })
  yPos += 15
  doc.setTextColor(primaryOrange)
  doc.text("IMPLEMENTARLO?", pageWidth / 2, yPos, { align: "center" })

  yPos += 25
  doc.setFont("helvetica", "normal")
  doc.setFontSize(12)
  doc.setTextColor(180, 180, 180)
  const ctaText = doc.splitTextToSize(
    "Si querés que te ayudemos a implementar este playbook en tu equipo, o a armar un sistema de ventas completo, agendá una llamada con nuestro equipo.",
    contentWidth - 20
  )
  doc.text(ctaText, pageWidth / 2, yPos, { align: "center", maxWidth: contentWidth - 20 })

  yPos += 35
  doc.setFillColor(primaryOrange)
  doc.roundedRect(pageWidth / 2 - 50, yPos - 5, 100, 18, 9, 9, "F")
  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.setTextColor(255, 255, 255)
  doc.text("AGENDAR LLAMADA", pageWidth / 2, yPos + 5, { align: "center" })

  yPos += 35
  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.setTextColor(100, 100, 100)
  doc.text("www.mdktech.com", pageWidth / 2, yPos, { align: "center" })
  yPos += 8
  doc.text("hola@mdktech.com", pageWidth / 2, yPos, { align: "center" })

  // Logo footer
  doc.setFont("helvetica", "bold")
  doc.setFontSize(16)
  doc.setTextColor(255, 255, 255)
  doc.text("MDK", pageWidth / 2 - 8, pageHeight - 25, { align: "center" })
  doc.setFillColor(primaryOrange)
  doc.circle(pageWidth / 2 + 10, pageHeight - 28, 2, "F")

  // Generate PDF
  const pdfBuffer = doc.output("arraybuffer")

  return new NextResponse(pdfBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=Playbook-SDR-Moderno-MDK.pdf",
    },
  })
}
