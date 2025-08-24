"use client"

import { useState, useMemo } from 'react'
import { Search, Plus, Check, ChevronDown } from 'lucide-react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'motion/react'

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

interface ProductShowcaseProps {
  products: Product[]
  onAddToCart: (product: Product, quantity: number) => void
  initialCategory?: string
  onProductClick?: (product: Product) => void
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest'

const categories = ['All', 'Shoes', 'Apparel', 'Accessories']

const sortOptions = [
  { value: 'featured' as const, label: 'Featured' },
  { value: 'price-asc' as const, label: 'Price ↑' },
  { value: 'price-desc' as const, label: 'Price ↓' },
  { value: 'newest' as const, label: 'New' }
]

export default function ProductShowcase({
  products,
  onAddToCart,
  initialCategory = 'All',
  onProductClick
}: ProductShowcaseProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [addingToCart, setAddingToCart] = useState<string | null>(null)
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    }

    // Sort products
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'newest':
          return b.id.localeCompare(a.id)
        case 'featured':
        default:
          return 0
      }
    })

    return sorted
  }, [products, searchTerm, selectedCategory, sortBy])

  const handleAddToCart = async (product: Product, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (addingToCart === product.id) return

    setAddingToCart(product.id)
    
    try {
      await onAddToCart(product, 1)
      toast(`Added ${product.title} to cart`)
      
      // Keep the checkmark visible briefly
      setTimeout(() => {
        setAddingToCart(null)
      }, 1000)
    } catch (error) {
      setAddingToCart(null)
      toast.error('Failed to add item to cart')
    }
  }

  const handleProductClick = (product: Product) => {
    if (onProductClick) {
      onProductClick(product)
    }
  }

  return (
    <div className="w-full bg-background">
      {/* Filter Bar */}
      <div className="mb-8 space-y-4">
        {/* Search and Sort Row */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
          </div>
          
          <div className="relative">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-md text-sm font-medium hover:bg-secondary transition-colors"
            >
              {sortOptions.find(opt => opt.value === sortBy)?.label}
              <ChevronDown className={`w-4 h-4 transition-transform ${showSortDropdown ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {showSortDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-full mt-1 bg-card border border-border rounded-md shadow-lg z-10 min-w-[140px]"
                >
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortBy(option.value)
                        setShowSortDropdown(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-secondary transition-colors first:rounded-t-md last:rounded-b-md ${
                        sortBy === option.value ? 'bg-secondary font-medium' : ''
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-accent'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p className="text-sm text-muted-foreground">
          {filteredAndSortedProducts.length} product{filteredAndSortedProducts.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredAndSortedProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group cursor-pointer"
              onClick={() => handleProductClick(product)}
            >
              <div className="bg-card rounded-lg border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                {/* Product Image */}
                <div className="relative aspect-square bg-secondary overflow-hidden">
                  <img
                    src={product.images[0] || '/api/placeholder/300/300'}
                    alt={product.alt || product.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Quick Add Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        disabled={addingToCart === product.id}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
                        aria-label={`Add ${product.title} to cart`}
                      >
                        {addingToCart === product.id ? (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex items-center gap-2"
                          >
                            <Check className="w-4 h-4" />
                            Added
                          </motion.div>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            Quick Add
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Added Confirmation Overlay */}
                  <AnimatePresence>
                    {addingToCart === product.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 bg-success/20 flex items-center justify-center"
                      >
                        <div className="bg-success text-success-soft p-3 rounded-full">
                          <Check className="w-6 h-6" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="font-medium text-card-foreground mb-1 line-clamp-2">
                    {product.title}
                  </h3>
                  {product.excerpt && (
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                      {product.excerpt}
                    </p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-card-foreground">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-xs text-muted-foreground capitalize">
                      {product.category}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {filteredAndSortedProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No products found matching your criteria.</p>
          <button
            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('All')
              setSortBy('featured')
            }}
            className="text-primary hover:underline text-sm font-medium"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  )
}