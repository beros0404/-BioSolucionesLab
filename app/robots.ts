import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

// Necesario porque next.config.mjs usa output: "export" (sitio estático)
export const dynamic = "force-static"

// Se permite explícitamente a los rastreadores de buscadores de IA.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"]
const PRIVATE = ["/api/", "/admin", "/dashboard", "/auth/", "/cotizacion-exitosa"]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: PRIVATE })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}