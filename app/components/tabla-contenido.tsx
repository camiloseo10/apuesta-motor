"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface TableOfContentsItem {
  id: string
  title: string
  level: number
}

interface TableOfContentsProps {
  items?: TableOfContentsItem[]
  headings?: { id: string; text: string; level: number }[]
  className?: string
}

export function TablaContenido({ items, headings, className }: TableOfContentsProps) {
  const [isOpen, setIsOpen] = useState(true)
  const itemsToUse = items || headings || []

  const toggleOpen = () => {
    setIsOpen(!isOpen)
  }

  const getItemText = (item: TableOfContentsItem | { id: string; text: string; level: number }) => {
    return 'title' in item ? item.title : item.text
  }

  return (
    <div className={cn("my-6 rounded-lg border border-slate-200 bg-slate-50", className)}>
      <button
        onClick={toggleOpen}
        className="flex w-full items-center justify-between px-4 py-3 font-medium text-slate-800"
        aria-expanded={isOpen}
      >
        <span>Tabla de contenidos</span>
        {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {isOpen && (
        <div className="border-t border-slate-200 px-4 py-3">
          <nav>
            <ul className="space-y-2">
              {itemsToUse.map((item) => (
                <li
                  key={item.id}
                  className={cn(
                    "text-sm text-slate-700 hover:text-f1-red transition-colors",
                    item.level === 2 ? "pl-0" : "pl-4",
                  )}
                >
                  <a href={`#${item.id}`} className="block py-1 hover:underline">
                    {getItemText(item)}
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

export default TablaContenido
