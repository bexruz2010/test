export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  image: string
  images: string[]
  features: string[]
  inStock: boolean
  rating: number
  reviews: number
  tags: string[]
}

export interface CartItem {
  product: Product
  quantity: number
}

export const categories = [
  "All Products",
  "Software Solutions",
  "Consulting Services",
  "Digital Marketing",
  "Web Development",
  "Mobile Apps",
  "Cloud Services",
]

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Business Analytics Pro",
    description:
      "Comprehensive business analytics platform with real-time reporting, data visualization, and predictive insights to drive your business forward.",
    price: 299,
    originalPrice: 399,
    category: "Software Solutions",
    image: "/placeholder-uk5vw.png",
    images: ["/placeholder-uk5vw.png", "/data-visualization-charts-graphs.png", "/placeholder-zouyb.png"],
    features: [
      "Real-time data processing",
      "Advanced visualization tools",
      "Predictive analytics",
      "Custom reporting",
      "API integrations",
      "24/7 support",
    ],
    inStock: true,
    rating: 4.8,
    reviews: 124,
    tags: ["analytics", "reporting", "business intelligence"],
  },
  {
    id: "2",
    name: "E-commerce Website Package",
    description:
      "Complete e-commerce solution with modern design, payment integration, inventory management, and mobile optimization.",
    price: 1299,
    originalPrice: 1599,
    category: "Web Development",
    image: "/modern-ecommerce-website.png",
    images: ["/modern-ecommerce-website.png", "/online-shopping-cart.png", "/mobile-ecommerce-app.png"],
    features: [
      "Responsive design",
      "Payment gateway integration",
      "Inventory management",
      "SEO optimization",
      "Admin dashboard",
      "Mobile app included",
    ],
    inStock: true,
    rating: 4.9,
    reviews: 89,
    tags: ["ecommerce", "website", "online store"],
  },
  {
    id: "3",
    name: "Digital Marketing Strategy",
    description:
      "Comprehensive digital marketing consultation and strategy development to boost your online presence and drive conversions.",
    price: 799,
    category: "Digital Marketing",
    image: "/digital-marketing-strategy.png",
    images: ["/digital-marketing-strategy.png", "/social-media-campaign.png", "/seo-optimization-tools.png"],
    features: [
      "Market analysis",
      "SEO strategy",
      "Social media planning",
      "Content calendar",
      "Performance tracking",
      "Monthly consultations",
    ],
    inStock: true,
    rating: 4.7,
    reviews: 156,
    tags: ["marketing", "seo", "social media"],
  },
  {
    id: "4",
    name: "Mobile App Development",
    description:
      "Custom mobile application development for iOS and Android with modern UI/UX design and robust backend integration.",
    price: 2499,
    originalPrice: 2999,
    category: "Mobile Apps",
    image: "assets/images/projects/project-3.png",
    images: ["assets/images/projects/project-3.png", "/ios-android-app-design.png", "/mobile-app-ui.png"],
    features: [
      "Cross-platform development",
      "Native performance",
      "Push notifications",
      "Offline functionality",
      "App store submission",
      "6 months support",
    ],
    inStock: true,
    rating: 4.9,
    reviews: 67,
    tags: ["mobile", "app", "ios", "android"],
  },
  {
    id: "5",
    name: "Cloud Infrastructure Setup",
    description:
      "Professional cloud infrastructure setup and management with scalability, security, and cost optimization.",
    price: 1599,
    category: "Cloud Services",
    image: "/placeholder-6102c.png",
    images: ["/placeholder-6102c.png", "/cloud-computing-network.png", "/server-management-dashboard.png"],
    features: [
      "Multi-cloud setup",
      "Auto-scaling",
      "Security hardening",
      "Monitoring & alerts",
      "Backup solutions",
      "24/7 monitoring",
    ],
    inStock: true,
    rating: 4.8,
    reviews: 92,
    tags: ["cloud", "infrastructure", "servers"],
  },
  {
    id: "6",
    name: "Business Consulting Package",
    description:
      "Strategic business consulting to optimize operations, improve efficiency, and accelerate growth with expert guidance.",
    price: 999,
    category: "Consulting Services",
    image: "/business-consulting-meeting.png",
    images: ["/business-consulting-meeting.png", "/business-strategy-planning.png", "/placeholder-1m62n.png"],
    features: [
      "Business analysis",
      "Process optimization",
      "Growth strategies",
      "Market research",
      "Implementation support",
      "Quarterly reviews",
    ],
    inStock: true,
    rating: 4.6,
    reviews: 203,
    tags: ["consulting", "business", "strategy"],
  },
]

// Cart management functions
export const cartService = {
  getCart(): CartItem[] {
    if (typeof window === "undefined") return []
    const cart = localStorage.getItem("shopping_cart")
    return cart ? JSON.parse(cart) : []
  },

  saveCart(cart: CartItem[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem("shopping_cart", JSON.stringify(cart))
  },

  addToCart(product: Product, quantity = 1): void {
    const cart = this.getCart()
    const existingItem = cart.find((item) => item.product.id === product.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.push({ product, quantity })
    }

    this.saveCart(cart)
  },

  removeFromCart(productId: string): void {
    const cart = this.getCart()
    const updatedCart = cart.filter((item) => item.product.id !== productId)
    this.saveCart(updatedCart)
  },

  updateQuantity(productId: string, quantity: number): void {
    const cart = this.getCart()
    const item = cart.find((item) => item.product.id === productId)

    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId)
      } else {
        item.quantity = quantity
        this.saveCart(cart)
      }
    }
  },

  clearCart(): void {
    if (typeof window === "undefined") return
    localStorage.removeItem("shopping_cart")
  },

  getCartTotal(): number {
    const cart = this.getCart()
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0)
  },

  getCartItemCount(): number {
    const cart = this.getCart()
    return cart.reduce((total, item) => total + item.quantity, 0)
  },
}
