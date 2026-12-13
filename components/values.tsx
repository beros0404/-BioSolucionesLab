"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Microscope, Lightbulb, Shield, Zap, Users, Star } from "lucide-react"

const values = [
  {
    icon: Microscope,
    title: "Precisión científica",
    description: "Aplicamos protocolos estrictos y metodologías validadas a nivel internacional, garantizando resultados confiables, reproducibles y alineados con los más altos estándares de calidad científica.",
  },
  {
    icon: Lightbulb,
    title: "Innovación constante",
    description: "Integración continua de las últimas tecnologías en diagnóstico molecular y herramientas de bioinformática, para mantenernos a la vanguardia en precisión, velocidad y profundidad analítica.",
  },
  {
    icon: Shield,
    title: "Compromiso ético",
    description: "Actuamos con confidencialidad, integridad y total transparencia, garantizando el respeto por la información, los procesos y las personas en cada etapa de nuestro trabajo.",
  },
  {
    icon: Zap,
    title: "Agilidad y cercanía",
    description: "Nos adaptamos con flexibilidad a tus necesidades específicas y tiempos de entrega, manteniendo siempre una comunicación directa, ágil y efectiva.",
  },
  {
    icon: Users,
    title: "Colaboración estratégica",
    description: "No actuamos solo como proveedores, sino como aliados estratégicos comprometidos con el éxito de cada proyecto. Aportamos valor desde la comprensión profunda de tus objetivos hasta la implementación efectiva de soluciones.",
  },
]

export default function Values() {
  return (
    <section id="values" className="relative overflow-hidden py-24 sm:py-32 lg:py-36 bg-gradient-to-br from-blue-50/70 via-white to-slate-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/15 to-secondary/15 px-4 py-2 backdrop-blur-sm border border-white/50 shadow-sm">
            <Star className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Nuestra Esencia
            </span>
          </div>

          <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              Nuestros
            </span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> Valores</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Los principios que guían nuestro trabajo y compromiso con la excelencia científica
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <Card 
                key={index} 
                className="group relative border-0 bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <CardContent className="relative z-10 p-6 h-full flex flex-col">
                  <div className="mb-4 rounded-xl bg-gradient-to-br from-secondary to-secondary/80 p-3 w-fit group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-3 text-lg group-hover:text-primary transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-grow group-hover:text-foreground/80 transition-colors duration-300">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/60 to-transparent pointer-events-none"></div>
    </section>
  )
}