"use client"

import { useEffect } from "react"

/** El modal se monta en un portal fuera de .mdk-validacion-root; las variables de fuente tienen que vivir en <html> mientras dura la landing. */
export function ValidacionFontScope({ classes }: { classes: string }) {
  useEffect(() => {
    const root = document.documentElement
    const names = classes.split(/\s+/).filter(Boolean)
    names.forEach((name) => root.classList.add(name))
    root.classList.add("mdk-validacion-fonts")
    return () => {
      names.forEach((name) => root.classList.remove(name))
      root.classList.remove("mdk-validacion-fonts")
    }
  }, [classes])

  return null
}
