"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from 'next/navigation'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Send, ArrowRight, Loader2 } from "lucide-react"

const serviceSubServices = {
  "INVESTIGACIÓN CIENTÍFICA": [
    "Diseño y asesoría en biología molecular",
    "Asesoramiento en diseño experimental",
    "Secuenciación Sanger",
    "Secuenciación NGS",
    "Análisis Bioinformático",
    "Servicios especiales bajo demanda",
    "Diagnóstico de arbovirosis",
  ],
  "ANIMALES DE PRODUCCIÓN": [
    "Diagnóstico de patógenos porcinos",
    "Diagnóstico aviar",
    "Diagnóstico molecular de endosimbiontes",
    "Diagnóstico acuícola (Camarones)",
  ],
  "PRUEBAS PARA LA INDUSTRIA": [
    "Pruebas de esterilidad",
    "Identificación de microorganismos",
  ],
}

const serviceOptions = Object.keys(serviceSubServices) as (keyof typeof serviceSubServices)[]

const EMAILJS_CONFIG = {
  SERVICE_ID: "service_8sjeewl",
  TEMPLATE_ID: "template_w920iz5",
  PUBLIC_KEY: "gzFrYO95YVKKNgVqM"
}

export default function QuoteForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    subservice: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const savedService = sessionStorage.getItem('quoteService')
    const savedSubservice = sessionStorage.getItem('quoteSubservice')
    
    if (savedService && savedSubservice) {
      setFormData(prev => ({
        ...prev,
        service: savedService,
        subservice: savedSubservice
      }))
      
      sessionStorage.removeItem('quoteService')
      sessionStorage.removeItem('quoteSubservice')
    }

    const handleQuoteRequest = (event: CustomEvent) => {
      const { service, subservice } = event.detail
      setFormData(prev => ({
        ...prev,
        service,
        subservice
      }))
    }

    window.addEventListener('quoteRequest', handleQuoteRequest as EventListener)
    
    return () => {
      window.removeEventListener('quoteRequest', handleQuoteRequest as EventListener)
    }
  }, [])

  const availableSubservices = formData.service
    ? serviceSubServices[formData.service as keyof typeof serviceSubServices] || []
    : []

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    if (name === "service") {
      setFormData((prev) => ({ ...prev, [name]: value, subservice: "" }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
    
    if (error) setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      if (!formData.name || !formData.email || !formData.service || !formData.subservice || !formData.message) {
        throw new Error('Por favor completa todos los campos requeridos')
      }

      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: EMAILJS_CONFIG.SERVICE_ID,
          template_id: EMAILJS_CONFIG.TEMPLATE_ID,
          user_id: EMAILJS_CONFIG.PUBLIC_KEY,
          template_params: {
            to_email: 'administracion@biosolucioneslabo.com',
            from_name: formData.name,
            from_email: formData.email,
            phone: formData.phone || 'No proporcionado',
            service: formData.service,
            subservice: formData.subservice,
            message: formData.message,
            subject: `Solicitud de Cotización - ${formData.service}`,
            fecha: new Date().toLocaleString('es-CO', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })
          }
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Error al enviar el formulario')
      }

      router.push('/cotizacion-exitosa')

    } catch (err: any) {
      console.error('Error enviando email:', err)
      
      if (err.message?.includes('Invalid login') || err.message?.includes('Authentication')) {
        setError('Error de configuración del email. Por favor verifica las credenciales en EmailJS.')
      } else if (err.message?.includes('Quota') || err.message?.includes('limit')) {
        setError('Límite de emails excedido. Por favor contacta directamente a administracion@biosolucioneslabo.com')
      } else if (err.message?.includes('Template not found')) {
        setError('Error en la plantilla de email. Por favor verifica el Template ID.')
      } else {
        setError(err.message || 'Error al enviar el formulario. Por favor intenta nuevamente.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="cotizacion" className="relative overflow-hidden py-24 sm:py-32 lg:py-36 bg-gradient-to-br from-slate-50 via-white to-emerald-50/50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              Solicitar
            </span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> Cotización</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Cuéntanos sobre tu proyecto y te proporcionaremos una cotización personalizada
          </p>
        </div>

        <Card className="border-0 bg-white/70 backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden">
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 hover:opacity-100 transition-opacity duration-500 blur-sm hover:blur-0"></div>
          
          <CardContent className="relative z-10 pt-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  <strong>Error:</strong> {error}
                </div>
              )}

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-3 group">
                  <label className="block text-sm font-semibold text-foreground">Nombre Completo *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border-2 border-gray-200 bg-white/80 px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:border-primary/50"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div className="space-y-3 group">
                  <label className="block text-sm font-semibold text-foreground">Correo Electrónico *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border-2 border-gray-200 bg-white/80 px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:border-primary/50"
                    placeholder="tu.correo@example.com"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-3 group">
                  <label className="block text-sm font-semibold text-foreground">Teléfono / WhatsApp</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-xl border-2 border-gray-200 bg-white/80 px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:border-primary/50"
                    placeholder="+57 300 123 4567"
                  />
                </div>
                <div className="space-y-3 group">
                  <label className="block text-sm font-semibold text-foreground">Línea de Servicio *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border-2 border-gray-200 bg-white/80 px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:border-primary/50 appearance-none"
                  >
                    <option value="">Selecciona una línea de servicio</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {formData.service && availableSubservices.length > 0 && (
                <div className="space-y-3 group">
                  <label className="block text-sm font-semibold text-foreground">Servicio Específico *</label>
                  <select
                    name="subservice"
                    value={formData.subservice}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border-2 border-gray-200 bg-white/80 px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:border-primary/50 appearance-none"
                  >
                    <option value="">Selecciona un servicio específico</option>
                    {availableSubservices.map((subservice) => (
                      <option key={subservice} value={subservice}>
                        {subservice}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="space-y-3 group">
                <label className="block text-sm font-semibold text-foreground">Detalles del Proyecto *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full rounded-xl border-2 border-gray-200 bg-white/80 px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:border-primary/50 resize-none"
                  placeholder="Cuéntanos sobre tu proyecto: tipo de muestras, cantidad, requisitos específicos, plazos de entrega, información relevante sobre tu investigación..."
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-secondary to-secondary/90 hover:from-secondary/90 hover:to-secondary shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-white font-semibold py-6 text-base group disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Enviando Solicitud...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                    Enviar Solicitud de Cotización
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center pt-4">
                Al enviar este formulario, aceptas que nos contactemos contigo para proporcionarte la cotización.
                Tus datos están seguros y no serán compartidos con terceros.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/60 to-transparent pointer-events-none"></div>
    </section>
  )
}