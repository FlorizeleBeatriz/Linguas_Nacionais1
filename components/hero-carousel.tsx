"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const heroImages = [
  {
    src: "/hero/cultura-mocambicana.jpg",
    alt: "Cultura Moçambicana",
  },
  {
    src: "/hero/educacao-linguas.jpg",
    alt: "Educação em Línguas",
  },
  {
    src: "/hero/comunidade-linguistica.jpg",
    alt: "Comunidade Linguística",
  },
  {
    src: "/hero/preservacao-linguistica.jpg",
    alt: "Preservação Linguística",
  },
  {
    src: "/hero/tecnologia-educacao.jpg",
    alt: "Tecnologia e Educação",
  },
]

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {heroImages.map((image, index) => (
        <div
          key={image.src}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            index === currentIndex ? "opacity-100" : "opacity-0",
          )}
        >
          <img src={image.src || "/placeholder.svg"} alt={image.alt} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
      ))}
    </div>
  )
}
