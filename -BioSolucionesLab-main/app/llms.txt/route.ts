import { SITE, SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

export function GET() {
  const services = Object.entries(SITE.services)
    .map(([line, items]) => `## ${line}\n${items.map((i) => `- ${i}`).join("\n")}`)
    .join("\n\n")
  const body = `# ${SITE.name}

> ${SITE.description}

${services}

## Contacto
- Web: ${SITE_URL}
- Cotizaciones: ${SITE_URL}/#cotizacion
- Correo: ${SITE.email}
- Teléfono: +57 320 6432957
- Dirección: ${SITE.address.street}, ${SITE.address.city}, Colombia
- Horario: lunes a viernes, 8:00 a 18:00 (hora de Colombia)
`
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
