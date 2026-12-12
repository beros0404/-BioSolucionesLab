"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { trackEvent } from "@/lib/analytics"
import Image from "next/image"

const navigation = [
  { name: "Inicio", href: "/" },
  { name: "Portafolio de Servicios", href: "/#services" }, 
  { name: "Acerca de", href: "/about" },
  { name: "Valores", href: "/values" },
  { name: "Por qué elegirnos", href: "/#features" }, 
  { name: "Contacto", href: "/contact" },
]

export default function HeaderSimpleAuth() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(false) // Simplemente false

  useEffect(() => {
    // Intentar obtener usuario desde localStorage como fallback
    const checkLocalAuth = () => {
      try {
        const authData = localStorage.getItem('supabase.auth.token')
        if (authData) {
          const parsed = JSON.parse(authData)
          if (parsed?.currentSession?.user) {
            setUser(parsed.currentSession.user)
          }
        }
      } catch (e) {
        console.log("No local auth data")
      }
    }
    
    checkLocalAuth()
    
    // Escuchar cambios en localStorage
    const handleStorageChange = () => {
      checkLocalAuth()
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleNavClick = () => setMobileMenuOpen(false)

  const handleQuoteClick = () => {
    trackEvent("click_quote_cta", { location: "header" })
    if (window.location.pathname === "/") {
      const quoteSection = document.getElementById('cotizacion')
      if (quoteSection) quoteSection.scrollIntoView({ behavior: "smooth" })
    } else {
      window.location.href = '/#cotizacion'
    }
    setMobileMenuOpen(false)
  }

  const handleLogout = () => {
    // Limpiar localStorage
    localStorage.removeItem('supabase.auth.token')
    setUser(null)
    setMobileMenuOpen(false)
    window.location.href = "/auth/login"
  }

  const handleMyPanelClick = () => {
    setMobileMenuOpen(false)
    // Redirigir basado en email (simple)
    const isAdmin = user?.email?.includes('admin') || user?.email?.includes('@biosoluciones')
    window.location.href = isAdmin ? "/admin" : "/dashboard"
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="BIOSOLUCIONES LAB"
              width={360}
              height={100}
              className="h-12 w-auto object-contain"
              priority
            />
          </div>
        </Link>

        <div className="hidden gap-1 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={handleNavClick}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/10 hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button 
            className="hidden sm:inline-flex btn-gradient" 
            size="sm"
            onClick={handleQuoteClick}
          >
            Solicitar Cotización
          </Button>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="inline-flex md:hidden text-foreground"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700 hidden md:inline">
                {user.email?.split('@')[0]}
              </span>
              <Button
                onClick={handleMyPanelClick}
                size="sm"
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Mi Panel
              </Button>
              <Button
                onClick={handleLogout}
                size="sm"
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Salir
              </Button>
            </div>
          ) : (
            <>
              <Link href="/auth/login">
                <Button 
                  variant="outline" 
                  className="border-primary/30 text-primary "
                  size="sm"
                >
                  Entrar
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button 
                  className="btn-gradient"
                  size="sm"
                >
                  Registro
                </Button>
              </Link>
            </>
          )}
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="border-t border-border md:hidden bg-white">
          <div className="space-y-1 px-4 py-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={handleNavClick}
                className="block w-full rounded-md px-3 py-2 text-left text-base font-medium text-foreground hover:bg-secondary/10"
              >
                {item.name}
              </Link>
            ))}
            <Button 
              className="mt-2 w-full btn-gradient" 
              size="sm"
              onClick={handleQuoteClick}
            >
              Solicitar Cotización
            </Button>

            {user && (
              <div className="pt-4 border-t mt-4">
                <Button
                  onClick={handleMyPanelClick}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  size="sm"
                >
                  Mi Panel
                </Button>
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  className="w-full mt-2 border-red-300/50 text-red-600 hover:bg-red-50 bg-white"
                  size="sm"
                >
                  Cerrar Sesión
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}