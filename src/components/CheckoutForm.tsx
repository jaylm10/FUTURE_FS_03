"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CreditCard, Smartphone, Clock, Check } from "lucide-react"
import { toast } from "sonner"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
}

interface OrderData {
  contact: {
    fullName: string
    email: string
    phone: string
  }
  shipping: {
    addressLine1: string
    addressLine2: string
    city: string
    state: string
    postalCode: string
    country: string
  }
  payment: {
    method: "card" | "digital" | "pay-later"
    cardNumber?: string
    expiryDate?: string
    cvc?: string
  }
  saveInfo: boolean
  items: CartItem[]
  totals: {
    subtotal: number
    shipping: number
    tax: number
    total: number
  }
}

interface CheckoutFormProps {
  open: boolean
  onClose: () => void
  onSubmit: (orderData: OrderData) => void
  defaultValues?: {
    items?: CartItem[]
    contact?: Partial<OrderData["contact"]>
    shipping?: Partial<OrderData["shipping"]>
  }
}

interface FormErrors {
  fullName?: string
  email?: string
  addressLine1?: string
  city?: string
  state?: string
  postalCode?: string
  country?: string
  cardNumber?: string
  expiryDate?: string
  cvc?: string
}

export default function CheckoutForm({
  open,
  onClose,
  onSubmit,
  defaultValues = {}
}: CheckoutFormProps) {
  const [step, setStep] = useState<"form" | "confirmation">("form")
  const [orderReference, setOrderReference] = useState("")
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: defaultValues.contact?.fullName || "",
    email: defaultValues.contact?.email || "",
    phone: defaultValues.contact?.phone || "",
    addressLine1: defaultValues.shipping?.addressLine1 || "",
    addressLine2: defaultValues.shipping?.addressLine2 || "",
    city: defaultValues.shipping?.city || "",
    state: defaultValues.shipping?.state || "",
    postalCode: defaultValues.shipping?.postalCode || "",
    country: defaultValues.shipping?.country || "",
    paymentMethod: "card" as "card" | "digital" | "pay-later",
    cardNumber: "",
    expiryDate: "",
    cvc: "",
    saveInfo: false
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Sample cart items
  const cartItems: CartItem[] = defaultValues.items || [
    { id: "1", name: "Wireless Headphones", price: 199.99, quantity: 1 },
    { id: "2", name: "Phone Case", price: 29.99, quantity: 2 }
  ]

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 100 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const countries = [
    "United States", "Canada", "United Kingdom", "Australia", "Germany", "France", 
    "Japan", "Netherlands", "Sweden", "Norway", "Denmark", "Switzerland"
  ]

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateCardNumber = (cardNumber: string) => {
    const cleanNumber = cardNumber.replace(/\s/g, "")
    return cleanNumber.length >= 13 && cleanNumber.length <= 19
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.addressLine1.trim()) {
      newErrors.addressLine1 = "Address is required"
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required"
    }

    if (!formData.state.trim()) {
      newErrors.state = "State/Province is required"
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "Postal code is required"
    }

    if (!formData.country) {
      newErrors.country = "Please select a country"
    }

    if (formData.paymentMethod === "card") {
      if (!formData.cardNumber.trim()) {
        newErrors.cardNumber = "Card number is required"
      } else if (!validateCardNumber(formData.cardNumber)) {
        newErrors.cardNumber = "Please enter a valid card number"
      }

      if (!formData.expiryDate.trim()) {
        newErrors.expiryDate = "Expiry date is required"
      }

      if (!formData.cvc.trim()) {
        newErrors.cvc = "CVC is required"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      const orderData: OrderData = {
        contact: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone
        },
        shipping: {
          addressLine1: formData.addressLine1,
          addressLine2: formData.addressLine2,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          country: formData.country
        },
        payment: {
          method: formData.paymentMethod,
          ...(formData.paymentMethod === "card" && {
            cardNumber: formData.cardNumber,
            expiryDate: formData.expiryDate,
            cvc: formData.cvc
          })
        },
        saveInfo: formData.saveInfo,
        items: cartItems,
        totals: {
          subtotal,
          shipping,
          tax,
          total
        }
      }

      onSubmit(orderData)
      
      // Generate order reference
      const reference = `ORD-${Math.random().toString(36).substr(2, 8).toUpperCase()}`
      setOrderReference(reference)
      
      toast.success("Order confirmed — check your email")
      setStep("confirmation")

      // Auto-close after delay
      setTimeout(() => {
        onClose()
        setStep("form")
      }, 3000)

    } catch (error) {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  useEffect(() => {
    if (!open) {
      setStep("form")
      setOrderReference("")
      setErrors({})
    }
  }, [open])

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl w-[95vw] max-h-[95vh] p-0 bg-card overflow-hidden">
        <div className="flex flex-col lg:flex-row h-full min-h-0">
          {/* Order Summary - Top on mobile, Sidebar on desktop */}
          <div className="w-full lg:w-80 xl:w-96 bg-muted/50 p-4 lg:p-6 border-b lg:border-b-0 lg:border-r border-border flex-shrink-0">
            <h3 className="font-display text-lg font-semibold mb-4">Order Summary</h3>
            
            <ScrollArea className="h-32 lg:h-40 mb-4">
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-start text-sm">
                    <div className="flex-1 pr-2">
                      <p className="font-medium leading-tight">{item.name}</p>
                      <p className="text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium whitespace-nowrap">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <Separator className="my-4" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between font-semibold text-base">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            {step === "form" ? (
              <>
                <DialogHeader className="p-4 lg:p-6 pb-4 border-b border-border flex-shrink-0">
                  <DialogTitle className="font-display text-xl lg:text-2xl">Checkout</DialogTitle>
                </DialogHeader>

                <div className="flex-1 min-h-0 overflow-hidden">
                  <form onSubmit={handleSubmit} className="h-full flex flex-col">
                    <ScrollArea className="flex-1 px-4 lg:px-6">
                      <div className="py-4 space-y-8 max-w-2xl">
                        {/* Contact Information */}
                        <div className="space-y-4">
                          <h3 className="font-display text-lg font-semibold">Contact Information</h3>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="fullName">Full Name *</Label>
                              <Input
                                id="fullName"
                                value={formData.fullName}
                                onChange={(e) => handleInputChange("fullName", e.target.value)}
                                aria-required="true"
                                aria-invalid={!!errors.fullName}
                                className={errors.fullName ? "border-destructive" : ""}
                              />
                              {errors.fullName && (
                                <p className="text-sm text-destructive" role="alert">
                                  {errors.fullName}
                                </p>
                              )}
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="email">Email Address *</Label>
                              <Input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange("email", e.target.value)}
                                aria-required="true"
                                aria-invalid={!!errors.email}
                                className={errors.email ? "border-destructive" : ""}
                              />
                              {errors.email && (
                                <p className="text-sm text-destructive" role="alert">
                                  {errors.email}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                              id="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => handleInputChange("phone", e.target.value)}
                            />
                          </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="space-y-4">
                          <h3 className="font-display text-lg font-semibold">Shipping Address</h3>
                          
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="addressLine1">Address Line 1 *</Label>
                              <Input
                                id="addressLine1"
                                value={formData.addressLine1}
                                onChange={(e) => handleInputChange("addressLine1", e.target.value)}
                                aria-required="true"
                                aria-invalid={!!errors.addressLine1}
                                className={errors.addressLine1 ? "border-destructive" : ""}
                              />
                              {errors.addressLine1 && (
                                <p className="text-sm text-destructive" role="alert">
                                  {errors.addressLine1}
                                </p>
                              )}
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="addressLine2">Address Line 2</Label>
                              <Input
                                id="addressLine2"
                                value={formData.addressLine2}
                                onChange={(e) => handleInputChange("addressLine2", e.target.value)}
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="city">City *</Label>
                                <Input
                                  id="city"
                                  value={formData.city}
                                  onChange={(e) => handleInputChange("city", e.target.value)}
                                  aria-required="true"
                                  aria-invalid={!!errors.city}
                                  className={errors.city ? "border-destructive" : ""}
                                />
                                {errors.city && (
                                  <p className="text-sm text-destructive" role="alert">
                                    {errors.city}
                                  </p>
                                )}
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="state">State/Province *</Label>
                                <Input
                                  id="state"
                                  value={formData.state}
                                  onChange={(e) => handleInputChange("state", e.target.value)}
                                  aria-required="true"
                                  aria-invalid={!!errors.state}
                                  className={errors.state ? "border-destructive" : ""}
                                />
                                {errors.state && (
                                  <p className="text-sm text-destructive" role="alert">
                                    {errors.state}
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="postalCode">Postal Code *</Label>
                                <Input
                                  id="postalCode"
                                  value={formData.postalCode}
                                  onChange={(e) => handleInputChange("postalCode", e.target.value)}
                                  aria-required="true"
                                  aria-invalid={!!errors.postalCode}
                                  className={errors.postalCode ? "border-destructive" : ""}
                                />
                                {errors.postalCode && (
                                  <p className="text-sm text-destructive" role="alert">
                                    {errors.postalCode}
                                  </p>
                                )}
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="country">Country *</Label>
                                <Select
                                  value={formData.country}
                                  onValueChange={(value) => handleInputChange("country", value)}
                                >
                                  <SelectTrigger className={errors.country ? "border-destructive" : ""}>
                                    <SelectValue placeholder="Select country" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {countries.map((country) => (
                                      <SelectItem key={country} value={country}>
                                        {country}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                {errors.country && (
                                  <p className="text-sm text-destructive" role="alert">
                                    {errors.country}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Payment Method */}
                        <div className="space-y-4">
                          <h3 className="font-display text-lg font-semibold">Payment Method</h3>
                          
                          <RadioGroup
                            value={formData.paymentMethod}
                            onValueChange={(value) => handleInputChange("paymentMethod", value)}
                            className="space-y-3"
                          >
                            <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-muted/50 transition-colors">
                              <RadioGroupItem value="card" id="card" />
                              <CreditCard className="h-4 w-4" />
                              <Label htmlFor="card" className="flex-1 cursor-pointer">
                                Credit or Debit Card
                              </Label>
                            </div>

                            <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-muted/50 transition-colors">
                              <RadioGroupItem value="digital" id="digital" />
                              <Smartphone className="h-4 w-4" />
                              <Label htmlFor="digital" className="flex-1 cursor-pointer">
                                Apple Pay / Google Pay
                              </Label>
                            </div>

                            <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-muted/50 transition-colors">
                              <RadioGroupItem value="pay-later" id="pay-later" />
                              <Clock className="h-4 w-4" />
                              <Label htmlFor="pay-later" className="flex-1 cursor-pointer">
                                Pay Later (Buy now, pay in 30 days)
                              </Label>
                            </div>
                          </RadioGroup>

                          {/* Card Details */}
                          {formData.paymentMethod === "card" && (
                            <div className="space-y-4 pl-2 pt-4 border-l-2 border-muted ml-4">
                              <div className="space-y-2">
                                <Label htmlFor="cardNumber">Card Number *</Label>
                                <Input
                                  id="cardNumber"
                                  placeholder="1234 5678 9012 3456"
                                  value={formData.cardNumber}
                                  onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                                  aria-required="true"
                                  aria-invalid={!!errors.cardNumber}
                                  className={errors.cardNumber ? "border-destructive" : ""}
                                />
                                {errors.cardNumber && (
                                  <p className="text-sm text-destructive" role="alert">
                                    {errors.cardNumber}
                                  </p>
                                )}
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="expiryDate">Expiry Date *</Label>
                                  <Input
                                    id="expiryDate"
                                    placeholder="MM/YY"
                                    value={formData.expiryDate}
                                    onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                                    aria-required="true"
                                    aria-invalid={!!errors.expiryDate}
                                    className={errors.expiryDate ? "border-destructive" : ""}
                                  />
                                  {errors.expiryDate && (
                                    <p className="text-sm text-destructive" role="alert">
                                      {errors.expiryDate}
                                    </p>
                                  )}
                                </div>

                                <div className="space-y-2">
                                  <Label htmlFor="cvc">CVC *</Label>
                                  <Input
                                    id="cvc"
                                    placeholder="123"
                                    value={formData.cvc}
                                    onChange={(e) => handleInputChange("cvc", e.target.value)}
                                    aria-required="true"
                                    aria-invalid={!!errors.cvc}
                                    className={errors.cvc ? "border-destructive" : ""}
                                  />
                                  {errors.cvc && (
                                    <p className="text-sm text-destructive" role="alert">
                                      {errors.cvc}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Save Info Checkbox */}
                        <div className="flex items-center space-x-2 pb-4">
                          <Checkbox
                            id="saveInfo"
                            checked={formData.saveInfo}
                            onCheckedChange={(checked) => 
                              handleInputChange("saveInfo", String(checked))
                            }
                          />
                          <Label htmlFor="saveInfo" className="text-sm cursor-pointer">
                            Save this information for next time
                          </Label>
                        </div>
                      </div>
                    </ScrollArea>

                    {/* Submit Button - Fixed at bottom */}
                    <div className="flex-shrink-0 p-4 lg:p-6 pt-4 border-t border-border bg-card">
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={onClose}
                          className="flex-1 order-2 sm:order-1"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 order-1 sm:order-2"
                        >
                          {isSubmitting ? "Processing..." : `Complete Order • $${total.toFixed(2)}`}
                        </Button>
                      </div>
                    </div>
                  </form>
                </div>
              </>
            ) : (
              /* Confirmation View */
              <div className="flex flex-col items-center justify-center h-full text-center space-y-6 p-6">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                
                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-semibold">Order Confirmed!</h2>
                  <p className="text-muted-foreground">
                    Your order has been successfully placed.
                  </p>
                  <p className="text-sm font-medium">
                    Order Reference: <span className="font-mono">{orderReference}</span>
                  </p>
                </div>

                <div className="text-sm text-muted-foreground max-w-md">
                  <p>
                    A confirmation email has been sent to <strong>{formData.email}</strong>.
                    You'll receive tracking information once your order ships.
                  </p>
                </div>

                <Button onClick={onClose} className="mt-8">
                  Continue Shopping
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}