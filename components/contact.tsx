"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Clock, User, Users, Instagram, Linkedin, Send, MessageCircle } from "lucide-react"

export default function Contact() {
  const handleQuoteClick = () => {
    const quoteSection = document.getElementById('cotizacion')
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32 lg:py-36 bg-gradient-to-br from-blue-50/70 via-white to-slate-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-gradient-to-r from-blue-100/40 to-emerald-100/40 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
         

          <h2 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              Contácta
            </span>
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">nos</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Estamos listos para colaborar en tu próximo proyecto. Hablemos sobre cómo podemos ayudarte.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1 space-y-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-semibold mb-3 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                Información de Contacto
              </h3>
              <p className="text-muted-foreground text-sm font-light">
                Múltiples formas de ponerte en contacto con nuestro equipo especializado.
              </p>
            </div>

            <div className="space-y-4">
              <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-500">
                <div className="rounded-xl bg-gradient-to-br from-secondary to-secondary/80 p-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1 text-sm">Email</h4>
                  <a
                    href="mailto:administracion@biosolucioneslabo.com"
                    className="text-muted-foreground hover:text-secondary transition-colors duration-300 text-sm font-medium"
                  >
                    administracion@biosolucioneslabo.com
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-500">
                <div className="rounded-xl bg-gradient-to-br from-secondary to-secondary/80 p-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1 text-sm">Teléfono</h4>
                  <a
                    href="tel:+573122807681"
                    className="text-muted-foreground hover:text-secondary transition-colors duration-300 text-sm font-medium"
                  >
                    +57 312 2807681
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-500">
                <div className="rounded-xl bg-gradient-to-br from-secondary to-secondary/80 p-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1 text-sm">Dirección</h4>
                  <p className="text-muted-foreground text-sm font-medium">
                    Cra 55 Calle 64-73 Local 233<br />
                    Medellín, Colombia
                  </p>
                </div>
              </div>

              <div className="group p-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-500">
                <div className="flex items-start gap-4 mb-3">
                  <div className="rounded-xl bg-gradient-to-br from-secondary to-secondary/80 p-3 flex-shrink-0">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">Síguenos</h4>
                  </div>
                </div>
                <div className="flex gap-3">
                  <a
                    href="https://www.instagram.com/biosolucioneslab/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 p-3 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 text-white hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center group/social"
                  >
                    <Instagram className="h-5 w-5 group-hover/social:scale-110 transition-transform duration-300" />
                  </a>
                 
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="border-0 shadow-2xl rounded-2xl overflow-hidden hover:shadow-3xl transition-all duration-500">
              <CardContent className="p-0">
                <div className="h-64 sm:h-80 bg-muted relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d-75.5695!3d6.2442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTQnMzkuMiJOIDc1wrAzNCcxMC4xIlc!5e0!3m2!1ses!2sco!4v1620000000000!5m2!1ses!2sco"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de BioSoluciones Lab"
                    className="absolute inset-0"
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-2xl border border-white/50">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-gradient-to-br from-secondary to-secondary/80 p-2">
                          <MapPin className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground text-sm">Nuestra ubicación</h4>
                          <p className="text-muted-foreground text-xs font-medium">
                            Cra 55 Calle 64-73 Local 233, Medellín
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 sm:grid-cols-2">
              <Card className="border-0 shadow-2xl rounded-2xl overflow-hidden bg-gradient-to-br from-white to-blue-50/50 hover:shadow-3xl transition-all duration-500 group">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="rounded-xl bg-gradient-to-br from-secondary to-secondary/80 p-2 group-hover:scale-110 transition-transform duration-300">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">Nuestro Equipo</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-sm hover:shadow-md hover:border-secondary/20 transition-all duration-300">
                      <h4 className="font-semibold text-foreground text-sm mb-1">Enderson Murillo Ramos</h4>
                      <p className="text-muted-foreground text-xs font-medium">Director científico</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-sm hover:shadow-md hover:border-secondary/20 transition-all duration-300">
                      <h4 className="font-semibold text-foreground text-sm mb-1">Camilo Madera Miranda</h4>
                      <p className="text-muted-foreground text-xs font-medium">Coordinador de procesos</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-2xl rounded-2xl overflow-hidden bg-gradient-to-br from-white to-emerald-50/50 hover:shadow-3xl transition-all duration-500 group">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="rounded-xl bg-gradient-to-br from-secondary to-secondary/80 p-2 group-hover:scale-110 transition-transform duration-300">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">Horario</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="text-center p-5 rounded-xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-sm">
                    <div className="text-2xl font-bold text-foreground mb-1 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        Lunes a Viernes
                      </div>
                      <div className="text-muted-foreground text-sm font-semibold">8:00 AM - 5:00 PM</div>
                      <div className="text-2xl font-bold text-foreground mb-1 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        Sábado
                      </div>
                      <div className="text-muted-foreground text-sm font-semibold">8:00 AM - 12:00 PM</div>
                    </div>
                    <p className="text-muted-foreground text-xs text-center font-medium">
                      Respondemos consultas en el menor tiempo posible
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

           
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/60 to-transparent pointer-events-none"></div>
    </section>
  )
}