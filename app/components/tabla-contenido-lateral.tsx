"use client"

import { useEffect, useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface TableOfContentsItem {
  id: string
  title: string
  level: number
}

interface TablaContenidoLateralProps {
  items: TableOfContentsItem[]
  className?: string
  titulo?: string
}

export function TablaContenidoLateral({
  items,
  className,
  titulo = "Tabla de contenidos",
}: TablaContenidoLateralProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [activeId, setActiveId] = useState<string>("")

  // Función para detectar qué sección está activa durante el scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: "-100px 0px -80% 0px" },
    )

    // Observar todas las secciones
    items.forEach((item) => {
      const element = document.getElementById(item.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      items.forEach((item) => {
        const element = document.getElementById(item.id)
        if (element) {
          observer.unobserve(element)
        }
      })
    }
  }, [items])

  return (
    <div className={cn("sticky top-24 rounded-lg border border-slate-200 bg-white shadow-sm", className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between p-4 font-medium text-slate-800"
        aria-expanded={isOpen}
      >
        <span>{titulo}</span>
        {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {isOpen && (
        <div className="border-t border-slate-200 p-4">
          <nav>
            <ul className="space-y-1">
              {items.map((item) => (
                <li
                  key={item.id}
                  className={cn(
                    "transition-colors",
                    item.level === 2 ? "pl-0" : "pl-4",
                    activeId === item.id ? "text-f1-red" : "text-slate-700",
                  )}
                >
                  <a
                    href={`#${item.id}`}
                    className={cn("block py-1 text-sm hover:text-f1-red", activeId === item.id ? "font-medium" : "")}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  )
}
