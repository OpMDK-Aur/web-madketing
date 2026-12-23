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

export type ValidacionOffer = {
  eyebrow: string
  primary: string
  primaryNote: string
  secondary?: string
  secondaryNote?: string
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
  chips: string[]
  dialogEyebrow: string
  compareTitle: string
  today: string[]
  withMdk: string[]
  stepsTitle: string
  steps: ValidacionStep[]
  offer: ValidacionOffer
  proofLine: string
  showClientLogos: boolean
  faqs: ValidacionFaq[]
  closeTitle: string
}
