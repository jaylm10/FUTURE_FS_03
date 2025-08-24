"use client"

import { useState } from "react"
import Image from "next/image"
import { Minus, Plus, Trash2, ShoppingBag, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

interface CartItem {
  id: string
  title: string
  price: number
  qty: number
  image: string
  alt: string
}

interface ShoppingCartProps {
  open: boolean
  cartItems: CartItem[]
  onClose: () => void
  onUpdateQuantity: (itemId: string, newQty: number) => void
  onRemoveItem: (itemId: string) => void
  onProceedToCheckout: () => void
  onShopNew?: () => void
  taxRate?: number
}

export default function ShoppingCart({
  open,
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onShopNew,
  taxRate = 0.08,
}: ShoppingCartProps) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const tax = subtotal * taxRate
  const total = subtotal + tax

  const handleQuantityChange = (itemId: string, change: number) => {
    const item = cartItems.find(item => item.id === itemId)
    if (!item) return
    
    const newQty = Math.max(1, Math.min(99, item.qty + change))
    if (newQty !== item.qty) {
      onUpdateQuantity(itemId, newQty)
    }
  }

  const handleCheckout = () => {
    toast("Proceeding to checkout")
    onProceedToCheckout()
    onClose()
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent 
        side="right" 
        className="w-full sm:max-w-lg bg-card shadow-2xl border-l border-border"
      >
        <SheetHeader className="pb-6 border-b border-border">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl font-display font-semibold text-foreground flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              Shopping Cart ({cartItems.length})
            </SheetTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0 hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
                <ShoppingBag className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                Your cart is empty
              </h3>
              <p className="text-muted-foreground mb-6 max-w-sm">
                Discover our curated collection of premium products and add some items to get started.
              </p>
              {onShopNew && (
                <Button onClick={onShopNew} className="bg-primary hover:bg-primary/90">
                  Shop New Arrivals
                </Button>
              )}
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto py-6">
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 rounded-lg border border-border bg-card">
                      <div className="relative w-16 h-16 flex-shrink-0 rounded-md overflow-hidden bg-muted">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          className="object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground truncate mb-1">
                          {item.title}
                        </h4>
                        <p className="text-sm font-semibold text-foreground mb-2">
                          {formatPrice(item.price)}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-border rounded-md">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleQuantityChange(item.id, -1)}
                              disabled={item.qty <= 1}
                              className="h-8 w-8 p-0 hover:bg-muted disabled:opacity-50"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="px-3 py-1 text-sm font-medium text-foreground min-w-[2rem] text-center">
                              {item.qty}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleQuantityChange(item.id, 1)}
                              disabled={item.qty >= 99}
                              className="h-8 w-8 p-0 hover:bg-muted disabled:opacity-50"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onRemoveItem(item.id)}
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-6 space-y-4">
                <div 
                  className="space-y-2"
                  aria-live="polite"
                  aria-label="Cart totals"
                >
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium text-foreground">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Estimated Tax</span>
                    <span className="font-medium text-foreground">{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold pt-2 border-t border-border">
                    <span className="text-foreground">Total</span>
                    <span className="text-foreground">{formatPrice(total)}</span>
                  </div>
                </div>

                <Button 
                  onClick={handleCheckout}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3"
                  size="lg"
                >
                  Checkout
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}