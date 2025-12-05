"use client"

import type React from "react"
import { cn } from "@/lib/utils"

interface PreguntaFrecuente {
  id: string | number
  pregunta: string
  respuesta: string | React.ReactNode
}

interface PreguntasFrecuentesProps {
  titulo?: string
  preguntas: PreguntaFrecuente[]
  className?: string
}

// Exportar como named export
export function PreguntasFrecuentes({
  titulo = "Preguntas Frecuentes",
  preguntas = [],
  className,
}: PreguntasFrecuentesProps) {
  return (
    <div className={cn("w-full max-w-4xl mx-auto py-8", className)}>
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">{titulo}</h2>

      <div className="space-y-6">
        {preguntas.map((item) => (
          <PreguntaItem key={item.id} pregunta={item.pregunta} respuesta={item.respuesta} />
        ))}
      </div>
    </div>
  )
}

interface PreguntaItemProps {
  pregunta: string
  respuesta: string | React.ReactNode
}

function PreguntaItem({ pregunta, respuesta }: PreguntaItemProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100/60 p-6 transition-all">
      <h3 className="font-bold text-lg text-slate-900 mb-2">{pregunta}</h3>
      {typeof respuesta === "string" ? <p className="text-slate-700">{respuesta}</p> : respuesta}
    </div>
  )
}

// También exportar como default export
export default PreguntasFrecuentes
