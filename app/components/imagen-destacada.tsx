import Image from "next/image"
import { cn } from "@/lib/utils"

interface ImagenDestacadaProps {
  src: string
  alt: string
  width?: number
  height?: number
  caption?: string
  className?: string
}

export function ImagenDestacada({ src, alt, width = 1200, height = 630, caption, className }: ImagenDestacadaProps) {
  return (
    <figure className={cn("my-8", className)}>
      <div className="overflow-hidden rounded-lg">
        <Image
          src={src || "/placeholder.svg"}
          alt={alt}
          width={width}
          height={height}
          className="w-full object-cover transition-transform duration-300 hover:scale-105"
          priority
        />
      </div>
      {caption && <figcaption className="mt-2 text-center text-sm text-slate-500 italic">{caption}</figcaption>}
    </figure>
  )
}

export default ImagenDestacada
