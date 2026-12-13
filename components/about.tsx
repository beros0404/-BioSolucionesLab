"use client"

import { Users, Target, Zap } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32 lg:py-36 bg-gradient-to-br from-slate-50 via-white to-blue-50/50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
        

          <h2 className="mb-12 text-4xl font-bold sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              Quiénes
            </span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> Somos</span>
          </h2>

         <div className="space-y-8 text-muted-foreground leading-relaxed text-lg sm:text-xl max-w-4xl mx-auto">
  <p className="text-xl sm:text-2xl leading-relaxed font-light">
    En <span className="font-semibold text-primary">BioSoluciones Lab</span> somos un equipo 
    <span className="font-medium text-secondary"> multidisciplinario joven, dinámico y comprometido</span> con la ciencia aplicada. 
    Nacimos con la visión de acercar la biología molecular y la bioinformática a la realidad productiva, 
    clínica e investigativa ofreciendo resultados 
    <span className="font-medium text-foreground"> rápidos, confiables y útiles</span> para la toma de decisiones.
  </p>

  <p className="text-lg sm:text-xl leading-relaxed font-light">
    Nuestra labor integra tres líneas estratégicas:
  </p>

  <div className="space-y-4 text-lg sm:text-xl leading-relaxed font-light">
    <p>
      <span className="font-semibold text-primary">🔬 Investigación científica:</span> impulsamos la innovación mediante el 
      <span className="font-medium text-primary"> diseño experimental, desarrollo metodológico y análisis bioinformático</span>, 
      acompañando a grupos de investigación, universidades y centros clínicos en sus proyectos de genómica y diagnóstico.
    </p>

    <p>
      <span className="font-semibold text-secondary">🐖 Animales de producción:</span> desarrollamos y aplicamos 
      <span className="font-medium text-secondary"> ensayos moleculares para la detección precisa de patógenos</span> en porcinos, 
      aves y camarones, contribuyendo a mejorar la salud animal y la productividad sostenible.
    </p>

    <p>
      <span className="font-semibold text-foreground">🏭 Pruebas para la industria:</span> ofrecemos soluciones de 
      <span className="font-medium text-foreground"> control de calidad molecular y bioseguridad</span>, asegurando la confiabilidad 
      de productos biotecnológicos, medios, reactivos y entornos de laboratorio.
    </p>
  </div>

  <p className="text-lg sm:text-xl leading-relaxed font-light">
    En cada línea de trabajo, combinamos 
    <span className="font-medium text-primary"> tecnología</span>, 
    <span className="font-medium text-secondary"> asesoría experta</span> y un 
    <span className="font-medium text-foreground"> alto estándar de calidad</span>, 
    brindando un servicio flexible, personalizado y científicamente sólido.
  </p>
</div>


         
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/60 to-transparent pointer-events-none"></div>
    </section>
  )
}