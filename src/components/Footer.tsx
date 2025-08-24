"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Instagram, Twitter, Youtube, Mail } from "lucide-react"
import { toast } from "sonner"

interface LinkSection {
  title: string
  links: { label: string; href: string }[]
}

interface FooterProps {
  sections?: LinkSection[]
  onSubscribe?: (email: string) => void
  variant?: "light" | "dark"
  className?: string
}

const defaultSections: LinkSection[] = [
  {
    title: "Shop",
    links: [
      { label: "New Arrivals", href: "/shop/new" },
      { label: "Best Sellers", href: "/shop/bestsellers" },
      { label: "Collections", href: "/collections" },
      { label: "Sale", href: "/sale" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Blog", href: "/blog" }
    ]
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Contact Us", href: "/contact" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" }
    ]
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Accessibility", href: "/accessibility" }
    ]
  }
]

export default function Footer({ 
  sections = defaultSections, 
  onSubscribe,
  variant = "light",
  className = ""
}: FooterProps) {
  const [email, setEmail] = useState("")
  const [isValidEmail, setIsValidEmail] = useState(true)

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value
    setEmail(newEmail)
    if (newEmail && !validateEmail(newEmail)) {
      setIsValidEmail(false)
    } else {
      setIsValidEmail(true)
    }
  }

  const handleSubscribe = () => {
    if (!email) {
      setIsValidEmail(false)
      return
    }
    
    if (!validateEmail(email)) {
      setIsValidEmail(false)
      return
    }

    onSubscribe?.(email)
    setEmail("")
    setIsValidEmail(true)
    toast("Subscribed — check your inbox")
  }

  const isDark = variant === "dark"

  return (
    <footer className={`${isDark ? "bg-foreground text-background" : "bg-card text-card-foreground"} ${className}`}>
      <div className="container mx-auto px-6 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-8">
          {/* Brand & Newsletter Section */}
          <div className="lg:col-span-4">
            <div className="mb-6">
              <h3 className="font-display text-2xl font-semibold mb-3">
                Stay Connected
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? "text-background/80" : "text-muted-foreground"}`}>
                Subscribe to get updates on new collections, special offers, and design inspiration delivered to your inbox.
              </p>
            </div>
            
            {/* Newsletter Signup */}
            <div className="space-y-3">
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={handleEmailChange}
                    className={`${
                      !isValidEmail 
                        ? "border-destructive focus-visible:ring-destructive" 
                        : isDark 
                          ? "bg-background/10 border-background/20 text-background placeholder:text-background/60" 
                          : ""
                    }`}
                    aria-label="Email address for newsletter subscription"
                  />
                </div>
                <Button 
                  onClick={handleSubscribe}
                  size="sm"
                  className={`px-4 ${
                    isDark 
                      ? "bg-background text-foreground hover:bg-background/90" 
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  <Mail className="h-4 w-4" />
                  <span className="sr-only">Subscribe to newsletter</span>
                </Button>
              </div>
              {!isValidEmail && (
                <p className="text-xs text-destructive">
                  Please enter a valid email address
                </p>
              )}
            </div>

            {/* Language/Currency Selectors */}
            <div className="flex gap-4 mt-6">
              <select className={`text-xs px-2 py-1 rounded border ${
                isDark 
                  ? "bg-background/10 border-background/20 text-background" 
                  : "bg-background border-border"
              }`}>
                <option>English</option>
                <option>Español</option>
                <option>Français</option>
              </select>
              <select className={`text-xs px-2 py-1 rounded border ${
                isDark 
                  ? "bg-background/10 border-background/20 text-background" 
                  : "bg-background border-border"
              }`}>
                <option>USD $</option>
                <option>EUR €</option>
                <option>GBP £</option>
              </select>
            </div>
          </div>

          {/* Link Sections */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
              {sections.map((section) => (
                <div key={section.title}>
                  <h4 className="font-display text-sm font-semibold mb-3 tracking-wide uppercase">
                    {section.title}
                  </h4>
                  <ul className="space-y-2">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className={`text-sm transition-colors hover:text-chart-2 ${
                            isDark ? "text-background/80 hover:text-background" : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className={`${isDark ? "border-background/20" : "border-border"} mb-6`} />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          {/* Copyright & Legal */}
          <div className="flex-1">
            <div className="space-y-2">
              <p className={`text-xs ${isDark ? "text-background/60" : "text-muted-foreground"}`}>
                © 2024 Your Brand. All rights reserved.
              </p>
              <p className={`text-xs ${isDark ? "text-background/60" : "text-muted-foreground"}`}>
                Some product images may be AI-generated for demonstration purposes. 
                <a href="/privacy" className={`underline ${isDark ? "hover:text-background" : "hover:text-foreground"}`}>
                  Privacy Policy
                </a>
              </p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              aria-label="Follow us on Instagram"
              className={`p-2 rounded-full transition-colors ${
                isDark 
                  ? "text-background/60 hover:text-background hover:bg-background/10" 
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com"
              aria-label="Follow us on Twitter"
              className={`p-2 rounded-full transition-colors ${
                isDark 
                  ? "text-background/60 hover:text-background hover:bg-background/10" 
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="https://youtube.com"
              aria-label="Subscribe to our YouTube channel"
              className={`p-2 rounded-full transition-colors ${
                isDark 
                  ? "text-background/60 hover:text-background hover:bg-background/10" 
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}