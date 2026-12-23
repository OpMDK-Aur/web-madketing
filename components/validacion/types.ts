import type { ValidacionServicio } from "@/components/vsl/diagnostico-form-dialog"

export type { ValidacionServicio }

export type ValidacionFaq = {
  q: string
  a: string
}

export type ValidacionStep = {
  number: string
  title: string
  detail: string
}

export type ValidacionPricing = {
  title: string
  lines: string[]
  notes: string[]
}

export type ValidacionLandingContent = {
  servicio: ValidacionServicio
  badge: string
  title: string
  description: string
  h1: string
  h2: string
  cta: string
  microcopy: string
  dialogEyebrow: string
  costTitle: string
  costBody: string
  mechanismEyebrow: string
  mechanismTitle: string
  steps: ValidacionStep[]
  pricing?: ValidacionPricing
  extra?: {
    eyebrow: string
    title: string
    body: string
    points: string[]
  }
  deliverable?: {
    eyebrow: string
    title: string
    body: string
    items: string[]
  }
  investment?: {
    eyebrow: string
    title: string
    body: string
  }
  proof: {
    eyebrow: string
    title: string
    body: string
    showClientLogos: boolean
  }
  faqs: ValidacionFaq[]
  closeTitle: string
  closeBody: string
}
