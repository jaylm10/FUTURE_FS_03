"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Sparkles, Info } from "lucide-react"
import { toast } from "sonner"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface HeroImage {
  src: string
  alt: string
  caption?: string
}

interface HeroBannerProps {
  heroImages: HeroImage[]
  headline: string
  subtitle: string
  onPrimaryCTA?: () => void
  onSecondaryCTA?: () => void
  featuredCampaign?: {
    title: string
    onClick?: () => void
  }
  className?: string
}

export default function HeroBanner({
  heroImages,
  headline,
  subtitle,
  onPrimaryCTA,
  onSecondaryCTA,
  featuredCampaign,
  className = "",
}: HeroBannerProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }

  const handlePrimaryCTA = () => {
    onPrimaryCTA?.()
    toast.success("Navigating to Shop")
  }

  const handleSecondaryCTA = () => {
    onSecondaryCTA?.()
    toast.success("Discovering Tech")
  }

  const handleCampaignClick = () => {
    featuredCampaign?.onClick?.()
    toast.success(`Opening ${featuredCampaign?.title}`)
  }

  return (
    <header className={`bg-card ${className}`}>
      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Mobile/Desktop Content */}
        <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-12 lg:py-16 order-2 lg:order-1">
          <div className="max-w-2xl">
            {featuredCampaign && (
              <div className="mb-6">
                <Badge
                  variant="secondary"
                  className="cursor-pointer hover:bg-accent transition-colors text-sm font-medium px-4 py-2"
                  onClick={handleCampaignClick}
                >
                  {featuredCampaign.title}
                </Badge>
              </div>
            )}

            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-bold mb-6 tracking-tight">
              {headline}
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handlePrimaryCTA}
                className="text-lg px-8 py-6 font-medium"
              >
                Shop New
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryCTA}
                className="text-lg px-8 py-6 font-medium"
              >
                Discover Tech
              </Button>
            </div>
          </div>
        </div>

        {/* Image Carousel */}
        <div className="flex-1 relative bg-muted order-1 lg:order-2 min-h-[60vh] lg:min-h-screen">
          <div
            className="relative w-full h-full overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
                  index === currentSlide ? "translate-x-0" : 
                  index < currentSlide ? "-translate-x-full" : "translate-x-full"
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
                
                {/* AI Badge */}
                <div className="absolute top-4 right-4">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="bg-background/90 backdrop-blur-sm rounded-full p-2 cursor-help">
                          <Sparkles className="w-4 h-4 text-primary" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>AI-generated imagery</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                {/* Caption Overlay */}
                {image.caption && (
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-background/90 backdrop-blur-sm rounded-lg px-4 py-2">
                      <p className="text-sm font-medium text-foreground">
                        {image.caption}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Navigation Controls */}
            {heroImages.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-sm rounded-full p-2 hover:bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-sm rounded-full p-2 hover:bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Dots Indicator */}
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-ring ${
                        index === currentSlide ? "bg-foreground" : "bg-foreground/40"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}