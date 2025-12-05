import Image from "next/image"
import { Calendar } from "lucide-react"

interface AutorInfoProps {
  nombre: string
  imagen: string
  categoria: string
  fechaActualizacion: Date | string
  vistas: string | number
}

export function AutorInfo({ nombre, imagen, categoria, fechaActualizacion, vistas }: AutorInfoProps) {
  const fecha =
    typeof fechaActualizacion === "string"
      ? fechaActualizacion
      : fechaActualizacion.toLocaleDateString("es-ES", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })

  return (
    <div className="flex items-center justify-between rounded-custom border border-slate-200 bg-white p-4">
      <div className="flex items-center">
        <div className="mr-4 h-16 w-16 overflow-hidden rounded-full">
          <Image
            src={imagen || "/placeholder.svg"}
            alt={nombre}
            width={64}
            height={64}
            className="h-16 w-16 object-cover"
          />
        </div>
        <div>
          <p className="font-medium text-slate-800">{nombre}</p>
          <p className="text-sm text-slate-600">{categoria}</p>
        </div>
      </div>
      <div className="text-right text-sm text-slate-500">
        <div className="flex items-center justify-end">
          <Calendar className="mr-1.5 h-4 w-4" />
          <span>Actualizado el {fecha}</span>
        </div>
        <div>{vistas} vistas</div>
      </div>
    </div>
  )
}
