export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://biosolucioneslabo.com").replace(/\/$/, "")

export const SITE = {
  name: "BioSoluciones Lab",
  description:
    "Laboratorio en Medellín, Colombia: diagnóstico molecular, secuenciación Sanger y NGS, diseño de cebadores y análisis bioinformático para investigación, producción animal e industria.",
  email: "administracion@biosolucioneslabo.com",
  phone: "+573206432957",
  address: { street: "Cra 55 Calle 64-73 Local 233", city: "Medellín", region: "Antioquia", country: "CO" },
  geo: { lat: 6.2442, lng: -75.5695 },
  social: ["https://instagram.com/BiosolucionesLab1", "https://linkedin.com/company/biosoluciones-lab"],
  services: {
    "Investigación Científica": [
      "Diseño de cebadores y sondas",
      "Asesoramiento en diseño experimental",
      "Secuenciación Sanger",
      "Secuenciación NGS (asesoría en librerías Illumina)",
      "Análisis bioinformático avanzado",
      "Diagnóstico de arbovirosis",
    ],
    "Animales de Producción": [
      "Diagnóstico de patógenos porcinos",
      "Diagnóstico aviar",
      "Diagnóstico molecular de endosimbiontes",
      "Diagnóstico acuícola (camarones)",
    ],
    "Pruebas para la Industria": ["Pruebas de esterilidad", "Identificación de microorganismos"],
  } as Record<string, string[]>,
}
