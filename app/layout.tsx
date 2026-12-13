import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import FloatingSocialButtons from '@/components/floating-social-buttons'
import GoogleAnalytics from "@/components/google-analytics"
import ClickTracker from "@/components/click-tracker"
import { SITE, SITE_URL } from "@/lib/site"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

const title = `${SITE.name} - Diagnóstico molecular, secuenciación y bioinformática`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { title, description: SITE.description, url: SITE_URL, siteName: SITE.name, locale: "es_CO", type: "website" },
  twitter: { card: "summary_large_image", title, description: SITE.description },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  description: SITE.description,
  url: SITE_URL,
  image: `${SITE_URL}/logo.png`,
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "12:00" },
  ],
  sameAs: SITE.social,
  makesOffer: Object.entries(SITE.services).flatMap(([line, items]) =>
    items.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, category: line } })),
  ),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>
        {children}
        <FloatingSocialButtons />
        <GoogleAnalytics />
        <ClickTracker />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
