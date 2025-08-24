"use client"

import { useState, useEffect, useCallback } from "react"
import { Search, ShoppingCart, Menu, X } from "lucide-react"
import { toast } from "sonner"
import { motion, AnimatePresence } from "motion/react"

interface HeaderProps {
  cartCount?: number
  onOpenCart?: () => void
  onSearch?: (query: string) => void
  logoAlt?: string
}

const NAVIGATION_LINKS = [
  { label: "Men", href: "/men" },
  { label: "Women", href: "/women" },
  { label: "Kids", href: "/kids" },
  { label: "Sports", href: "/sports" },
  { label: "New", href: "/new" }
]

export default function Header({
  cartCount = 0,
  onOpenCart,
  onSearch,
  logoAlt = "Nike Logo"
}: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Debounced search handler
  const debouncedSearch = useCallback(
    (() => {
      let timeoutId: NodeJS.Timeout
      return (query: string) => {
        clearTimeout(timeoutId)
        timeoutId = setTimeout(() => {
          onSearch?.(query)
        }, 300)
      }
    })(),
    [onSearch]
  )

  useEffect(() => {
    if (searchQuery) {
      debouncedSearch(searchQuery)
    }
  }, [searchQuery, debouncedSearch])

  const handleCartClick = () => {
    onOpenCart?.()
    toast("Opening cart…")
  }

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen)
    if (isSearchOpen) {
      setSearchQuery("")
    }
  }

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-card border-b border-border">
      <div className="container">
        {/* Main header row */}
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo section */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary rounded-sm flex items-center justify-center">
              <div className="w-6 h-6 lg:w-8 lg:h-8 bg-white rounded-sm flex items-center justify-center">
                <span className="text-xs lg:text-sm font-bold text-primary">N</span>
              </div>
            </div>
            <div className="font-display font-bold text-xl lg:text-2xl tracking-tight">
              <span className="text-foreground">NI</span>
              <span className="text-[var(--color-brand)]">KE</span>
            </div>
          </div>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-foreground hover:text-[var(--color-brand)] transition-colors duration-200 px-2 py-1 rounded-md hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop search */}
          <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                aria-label="Search products"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 lg:gap-4">
            {/* Mobile search button */}
            <button
              onClick={handleSearchToggle}
              className="lg:hidden p-2 text-foreground hover:text-[var(--color-brand)] hover:bg-muted rounded-md transition-all duration-200 active:scale-95"
              aria-label="Toggle search"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Cart button */}
            <button
              onClick={handleCartClick}
              className="relative p-2 text-foreground hover:text-[var(--color-brand)] hover:bg-muted rounded-md transition-all duration-200 active:scale-95"
              aria-label={`Cart with ${cartCount} items`}
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[var(--color-brand)] text-white text-xs font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={handleMobileMenuToggle}
              className="lg:hidden p-2 text-foreground hover:text-[var(--color-brand)] hover:bg-muted rounded-md transition-all duration-200 active:scale-95"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile search dropdown */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-border overflow-hidden"
            >
              <div className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="search"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 text-sm bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                    aria-label="Search products"
                    autoFocus
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-border overflow-hidden"
            >
              <nav className="p-4 space-y-2" aria-label="Mobile navigation">
                {NAVIGATION_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block px-3 py-3 text-base font-medium text-foreground hover:text-[var(--color-brand)] hover:bg-muted rounded-md transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}