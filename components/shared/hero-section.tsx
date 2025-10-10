"use client"

import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Container } from "./page-layout"
import { cn } from "@/lib/utils"

interface HeroSectionProps {
  title: string
  subtitle: string
  description?: string | ReactNode
  primaryCta?: {
    text: string
    href?: string
    onClick?: () => void
  }
  secondaryCta?: {
    text: string
    href?: string
    onClick?: () => void
  }
  image?: {
    src: string
    alt: string
  }
  className?: string
  variant?: "default" | "centered" | "split"
}

export default function HeroSection({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  image,
  className,
  variant = "default",
}: HeroSectionProps) {
  const renderContent = () => (
    <div className={cn("flex flex-col", variant === "centered" ? "items-center text-center" : "items-start")}>
      <h1 className={cn("mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-white")}>{title}</h1>

      <p
        className={cn("mb-8 text-lg leading-relaxed text-gray-200", variant === "centered" ? "max-w-2xl" : "max-w-xl")}
      >
        {subtitle}
      </p>

      {(primaryCta || secondaryCta) && (
        <div
          className={cn("flex flex-col sm:flex-row gap-4", variant === "centered" ? "justify-center" : "justify-start")}
        >
          {primaryCta && (
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black" onClick={primaryCta.onClick}>
              {primaryCta.text}
            </Button>
          )}

          {secondaryCta && (
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black bg-transparent"
              onClick={secondaryCta.onClick}
            >
              {secondaryCta.text}
            </Button>
          )}
        </div>
      )}
    </div>
  )

  if (variant === "split" && image) {
    return (
      <section className={cn("py-12 sm:py-16 lg:py-20 bg-gray-900", className)}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>{renderContent()}</div>
            <div className="relative">
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>
        </Container>
      </section>
    )
  }

  return (
    <section className={cn("py-12 sm:py-16 lg:py-20 bg-gray-900", className)}>
      <Container>
        <div className={cn(variant === "centered" ? "text-center" : "max-w-4xl")}>{renderContent()}</div>

        {image && variant !== "split" && (
          <div className="mt-12">
            <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-auto rounded-lg shadow-xl" />
          </div>
        )}
      </Container>
    </section>
  )
}

// Named export for compatibility
export { HeroSection }
