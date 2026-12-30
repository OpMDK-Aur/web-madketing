"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { ArrowRight, ArrowLeft, Loader2, Check, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { MDK_PHONE_DISPLAY, MDK_WHATSAPP_URL } from "@/components/validacion/contact"
import { getAgendaUrl, isGhlAgendaUrl, PUBLIC_AGENDA_URL, readAgendaUtms } from "@/components/validacion/agenda"
import { GhlAgendaEmbed } from "@/components/validacion/ghl-agenda-embed"
import { pushDataLayer } from "@/components/validacion/tracking"
import { getLandingTag } from "@/components/validacion/landing-tags"
import { clearConfirmationGuard, persistAttribution, readUrlAttrib } from "@/components/validacion/attrib"

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

export type ValidacionServicio =
  | "prospeccion-b2b"
  | "ads-ia"
  | "ecommerce-resultados"
  | "ruta-crecimiento-comercial"

interface DiagnosticoFormDialogProps {
  children: React.ReactNode
  className?: string
  servicio?: ValidacionServicio
  eyebrow?: string
  ubicacionCta?: string
}

const posiciones = [
  { value: "CEO", label: "CEO / Fundador" },
  { value: "Gerente Comercial", label: "Gerente Comercial" },
  { value: "Vendedor", label: "Vendedor" },
]

const cantidadOptions = [
  { value: "No cuento con vendedores", label: "No cuento con vendedores" },
  { value: "Yo soy el vendedor", label: "Yo soy el vendedor" },
  { value: "1 a 3 vendedores", label: "1 a 3 vendedores" },
  { value: "4 a 6 vendedores", label: "4 a 6 vendedores" },
  { value: "7 a 10 vendedores", label: "7 a 10 vendedores" },
  { value: "Más de 10 vendedores", label: "Más de 10 vendedores" },
]

const emptyForm = {
  nombreCompleto: "",
  email: "",
  telefono: "",
  nombreEmpresa: "",
  paginaWeb: "",
  posicion: "",
  cantidadVendedores: "",
}

export function DiagnosticoFormDialog({
  children,
  className,
  servicio,
  eyebrow = "Diagnóstico Gratuito",
  ubicacionCta = "form_success",
}: DiagnosticoFormDialogProps) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submittingRef = useRef(false)
  const [formData, setFormData] = useState(emptyForm)
  const [submitError, setSubmitError] = useState("")
  const [lead, setLead] = useState({ nombreCompleto: "", email: "", telefono: "" })
  const agendaHref = useMemo(
    () => getAgendaUrl(servicio, readAgendaUtms(), lead),
    [servicio, lead, open, step],
  )
  const ghlAgenda = isGhlAgendaUrl(agendaHref)

  useEffect(() => {
    if (open) {
      setStep(1)
      setSubmitError("")
    }
  }, [open])

  useEffect(() => {
    if (!open || step !== 4) return

    pushDataLayer({
      event: "agenda_view",
      servicio: servicio || "",
    })

    if (ghlAgenda) {
      persistAttribution({ ...readUrlAttrib(), servicio: servicio || "" })
      pushDataLayer({
        event: "mdk_agenda_click",
        servicio: servicio || "",
        ubicacion_cta: ubicacionCta,
      })
    }
  }, [open, step, servicio, ghlAgenda, ubicacionCta])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    if (submittingRef.current) return
    submittingRef.current = true
    setIsSubmitting(true)
    setSubmitError("")

    try {
      const currentUrl = typeof window !== "undefined" ? window.location.href : ""
      const utms = readAgendaUtms()

      const webhookData = {
        nombreCompleto: formData.nombreCompleto,
        email: formData.email,
        telefono: formData.telefono,
        nombreEmpresa: formData.nombreEmpresa,
        paginaWeb: formData.paginaWeb,
        posicion: formData.posicion,
        cantidadVendedores: formData.cantidadVendedores,
        urlOrigen: currentUrl,
        timestamp: new Date().toISOString(),
        servicio: servicio || "",
        landing: getLandingTag(servicio),
        ...utms,
      }

      const response = await fetch("/api/diagnostico", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(webhookData),
      })
      const result = await response.json().catch(() => ({ success: false }))

      if (!response.ok || !result.success) {
        setSubmitError("No pudimos enviar tus datos. Probá de nuevo o escribinos por WhatsApp.")
        return
      }

      if (typeof window !== "undefined") {
        window.dataLayer = window.dataLayer || []
        if (servicio) {
          window.dataLayer.push({
            event: "mdk_validacion_lead",
            servicio,
            ...utms,
          })
        } else {
          window.dataLayer.push({
            event: "lead-vsl-2026",
            nombreCompleto: formData.nombreCompleto,
            email: formData.email,
            telefono: formData.telefono,
            nombreEmpresa: formData.nombreEmpresa,
            paginaWeb: formData.paginaWeb,
            posicion: formData.posicion,
            cantidadVendedores: formData.cantidadVendedores,
          })
        }
      }

      persistAttribution({
        ...readUrlAttrib(),
        servicio: servicio || "",
        urlOrigen: currentUrl,
      })
      clearConfirmationGuard()

      setLead({
        nombreCompleto: formData.nombreCompleto,
        email: formData.email,
        telefono: formData.telefono,
      })
      setFormData(emptyForm)
      setStep(4)
    } catch (error) {
      console.error("Error submitting form:", error)
      setSubmitError("No pudimos enviar tus datos. Probá de nuevo o escribinos por WhatsApp.")
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  const isStep1Valid =
    Boolean(formData.nombreCompleto.trim()) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()) &&
    Boolean(formData.telefono.trim())
  const isStep2Valid =
    Boolean(formData.nombreEmpresa.trim()) &&
    /^(https?:\/\/)?[^\s]+\.[^\s]+$/i.test(formData.paginaWeb.trim())
  const isStep3Valid = formData.posicion && formData.cantidadVendedores

  const canProceed = () => {
    if (step === 1) return isStep1Valid
    if (step === 2) return isStep2Valid
    if (step === 3) return isStep3Valid
    return false
  }

  const nextStep = () => {
    if (submittingRef.current || isSubmitting) return
    if (step < 3 && canProceed()) {
      setStep(step + 1)
    } else if (step === 3 && canProceed()) {
      handleSubmit()
    }
  }

  const prevStep = () => {
    if (step > 1 && step < 4) setStep(step - 1)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && canProceed() && !isSubmitting && !submittingRef.current) {
      e.preventDefault()
      nextStep()
    }
  }

  const stepTitles = [
    { title: "Datos de contacto", subtitle: "Para poder comunicarnos contigo" },
    { title: "Tu empresa", subtitle: "Contanos sobre tu negocio" },
    { title: "Tu equipo", subtitle: "Para personalizar tu diagnóstico" },
    { title: "Elegí tu horario", subtitle: "La reunión queda en el calendario comercial" },
  ]

  const isAgenda = step === 4

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className={cn(
          "flex max-h-[100dvh] flex-col gap-0 p-0 bg-gradient-to-b from-zinc-900 to-zinc-950 border-zinc-800 text-white overflow-hidden shadow-2xl",
          isAgenda && ghlAgenda ? "h-[100dvh] sm:max-w-[980px]" : isAgenda ? "sm:max-w-[760px]" : "sm:max-w-[480px]",
          servicio ? "mdk-dialog-landing" : "",
          className,
        )}
      >
        <DialogTitle className="sr-only">{stepTitles[Math.min(step, 4) - 1].title}</DialogTitle>
        <DialogDescription className="sr-only">
          {stepTitles[Math.min(step, 4) - 1].subtitle}
        </DialogDescription>

        <div className={`relative shrink-0 px-6 pr-12 border-b border-zinc-800/50 ${isAgenda && ghlAgenda ? "pt-4 pb-3" : "pt-6 pb-4"}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />

          <div className="relative flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-zinc-400">{eyebrow}</span>
            </div>
            <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-1 rounded-full">
              {isAgenda ? "Agenda" : `Paso ${step} de 3`}
            </span>
          </div>

          <div className="relative h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${isAgenda ? 100 : (step / 3) * 100}%` }}
            />
          </div>

          <div className="mt-4">
            <h3 className="text-lg font-semibold text-white">{stepTitles[Math.min(step, 4) - 1].title}</h3>
            <p className="text-sm text-zinc-500">{stepTitles[Math.min(step, 4) - 1].subtitle}</p>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5" onKeyDown={handleKeyDown}>
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-2 duration-200">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Nombre completo</label>
                <Input
                  placeholder="Juan Pérez"
                  value={formData.nombreCompleto}
                  onChange={(e) => handleInputChange("nombreCompleto", e.target.value)}
                  className="h-11 bg-zinc-800/60 border-zinc-700/50 text-white placeholder:text-zinc-600 focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                  autoFocus
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Email</label>
                <Input
                  type="email"
                  placeholder="juan@empresa.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="h-11 bg-zinc-800/60 border-zinc-700/50 text-white placeholder:text-zinc-600 focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Teléfono</label>
                <Input
                  type="tel"
                  placeholder="+54 9 351 123-4567"
                  value={formData.telefono}
                  onChange={(e) => handleInputChange("telefono", e.target.value)}
                  className="h-11 bg-zinc-800/60 border-zinc-700/50 text-white placeholder:text-zinc-600 focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-2 duration-200">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Nombre de la empresa</label>
                <Input
                  placeholder="Mi Empresa S.A."
                  value={formData.nombreEmpresa}
                  onChange={(e) => handleInputChange("nombreEmpresa", e.target.value)}
                  className="h-11 bg-zinc-800/60 border-zinc-700/50 text-white placeholder:text-zinc-600 focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                  autoFocus
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Página web</label>
                <Input
                  type="url"
                  placeholder="https://miempresa.com"
                  value={formData.paginaWeb}
                  onChange={(e) => handleInputChange("paginaWeb", e.target.value)}
                  className="h-11 bg-zinc-800/60 border-zinc-700/50 text-white placeholder:text-zinc-600 focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 animate-in fade-in slide-in-from-right-2 duration-200">
              <div className="space-y-2.5">
                <label className="text-sm font-medium text-zinc-300">Tu posición</label>
                <div className="grid grid-cols-3 gap-2">
                  {posiciones.map((pos) => (
                    <button
                      key={pos.value}
                      type="button"
                      onClick={() => handleInputChange("posicion", pos.value)}
                      className={cn(
                        "relative px-3 py-3 rounded-lg border text-center transition-all duration-200",
                        formData.posicion === pos.value
                          ? "border-primary bg-primary/15 text-white shadow-[0_0_0_1px_rgba(var(--primary),0.3)]"
                          : "border-zinc-700/50 bg-zinc-800/40 text-zinc-400 hover:border-zinc-600 hover:bg-zinc-800/60 hover:text-zinc-300",
                      )}
                    >
                      {formData.posicion === pos.value && (
                        <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                      )}
                      <span className="text-sm font-medium">{pos.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="text-sm font-medium text-zinc-300">Cantidad De Vendedores:</label>
                <div className="grid grid-cols-2 gap-2">
                  {cantidadOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleInputChange("cantidadVendedores", opt.value)}
                      className={cn(
                        "relative px-3 py-2.5 rounded-lg border text-left transition-all duration-200",
                        formData.cantidadVendedores === opt.value
                          ? "border-primary bg-primary/15 text-white shadow-[0_0_0_1px_rgba(var(--primary),0.3)]"
                          : "border-zinc-700/50 bg-zinc-800/40 text-zinc-400 hover:border-zinc-600 hover:bg-zinc-800/60 hover:text-zinc-300",
                      )}
                    >
                      {formData.cantidadVendedores === opt.value && (
                        <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                      )}
                      <span className="text-xs font-medium leading-tight">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {isAgenda && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {agendaHref && ghlAgenda ? (
                <div className="space-y-3">
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Recibimos tus datos. Elegí tu horario en el calendario.
                  </p>
                  <GhlAgendaEmbed src={agendaHref} />
                  <a
                    href={agendaHref || PUBLIC_AGENDA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-xs text-zinc-400 hover:text-white transition-colors"
                  >
                    Si el calendario no carga, abrilo en una pestaña nueva
                  </a>
                </div>
              ) : agendaHref ? (
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 text-center space-y-4">
                  <p className="text-lg font-semibold text-white">Recibimos tus datos.</p>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Elegí tu horario en el calendario. Se abre en una pestaña nueva.
                  </p>
                  <Button asChild className={`bg-gradient-mdk rounded-full ${servicio ? "mdk-agenda-cta text-[#141414] hover:opacity-100" : "text-white hover:opacity-90"}`}>
                    <a
                      href={agendaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        persistAttribution({ ...readUrlAttrib(), servicio: servicio || "" })
                        pushDataLayer({
                          event: "mdk_agenda_click",
                          servicio: servicio || "",
                          ubicacion_cta: ubicacionCta,
                        })
                      }}
                    >
                      Elegí tu horario
                    </a>
                  </Button>
                </div>
              ) : (
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 text-center space-y-4">
                  <p className="text-lg font-semibold text-white">Recibimos tus datos.</p>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    El calendario comercial se conecta en breve. Mientras tanto, coordinamos el horario por WhatsApp.
                  </p>
                  <Button asChild className={`bg-gradient-mdk rounded-full ${servicio ? "mdk-agenda-cta text-[#141414] hover:opacity-100" : "text-white hover:opacity-90"}`}>
                    <a href={MDK_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      Escribinos al {MDK_PHONE_DISPLAY}
                    </a>
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>

        {!isAgenda ? (
          <div className="shrink-0 px-6 py-4 bg-zinc-900/50 border-t border-zinc-800/50">
            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                onClick={prevStep}
                disabled={step === 1}
                className={cn(
                  "text-zinc-400 hover:text-white hover:bg-zinc-800",
                  step === 1 && "opacity-0 pointer-events-none",
                )}
              >
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Anterior
              </Button>

              <Button
                type="button"
                onClick={nextStep}
                disabled={!canProceed() || isSubmitting}
                className={cn(
                  "h-10 px-5 font-medium transition-all",
                  canProceed()
                    ? "bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20"
                    : "bg-zinc-700 text-zinc-400",
                )}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : step === 3 ? (
                  <>
                    Agendar llamada
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </>
                ) : (
                  <>
                    Continuar
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </>
                )}
              </Button>
            </div>

            {step === 3 && (
              <p className="text-xs text-zinc-500 text-center mt-3">
                Al continuar, elegís tu horario en el siguiente paso
              </p>
            )}
            {submitError ? (
              <p className="text-xs text-red-400 text-center mt-3">{submitError}</p>
            ) : null}
          </div>
        ) : (
          <div className="shrink-0 px-6 py-4 bg-zinc-900/50 border-t border-zinc-800/50 text-center">
            <p className="text-xs text-zinc-500">
              Si el calendario no carga, escribinos por WhatsApp al {MDK_PHONE_DISPLAY}.
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
