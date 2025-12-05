"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Trophy, DollarSign, Gift, Flag, User, Users, Book } from "lucide-react"
import { cn } from "@/lib/utils"

interface LayoutProps {
  children: React.ReactNode
}

export default function ClientLayout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const currentYear = new Date().getFullYear()

  // Detectar scroll para aplicar sombra al header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navLinks = [
    { name: "Pronósticos", href: "/pronosticos", icon: <Trophy className="w-4 h-4" /> },
    { name: "Apuestas", href: "/apuestas", icon: <DollarSign className="w-4 h-4" /> },
    { name: "Bonos", href: "/bonos", icon: <Gift className="w-4 h-4" /> },
    { name: "Carreras", href: "/carreras", icon: <Flag className="w-4 h-4" /> },
    { name: "Pilotos", href: "/pilotos", icon: <User className="w-4 h-4" /> },
    { name: "Escuderías", href: "/escuderias", icon: <Users className="w-4 h-4" /> },
  ]

  // const secondaryLinks = [
  //   { name: "Casinos", href: "/casinos", icon: <Smartphone className="w-4 h-4" /> },
  //   { name: "Opiniones", href: "/opiniones", icon: <MessageSquare className="w-4 h-4" /> },
  // ]

  const legalLinks = [
    { name: "Términos y condiciones", href: "/terminos" },
    { name: "Juego responsable", href: "/juego-responsable" },
    { name: "Política de privacidad", href: "/privacidad" },
    { name: "Aviso legal", href: "/aviso-legal" },
    { name: "Cookies", href: "/cookies" },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header sticky */}
      <header
        className={cn("sticky top-0 z-50 w-full bg-white transition-shadow duration-200", scrolled ? "shadow-md" : "")}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Botón menú móvil */}
            <button
              className="md:hidden rounded-md p-2 text-slate-700 hover:bg-slate-100"
              onClick={toggleMenu}
              aria-label="Menú principal"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* Logo - centrado en móvil, a la izquierda en desktop */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 md:static md:left-0 md:translate-x-0 flex items-center"
            >
              <span className="text-xl font-black tracking-tighter">
                <span className="text-slate-800">APUESTA</span>
                <span className="text-f1-red">MOTOR</span>
              </span>
            </Link>

            {/* Navegación desktop - estilo pills */}
            <nav className="hidden md:flex items-center space-x-2 flex-1 justify-center">
              <div className="flex space-x-2 mx-auto">
                {navLinks.slice(0, 3).map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="nav-link flex items-center rounded-custom border border-gray-200 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    {link.icon && <span className="mr-2 text-f1-red">{link.icon}</span>}
                    {link.name}
                  </Link>
                ))}
              </div>
            </nav>

            {/* Enlaces secundarios */}
            <nav className="hidden md:flex items-center space-x-2">
              {navLinks.slice(3, 6).map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="nav-link flex items-center rounded-custom border border-gray-200 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  {link.icon && <span className="mr-2 text-f1-red">{link.icon}</span>}
                  {link.name}
                </Link>
              ))}
              <Link
                href="/guias"
                className="nav-link flex items-center rounded-custom border border-gray-200 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <span className="mr-2 text-f1-red">
                  <Book className="w-4 h-4" />
                </span>
                Guías
              </Link>
            </nav>
          </div>
        </div>

        {/* Menú móvil */}
        {isMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-white">
            <div className="flex h-16 items-center justify-between max-w-7xl mx-auto px-4">
              <Link href="/" className="flex items-center">
                <span className="text-xl font-black tracking-tighter">
                  <span className="text-slate-800">APUESTA</span>
                  <span className="text-f1-red">MOTOR</span>
                </span>
              </Link>
              <button
                className="rounded-md p-2 text-slate-700 hover:bg-slate-100"
                onClick={toggleMenu}
                aria-label="Cerrar menú"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="mt-4 px-4 pb-8">
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="nav-link flex items-center py-2 text-base font-medium text-slate-700 hover:text-f1-red transition-colors"
                      onClick={toggleMenu}
                    >
                      {link.icon && <span className="mr-2 text-f1-red">{link.icon}</span>}
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/guias"
                    className="nav-link flex items-center py-2 text-base font-medium text-slate-700 hover:text-f1-red transition-colors"
                    onClick={toggleMenu}
                  >
                    <span className="mr-2 text-f1-red">
                      <Book className="w-4 h-4" />
                    </span>
                    Guías
                  </Link>
                </li>
                <li className="pt-4">
                  <Link
                    href="/apostar"
                    className="block w-full rounded-custom bg-f1-red px-4 py-3 text-center text-base font-medium text-white hover:bg-red-700 transition-colors"
                    onClick={toggleMenu}
                  >
                    Apostar ahora
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </header>

      {/* Contenido principal */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-f1-blue text-white">
        <div className="max-w-7xl mx-auto px-4 pt-12 pb-8">
          {/* Primera fila: enlaces rápidos */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 mb-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/guias" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Guías
            </Link>
          </div>

          {/* Separador */}
          <div className="h-px bg-slate-800 my-8" />

          {/* Segunda fila: enlaces legales */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Tercera fila: copyright */}
          <div className="text-center text-xs text-slate-500 mt-8">
            <p>© {currentYear} ApuestaMotor. Todos los derechos reservados.</p>
            <p className="mt-2 text-xs">El juego puede crear adicción. Juega con responsabilidad.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
