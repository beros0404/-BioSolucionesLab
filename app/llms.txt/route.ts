import { SITE, SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

export function GET() {
  const services = Object.entries(SITE.services)
    .map(([line, items]) => `## ${line}\n${items.map((i) => `- ${i}`).join("\n")}`)
    .join("\n\n")
  const body = `# ${SITE.name}

> ${SITE.description}

${services}

## Páginas
- Inicio: ${SITE_URL}
- Acerca de: ${SITE_URL}/about
- Valores: ${SITE_URL}/values
- Por qué elegirnos: ${SITE_URL}/features
- Contacto: ${SITE_URL}/contact
- Cotizaciones: ${SITE_URL}/#cotizacion

## Contacto
- Correo: ${SITE.email}
- Teléfono / WhatsApp: +57 312 2807681
- Dirección: ${SITE.address.street}, ${SITE.address.city}, Colombia
- Horario: lunes a viernes, 8:00 a 17:00; sábado, 8:00 a 12:00 (hora de Colombia)
`
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
