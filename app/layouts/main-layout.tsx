import type React from "react"
import { AutorSeccion } from "../components/autor-seccion"

interface MainLayoutProps {
  children: React.ReactNode
  autorId?: string
  mostrarAutor?: boolean
}

// Cambiar la declaración de la función para exportarla directamente como nombrada
export function MainLayout({ children, autorId = "carlos", mostrarAutor = true }: MainLayoutProps) {
  return (
    <div>
      {children}
      {mostrarAutor && <AutorSeccion autorId={autorId} />}
    </div>
  )
}

// Mantener también el export por defecto para compatibilidad
export default MainLayout
