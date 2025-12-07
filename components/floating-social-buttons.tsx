"use client"

import { useState, useEffect } from "react"
import { MessageCircle, Instagram, Linkedin } from "lucide-react"

export default function FloatingSocialButtons() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const socialLinks = [
    {
      icon: MessageCircle,
      href: "https://wa.me/573122807681",
      color: "bg-green-500 hover:bg-green-600",
      hoverColor: "hover:bg-green-600",
      label: "WhatsApp",
      delay: "delay-0"
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/biosolucioneslab/",
      color: "bg-pink-500 hover:bg-pink-600",
      hoverColor: "hover:bg-pink-600",
      label: "Instagram",
      delay: "delay-75"
    },
    /*{
      icon: Linkedin,
      href: "https://linkedin.com/company/biosoluciones-lab",
      color: "bg-blue-600 hover:bg-blue-700",
      hoverColor: "hover:bg-blue-700",
      label: "LinkedIn",
      delay: "delay-150"
    }*/
  ]

  return (
    <div className="fixed right-6 bottom-6 z-50 flex flex-col gap-3">
      {socialLinks.map((social, index) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            ${social.color}
            ${social.delay}
            w-14 h-14 rounded-2xl
            shadow-2xl hover:shadow-3xl
            transform transition-all duration-500 ease-out
            flex items-center justify-center
            group relative
            ${isVisible ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-20 opacity-0 scale-50'}
          `}
          style={{
            transitionDelay: `${index * 100}ms`
          }}
        >
          <social.icon className="h-6 w-6 text-white transform group-hover:scale-110 transition-transform duration-300" />
          
          <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 px-3 py-2 bg-gray-900 text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap">
            {social.label}
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
          </div>

          <div className={`absolute inset-0 rounded-2xl ${social.hoverColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
        </a>
      ))}
    </div>
  )
}