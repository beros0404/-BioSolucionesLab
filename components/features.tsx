"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Zap, Shield, BarChart3, Sparkles } from "lucide-react"

const features = [
  {
    icon: CheckCircle2,
    title: "Servicio integral",
    description:
      "Acompañamos todo el proceso: desde el diseño experimental hasta la interpretación final de resultados. Una solución completa, orientada a resultados reales y decisiones informadas.",
  },
  {
    icon: Zap,
    title: "Resultados rápidos y accionables",
    description:
      "Entregamos reportes claros, precisos y listos para publicación o para una toma de decisiones oportuna y fundamentada.",
  },
  {
    icon: Shield,
    title: "Experiencia que guía, juventud que impulsa",
    description:
      "Combinamos la energía, creatividad y visión fresca de un equipo joven con la solidez, rigurosidad y eficacia de metodologías probadas. Esta sinergia nos permite innovar con propósito, ejecutar con precisión y adaptarnos con agilidad a los retos del entorno actual.",
  },
  {
    icon: BarChart3,
    title: "Atención personalizada",
    description:
      "Tratamos cada proyecto como lo que es: único. Escuchamos, entendemos y adaptamos nuestras soluciones para responder con precisión a las necesidades específicas de cada cliente.",
  },
]

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden py-24 sm:py-32 lg:py-36 bg-gradient-to-br from-slate-50 via-white to-emerald-50/50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
        

          <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              ¿Por qué elegir
            </span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> BIOSOLUCIONES LAB</span>
            <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">?</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
           Combinamos innovación tecnológica, rigor científico y asesoría experta para ofrecer resultados precisos, reproducibles y confiables.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative border-0 bg-white/60 backdrop-blur-sm shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm group-hover:blur-0"></div>
                
                <div className="relative z-10">
                  <CardHeader className="flex flex-row items-start space-x-4 space-y-0 pb-4">
                    <div className="rounded-xl bg-gradient-to-br from-secondary to-secondary/80 p-3 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg font-semibold text-foreground mt-2 group-hover:text-primary transition-colors duration-300">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                      {feature.description}
                    </p>
                  </CardContent>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/60 to-transparent pointer-events-none"></div>
    </section>
  )
}