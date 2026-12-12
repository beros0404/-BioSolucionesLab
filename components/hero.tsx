"use client"

import { Button } from "@/components/ui/button"
import { trackEvent } from "@/lib/analytics"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link" // Missing import

export default function Hero() {
  const handleQuoteClick = () => {
    trackEvent("click_quote_cta", { location: "hero" })
    const quoteSection = document.getElementById('cotizacion')
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleServicesClick = () => {
    const servicesSection = document.getElementById('services')
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="inicio" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 bg-gradient-to-r from-[#6B21A8] to-[#102a5a] overflow-hidden">
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <h1 className="mb-8 text-balance text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight">
          <span className="block text-[#39FF14] drop-shadow-md">
            BioSoluciones Lab
          </span>
          <span className="block text-white">
            impulsa la innovación en biología molecular
          </span>
        </h1>

        <p className="mb-10 text-balance text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed font-light text-gray-200">
          Transformamos la investigación y el diagnóstico con tecnologías avanzadas
          de secuenciación, análisis genético y desarrollo biotecnológico de precisión.
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-10">
          <button 
            className="bg-white text-primary font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-md hover:shadow-lg hover:bg-gray-100 transition-all duration-300"
            onClick={handleServicesClick}
          >
            Explorar Servicios
          </button>
          <button 
            className="bg-[#39FF14] text-black font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-md hover:bg-[#32e012] transition-all duration-300"
            onClick={handleQuoteClick}
          >
            Solicitar Cotización
          </button>
          
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-32 bg-gradient-to-t from-[#102a5a]/60 to-transparent blur-2xl opacity-40"></div>
    </section>
  )
}