"use client"

import Link from "next/link"
import { CheckCircle, ArrowLeft, Mail, Clock, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SuccessContent() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-emerald-50/50">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-green-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icono animado */}
          <div className="mb-12">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-green-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-green-500 to-emerald-600 rounded-full p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <CheckCircle className="h-24 w-24 text-white" />
              </div>
              <Sparkles className="absolute -top-2 -right-2 h-8 w-8 text-yellow-400 animate-bounce" />
            </div>
          </div>

          <h1 className="mb-8 text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">
            <span className="bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">
              ¡Solicitud Recibida!
            </span>
          </h1>

          <p className="text-2xl text-gray-700 mb-12 leading-relaxed max-w-3xl mx-auto">
            <strong className="text-green-600">Ya recibimos tu solicitud de cotización</strong>
            <br />
            y nos pondremos en contacto contigo lo antes posible.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-green-200 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center gap-4 mb-6">
                <Clock className="h-10 w-10 text-green-600" />
                <span className="text-2xl font-semibold text-gray-800">Tiempo de Respuesta</span>
              </div>
              <p className="text-gray-600 text-xl mb-2">
                <strong>Menos de 24 horas hábiles</strong>
              </p>
              <p className="text-gray-500">
                Nuestro equipo revisará tu solicitud y te contactará pronto
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-blue-200 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center gap-4 mb-6">
                <Mail className="h-10 w-10 text-blue-600" />
                <span className="text-2xl font-semibold text-gray-800">Contacto Directo</span>
              </div>
              <p className="text-gray-600 text-xl mb-2">
                <strong>administracion@biosolucioneslabo.com</strong>
              </p>
              <p className="text-gray-500">
                Para consultas urgentes o información adicional
              </p>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-purple-200 mb-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">¿Qué sigue ahora?</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="space-y-4">
                <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
                  <span className="text-purple-600 font-bold text-xl">1</span>
                </div>
                <h4 className="text-xl font-semibold text-gray-800">Revisión de Proyecto</h4>
                <p className="text-gray-600">Analizaremos los detalles específicos de tu solicitud</p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
                  <span className="text-purple-600 font-bold text-xl">2</span>
                </div>
                <h4 className="text-xl font-semibold text-gray-800">Cotización Personalizada</h4>
                <p className="text-gray-600">Prepararemos una propuesta adaptada a tus necesidades</p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
                  <span className="text-purple-600 font-bold text-xl">3</span>
                </div>
                <h4 className="text-xl font-semibold text-gray-800">Contacto Inmediato</h4>
                <p className="text-gray-600">Te llamaremos o escribiremos para coordinar</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Button asChild size="lg" className="bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white px-10 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300">
              <Link href="/" className="flex items-center gap-3">
                <ArrowLeft className="h-6 w-6" />
                Volver al Inicio
              </Link>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="border-2 border-gray-300 hover:border-green-500 text-gray-700 hover:text-green-700 px-10 py-6 text-lg transition-all duration-300">
              <Link href="/#services" className="flex items-center gap-3">
                Explorar Servicios
              </Link>
            </Button>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <p className="text-xl text-gray-600 mb-2">
              Gracias por confiar en{" "}
              <strong className="text-green-700">BioSoluciones Lab</strong>
            </p>
            <p className="text-gray-500">
              Innovación y precisión en biología molecular
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}