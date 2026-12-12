"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { trackEvent } from "@/lib/analytics"
import { 
  CheckCircle, 
  ArrowRight, 
  Beaker, 
  Zap, 
  Sparkles, 
  FlaskConical, 
  TestTube,
  Factory,
  Microscope
} from "lucide-react"
import { useEffect, useState } from "react"

const formatScientificNames = (text: string) => {
  const scientificPatterns = [
    /\b(Clostridium\s+perfringens)\b/gi,
    /\b(Salmonella\s+spp\.)\b/gi,
    /\b(Brachyspira\s+hyodisenteriae)\b/gi,
    /\b(Brachyspira\s+pilosicoli)\b/gi,
    /\b(Wolbachia\s+spp)\b/gi,
    /\b(Vibrio\s+parahaemolyticus)\b/gi,
    /\b(Actinobacillus\s+pleuropneumoniae)\b/gi,
    /\b(Streptococcus\s+suis)\b/gi,
    /\b(Glaesserella\s+parasuis)\b/gi,
    /\b(Pasteurella\s+multocida)\b/gi,
    /\b(Mycoplasma\s+spp\.)\b/gi,
    /\b(Mycoplasma\s+hyopneumoniae)\b/gi,
    /\b(Mycoplasma\s+hyorhinis)\b/gi,
    /\b(Mycoplasma\s+gallisepticum)\b/gi,
    /\b(Mycoplasma\s+synoviae)\b/gi,
    /\b(Escherichia\s+coli)\b/gi,
    /\b(Clostridium\s+perfringens)\b/gi,
    /\b(Cardinium\s+spp)\b/gi,
    /\b(Arsenophonus\s+spp)\b/gi,
    /\b(Spiroplasma\s+spp)\b/gi,
    /\b(Enterocytozoon\s+hepatopenaei)\b/gi,
    /\b(Lawsonia)\b/gi,
    /\b(Salmonella)\b/gi,
    /\b(Clostridium)\b/gi,
    /\b(Brachyspira)\b/gi,
    /\b(Wolbachia)\b/gi,
    /\b(Vibrio)\b/gi,
    /\b(Actinobacillus)\b/gi,
    /\b(Streptococcus)\b/gi,
    /\b(Glaesserella)\b/gi,
    /\b(Pasteurella)\b/gi,
    /\b(Mycoplasma)\b/gi,
    /\b(Escherichia)\b/gi,
    /\b(Cardinium)\b/gi,
    /\b(Arsenophonus)\b/gi,
    /\b(Spiroplasma)\b/gi,
    /\b(Enterocytozoon)\b/gi,
    /\b(DENV)\b/gi,
    /\b(CHIKV)\b/gi,
    /\b(ZIKV)\b/gi,

  ];

  let formattedText = text;
  scientificPatterns.forEach(pattern => {
    formattedText = formattedText.replace(pattern, '<em>$1</em>');
  });

  return formattedText;
};

const ScientificText = ({ text }: { text: string }) => {
  const formattedText = formatScientificNames(text);
  return <span dangerouslySetInnerHTML={{ __html: formattedText }} />;
};

const services = {
  research: {
    title: "INVESTIGACIÓN CIENTÍFICA",
    description: "Innovación, desarrollo metodológico y asesoramiento técnico en biología molecular y bioinformática",
    subcategories: {
      design: {
        title: "Diseño y Asesoría",
        services: [
          {
            name: "Diseño y asesoría en biología molecular",
            specs: [
              "Cebadores para PCR convencional",
              "Cebadores para PCR en tiempo real",
              "Cebadores específicos para secuenciación Sanger",
              "Cebadores para amplificación de genes completos o fragmentos largos",
            ],
          },
          {
            name: "Asesoramiento en diseño experimental",
            specs: [
              "Planificación de experimentos de PCR/RT-PCR",
              "Optimización de condiciones de amplificación",
              "Selección y validación de controles positivos y negativos",
              "Estrategias para aumentar sensibilidad y especificidad",
              "Diseño de experimentos para estudios de expresión génica",
            ],
          },
        ],
      },
      sequencing: {
        title: "Secuenciación",
        services: [
          {
            name: "Secuenciación Sanger",
            specs: [
              "Secuenciación directa de productos de PCR",
              "Secuenciación de plásmidos y vectores",
              "Confirmación de mutaciones puntuales",
              "Verificación de inserciones y deleciones",
              "Control de calidad de clones bacterianos",
            ],
          },
          {
            name: "Secuenciación NGS",
            specs: [
              "Asesoría en preparación de librerías de amplicones y enriquecimiento para tecnología Illumina",
            ],
          },
        ],
      },
      bioinformatics: {
        title: "Análisis Bioinformático",
        services: [
          {
            name: "Análisis Bioinformático",
            specs: [
              "Análisis de posibles amplificaciones cruzadas",
              "Predicción de temperatura de fusión y parámetros de diseño óptimo",
              "Limpieza y ensamblado de cromatogramas",
              "Comparación con bases de datos",
              "Anotación y alineamiento de secuencias",
              "Análisis de variación genética (SNPs, indeles)",
              "Filogenia y relaciones evolutivas",
              "Generación de reportes técnicos y visualizaciones",
              "Identificación de taxones presentes",
            ],
          },
        ],
      },
      special: {
        title: "Servicios Especiales",
        services: [
          {
            name: "Servicios especiales bajo demanda",
            specs: [
              "Estandarización de protocolos para laboratorios",
              "Capacitación en técnicas de biología molecular",
              "Desarrollo de kits de diagnóstico a medida",
              "Consultoría para implementación de NGS en laboratorios",
            ],
          },
        ],
      },
      arbovirosis: {
        title: "Diagnóstico de Arbovirosis",
        services: [
          {
            name: "Diagnóstico de arbovirosis",
            specs: [
              "PCR en tiempo real para detección del virus dengue (DENI) – Serotipado D1-D4",
              "PCR en tiempo real para detección del virus chikungunya (CHIKY)",
              "PCR en tiempo real para detección del virus zika (ZIKY)",
              "Panel combinado de arbovirus (detección múltiple)",
            ],
          },
        ],
      },
    },
  },
  production: {
    title: "ANIMALES DE PRODUCCIÓN",
    description: "Diagnóstico molecular en especies de interés productivo terrestre y acuático",
    subcategories: {
      swine: {
        title: "Patógenos Porcinos",
        services: [
          {
            name: "Diagnóstico de patógenos porcinos",
            specs: [
              "PCR en tiempo real para detección y cuantificación del Síndrome Reproductivo y Respiratorio Porcino (PRRSV)",
              "PCR en tiempo real para detección y cuantificación del Circovirus Porcino Tipo 1 (PCV-1)",
              "PCR en tiempo real para detección y cuantificación del Circovirus Porcino Tipo 2 (PCV-2)",
              "PCR en tiempo real para detección y cuantificación del Circovirus Porcino Tipo 3 (PCV-3)",
              "PCR en tiempo real para detección y cuantificación del Parvovirus Porcino (PPV)",
              "PCR en tiempo real para detección del Virus de la Pseudorrabia (PRV, enfermedad de Aujeszky)",
              "PCR en tiempo real para detección del Virus de la Influenza Porcina tipo A (SIV)",
              "PCR en tiempo real para detección del Virus de la Influenza Porcina tipo A (subtipo H1N1)",
              "PCR en tiempo real para detección y cuantificación de <em>Lawsonia intracellularis</em>, <em>Clostridium perfringens</em>, <em>Salmonella</em> spp., <em>Brachyspira hyodisenteriae</em> y <em>Brachyspira pilosicoli</em>",
              "PCR en tiempo real para detección y cuantificación de patógenos respiratorios porcinos (<em>Actinobacillus pleuropneumoniae</em>, <em>Streptococcus suis</em>, <em>Glaesserella parasuis</em>, <em>Pasteurella multocida</em> y <em>Mycoplasma</em> spp.)",
              "PCR en tiempo real para detección y cuantificación de <em>Mycoplasma hyopneumoniae</em> y <em>Mycoplasma hyorhinis</em>",
            ],
          },
        ],
      },
      avian: {
        title: "Diagnóstico Aviar",
        services: [
          {
            name: "Diagnóstico aviar",
            specs: [
              "PCR en tiempo real para detección y cuantificación de <em>Mycoplasma gallisepticum</em> (cepa F vacunal y cepas de campo) y <em>Mycoplasma synoviae</em> (cepa H vacunal y cepas de campo)",
              "PCR múltiplex para la detección y cribado de <em>Escherichia coli</em> aviar patógena (APEC) – Panel de 20 factores de virulencia",
              "PCR en tiempo real para detección simultánea de genes toxigénicos de <em>Clostridium perfringens</em> (panel de 6 genes)",
            ],
          },
        ],
      },
      endosymbionts: {
        title: "Endosimbiontes",
        services: [
          {
            name: "Diagnóstico molecular de endosimbiontes",
            specs: [
              "Detección de <em>Wolbachia</em> spp. (wsp, PCR en tiempo real)",
              "Detección de <em>Cardinium</em> spp. (16S rDNA, PCR en tiempo real)",
              "Detección de <em>Arsenophonus</em> spp. (16S rDNA, PCR en tiempo real)",
              "Detección de <em>Spiroplasma</em> spp. (rpoB, PCR en tiempo real)",
            ],
          },
        ],
      },
      aquaculture: {
        title: "Diagnóstico Acuícola",
        services: [
          {
            name: "Diagnóstico acuícola (Camarones)",
            specs: [
              "Virus del Síndrome de la Mancha Blanca (WSSV) – PCR Cuantitativa en tiempo real",
              "Virus del Síndrome de Taura (TSV) – PCR Cuantitativa en tiempo real",
              "Virus de la Necrosis Hipodérmica y Hematopoyética Infecciosa (IHHNV) – PCR Cuantitativa en tiempo real",
              "Necrosis Hepatopancreática Aguda / Síndrome de Mortalidad Temprana (AHPND/EMS – <em>Vibrio parahaemolyticus</em>) – PCR Cuantitativa en tiempo real",
              "Hepatopancreatitis Microsporidial (EHP – <em>Enterocytozoon hepatopenaei</em>) – PCR Cuantitativa en tiempo real",
            ],
          },
        ],
      },
    },
  },
  industry: {
    title: "PRUEBAS PARA LA INDUSTRIA",
    description: "Control de calidad, bioseguridad y diagnóstico microbiológico en productos biotecnológicos y laboratorios de producción",
    subcategories: {
      sterility: {
        title: "Pruebas de Esterilidad",
        services: [
          {
            name: "Pruebas de esterilidad",
            specs: [
              "Esterilidad en cultivos celulares (detección de bacterias y hongos)",
              "Esterilidad en productos biotecnológicos (biológicos, vacunas, kits, reactivos)",
              "Esterilidad en medios de cultivo y soluciones tampón",
              "Detección de <em>Mycoplasma</em> por PCR",
            ],
          },
        ],
      },
      identification: {
        title: "Identificación Microbiológica",
        services: [
          {
            name: "Identificación de microorganismos",
            specs: [
              "Identificación bacteriana por secuenciación Sanger 16S rRNA",
              "Identificación de hongos por secuenciación Sanger ITS",
            ],
          },
        ],
      },
    },
  },
}

const scrollToContact = (service: string, subservice: string) => {
  trackEvent('select_service', { service_line: service, service_name: subservice })
  const quoteSection = document.getElementById('cotizacion')
  if (quoteSection) {
    sessionStorage.setItem('quoteService', service)
    sessionStorage.setItem('quoteSubservice', subservice)

    quoteSection.scrollIntoView({ behavior: 'smooth' })

    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('quoteRequest', {
        detail: { service, subservice }
      }))
    }, 500)
  } else {
    console.warn('No se encontró la sección de cotización, redirigiendo...')
    window.location.href = '/contacto'
  }
}

export default function Services() {
  const [activeTab, setActiveTab] = useState("research")

  useEffect(() => {
    const savedTab = sessionStorage.getItem('activeServiceTab')
    if (savedTab) {
      setActiveTab(savedTab)
      sessionStorage.removeItem('activeServiceTab')
    }

    const handleServiceTabChange = (event: CustomEvent) => {
      const { mainTab } = event.detail
      setActiveTab(mainTab)
    }

    window.addEventListener('serviceTabChange', handleServiceTabChange as EventListener)

    return () => {
      window.removeEventListener('serviceTabChange', handleServiceTabChange as EventListener)
    }
  }, [])

  return (
    <section id="services" className="relative overflow-hidden py-24 sm:py-32 lg:py-36 bg-gradient-to-br from-slate-50 via-white to-blue-50/50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              Portafolio de
            </span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> Servicios</span>
          </h2>
        </div>

        <Tabs defaultValue="research" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-12 h-auto gap-4 p-2 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/60 shadow-lg">
            {Object.entries(services).map(([key, service]) => (
              <TabsTrigger
                key={key}
                value={key}
                className="relative py-4 px-4 data-[state=active]:bg-green-50 data-[state=active]:border-green-200 data-[state=active]:border-2 data-[state=active]:shadow-md transition-all duration-500 rounded-xl group flex flex-col justify-between items-center w-full min-h-[150px] overflow-hidden text-center"
              >
                <div className="text-center space-y-2 w-full">
                  <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center group-data-[state=active]:from-green-100 group-data-[state=active]:to-green-200 transition-all duration-300 border border-green-100 group-data-[state=active]:border-green-200">
                    {key === 'research' && (
                      <Microscope className="h-6 w-6 text-green-600" />
                    )}
                    {key === 'production' && (
                      <TestTube className="h-6 w-6 text-green-600" />
                    )}
                    {key === 'industry' && (
                      <Factory className="h-6 w-6 text-green-600" />
                    )}
                  </div>

                  <h3 className="text-base font-bold text-gray-800 group-data-[state=active]:text-green-700 transition-colors duration-300 leading-tight">
                    {service.title}
                  </h3>

                  <div className="flex items-center justify-center min-h-[4rem] px-2">
                    <p className="text-xs text-gray-600 leading-tight group-data-[state=active]:text-green-600 transition-colors duration-300 text-center break-words hyphens-auto whitespace-normal">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-green-500 to-green-600 group-data-[state=active]:w-12 transition-all duration-500 rounded-full"></div>
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(services).map(([categoryKey, category]) => (
            <TabsContent key={categoryKey} value={categoryKey} className="focus:outline-none">
              <div className="space-y-8">
                <Tabs
                  defaultValue={Object.keys(category.subcategories)[0]}
                  className="w-full"
                >
                  <TabsList className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-12 h-auto p-2 bg-white/60 backdrop-blur-sm rounded-xl border border-white/50 shadow-sm">
                    {Object.entries(category.subcategories).map(([subKey, subcategory]) => (
                      <TabsTrigger
                        key={subKey}
                        value={subKey}
                        className="text-xs sm:text-sm py-3 data-[state=active]:bg-green-50 data-[state=active]:text-green-700 data-[state=active]:border data-[state=active]:border-green-200 data-[state=active]:shadow-md data-[state=active]:font-semibold transition-all duration-300 rounded-lg"
                      >
                        {subcategory.title}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {Object.entries(category.subcategories).map(([subKey, subcategory]) => (
                    <TabsContent key={subKey} value={subKey} className="focus:outline-none">
                      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
                        {subcategory.services.map((svc, index) => (
                          <Card
                            key={index}
                            className="group relative border-0 bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden h-full"
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-50 to-green-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            <div className="relative z-10">
                              <CardHeader className="pb-4">
                                <CardTitle className="text-xl font-bold text-foreground group-hover:text-green-700 transition-colors duration-300">
                                  {svc.name}
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="flex-grow">
                                <ul className="space-y-3 mb-6">
                                  {svc.specs.map((spec, specIndex) => (
                                    <li key={specIndex} className="flex gap-3 items-start group/item">
                                      <div className="rounded-full bg-gradient-to-br from-green-500 to-green-600 p-1 mt-0.5 group-hover/item:scale-110 transition-transform duration-300">
                                        <CheckCircle className="h-3 w-3 text-white" />
                                      </div>
                                      <span className="text-sm text-foreground leading-relaxed flex-1">
                                        <ScientificText text={spec} />
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </CardContent>
                              <div className="p-6 pt-0 mt-auto">
                                <Button
                                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-white font-semibold py-6"
                                  onClick={() => scrollToContact(category.title, svc.name)}
                                >
                                  Solicitar Cotización
                                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                                </Button>
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/60 to-transparent pointer-events-none"></div>
    </section>
  )
}