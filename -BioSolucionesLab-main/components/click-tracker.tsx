"use client"

import { useEffect } from "react"
import { trackEvent } from "@/lib/analytics"

/** Mide clics en teléfono, correo y redes sociales sin tocar cada componente. */
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a")
      if (!a) return
      const href = a.getAttribute("href") || ""
      if (href.startsWith("tel:")) trackEvent("click_phone", { link_url: href })
      else if (href.startsWith("mailto:")) trackEvent("click_email", { link_url: href })
      else if (/instagram\.com|linkedin\.com/.test(href)) trackEvent("click_social", { link_url: href })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])
  return null
}
