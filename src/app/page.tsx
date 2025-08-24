"use client"

import { useState, useEffect } from "react"
import { Toaster } from "sonner"
import Header from "@/components/Header"
import HeroBanner from "@/components/HeroBanner"
import ProductShowcase from "@/components/ProductShowcase"
import ShoppingCart from "@/components/ShoppingCart"
import CheckoutForm from "@/components/CheckoutForm"
import Footer from "@/components/Footer"

interface Product {
  id: string
  title: string
  price: number
  images: string[]
  category: string
  tags?: string[]
  excerpt?: string
  alt?: string
}

interface CartItem {
  id: string
  title: string
  price: number
  qty: number
  image: string
  alt: string
}

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Sample products data with real generated images
  const products: Product[] = [
    {
      id: "1",
      title: "Air Max 270 Premium",
      price: 169.99,
      images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/d206f4ce-7d62-4daf-af6d-26728107a593/generated_images/nike-air-max-270-premium-sneakers-in-bla-fffe90a3-20250824054936.jpg"],
      category: "Shoes",
      tags: ["running", "lifestyle"],
      excerpt: "Ultimate comfort meets street style",
      alt: "Nike Air Max 270 Premium sneakers in black and white"
    },
    {
      id: "2",
      title: "Dri-FIT Training Shirt",
      price: 34.99,
      images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/d206f4ce-7d62-4daf-af6d-26728107a593/generated_images/nike-dri-fit-training-shirt-in-navy-blue-6c0d859a-20250824054945.jpg"],
      category: "Apparel",
      tags: ["training", "moisture-wicking"],
      excerpt: "Stay dry during intense workouts",
      alt: "Nike Dri-FIT training shirt in navy blue"
    },
    {
      id: "3",
      title: "Elite Sports Backpack",
      price: 89.99,
      images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/d206f4ce-7d62-4daf-af6d-26728107a593/generated_images/nike-elite-sports-backpack-in-black-with-7e7929d4-20250824054954.jpg"],
      category: "Accessories",
      tags: ["storage", "durable"],
      excerpt: "Organize your gear with style",
      alt: "Nike Elite sports backpack in black with orange accents"
    },
    {
      id: "4",
      title: "React Infinity Run",
      price: 159.99,
      images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/d206f4ce-7d62-4daf-af6d-26728107a593/generated_images/nike-react-infinity-run-sneakers-in-whit-7128a8e8-20250824055003.jpg"],
      category: "shoes",
      tags: ["running", "comfort"],
      excerpt: "Engineered for endless miles",
      alt: "Nike React Infinity Run sneakers in white and blue"
    },
    {
      id: "5",
      title: "Pro Compression Shorts",
      price: 44.99,
      images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/d206f4ce-7d62-4daf-af6d-26728107a593/generated_images/nike-pro-compression-shorts-in-black%2c--3dee8a94-20250824055012.jpg"],
      category: "Apparel",
      tags: ["compression", "performance"],
      excerpt: "Maximum support for peak performance",
      alt: "Nike Pro compression shorts in black"
    },
    {
      id: "6",
      title: "Heritage Wristband Set",
      price: 19.99,
      images: ["https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/d206f4ce-7d62-4daf-af6d-26728107a593/generated_images/nike-heritage-wristband-set-in-white-and-c919fbf5-20250824055021.jpg"],
      category: "Accessories", 
      tags: ["classic", "sweat-wicking"],
      excerpt: "Classic style meets modern performance",
      alt: "Nike Heritage wristband set in white and red"
    }
  ]

  // Hero banner data with real generated images
  const heroImages = [
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/d206f4ce-7d62-4daf-af6d-26728107a593/generated_images/nike-athlete-in-motion-wearing-latest-pe-2973bf81-20250824055033.jpg",
      alt: "Nike athlete in motion wearing latest performance gear",
      caption: "New Performance Collection - Engineered for Champions"
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/d206f4ce-7d62-4daf-af6d-26728107a593/generated_images/close-up-of-nike-air-technology-in-premi-7369853e-20250824055043.jpg", 
      alt: "Close-up of Nike Air technology in premium sneaker",
      caption: "Revolutionary Air Technology - Feel the Innovation"
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/d206f4ce-7d62-4daf-af6d-26728107a593/generated_images/nike-sustainable-materials-showcase-disp-28ea7685-20250824055052.jpg",
      alt: "Nike sustainable materials showcase display",
      caption: "Move to Zero - Our Commitment to Sustainability"
    }
  ]

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + quantity }
            : item
        )
      } else {
        return [...prevItems, {
          id: product.id,
          title: product.title,
          price: product.price,
          qty: quantity,
          image: product.images[0] || "/api/placeholder/300/300",
          alt: product.alt || product.title
        }]
      }
    })
  }

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId)
      return
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, qty: newQty } : item
      )
    )
  }

  const handleRemoveItem = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId))
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleOpenCart = () => {
    setIsCartOpen(true)
  }

  const handleCloseCart = () => {
    setIsCartOpen(false)
  }

  const handleProceedToCheckout = () => {
    setIsCheckoutOpen(true)
  }

  const handleCheckoutSubmit = (orderData: any) => {
    console.log("Order submitted:", orderData)
    setCartItems([])
    setIsCheckoutOpen(false)
  }

  const handlePrimaryCTA = () => {
    const productsSection = document.querySelector('[data-section="products"]')
    productsSection?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSecondaryCTA = () => {
    window.open('/technology', '_blank')
  }

  useEffect(() => {
    document.title = "Nike - Just Do It | Performance & Style"
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Global Layout Container */}
      <div className="w-full max-w-[2000px] mx-auto">
        
        {/* Header */}
        <Header
          cartCount={cartCount}
          onOpenCart={handleOpenCart}
          onSearch={handleSearch}
          logoAlt="Nike - Just Do It"
        />

        <main>
          {/* Hero Banner Section */}
          <section className="w-full">
            <HeroBanner
              heroImages={heroImages}
              headline="Just Do It"
              subtitle="Discover the latest collection of premium athletic wear and footwear designed for champions who never settle."
              onPrimaryCTA={handlePrimaryCTA}
              onSecondaryCTA={handleSecondaryCTA}
              featuredCampaign={{
                title: "New Tech Collection",
                onClick: () => console.log("Featured campaign clicked")
              }}
            />
          </section>

          {/* Two-column layout for larger screens */}
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:px-6 lg:py-12">
            
            {/* Left column - Featured content (hidden on mobile, shown on lg+) */}
            <div className="hidden lg:block lg:col-span-4 space-y-8">
              <div className="bg-card rounded-lg p-6 border border-border">
                <h3 className="font-display text-xl font-semibold mb-4">Innovation Lab</h3>
                <p className="text-muted-foreground mb-4">
                  Explore cutting-edge materials and technologies that power our latest designs.
                </p>
                <button className="text-primary hover:underline text-sm font-medium">
                  Learn More →
                </button>
              </div>
              
              <div className="bg-card rounded-lg p-6 border border-border">
                <h3 className="font-display text-xl font-semibold mb-4">Athlete Stories</h3>
                <p className="text-muted-foreground mb-4">
                  Get inspired by the journeys of athletes who embody the "Just Do It" spirit.
                </p>
                <button className="text-primary hover:underline text-sm font-medium">
                  Read Stories →
                </button>
              </div>
            </div>

            {/* Right column - Product showcase */}
            <div className="lg:col-span-8">
              <section data-section="products" className="px-6 py-12">
                <div className="mb-8">
                  <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">
                    Featured Products
                  </h2>
                  <p className="text-muted-foreground text-lg">
                    Discover our curated selection of performance gear
                  </p>
                </div>
                
                <ProductShowcase
                  products={products}
                  onAddToCart={handleAddToCart}
                  initialCategory="All"
                  onProductClick={(product) => console.log("Product clicked:", product)}
                />
              </section>
            </div>
          </div>
        </main>

        {/* Footer */}
        <Footer
          onSubscribe={(email) => console.log("Newsletter subscription:", email)}
          variant="dark"
        />
      </div>

      {/* Shopping Cart Overlay */}
      <ShoppingCart
        open={isCartOpen}
        cartItems={cartItems}
        onClose={handleCloseCart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
        onShopNew={handlePrimaryCTA}
        taxRate={0.08}
      />

      {/* Checkout Form Modal */}
      <CheckoutForm
        open={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onSubmit={handleCheckoutSubmit}
        defaultValues={{
          items: cartItems.map(item => ({
            id: item.id,
            name: item.title,
            price: item.price,
            quantity: item.qty,
            image: item.image
          }))
        }}
      />

      {/* Toast Notifications */}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'hsl(var(--card))',
            color: 'hsl(var(--card-foreground))',
            border: '1px solid hsl(var(--border))'
          }
        }}
      />
    </div>
  )
}