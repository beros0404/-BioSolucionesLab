import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import FloatingSocialButtons from '@/components/floating-social-buttons'

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "StreamLine Laboratory - Molecular Diagnostics & Bioinformatics",
  description:
    "High-quality scientific solutions for molecular diagnostics, sequencing, and bioinformatic analysis. Speed, accuracy, and confidentiality.",
  generator: "v0.app",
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
      </body>
    </html>
  )
}
