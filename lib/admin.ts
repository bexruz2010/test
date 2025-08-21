import { authService, type User } from "./auth"
import { mockProducts, type Product } from "./products"

export interface Order {
  id: string
  userId: string
  userEmail: string
  userName: string
  items: Array<{
    productId: string
    productName: string
    quantity: number
    price: number
  }>
  subtotal: number
  tax: number
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  createdAt: string
  updatedAt: string
}

export interface AdminStats {
  totalUsers: number
  totalProducts: number
  totalOrders: number
  totalRevenue: number
  recentOrders: Order[]
  topProducts: Array<{
    product: Product
    sales: number
  }>
}

// Mock orders data
const mockOrders: Order[] = [
  {
    id: "ORD-001",
    userId: "user-1",
    userEmail: "john@example.com",
    userName: "John Doe",
    items: [
      {
        productId: "1",
        productName: "Business Analytics Pro",
        quantity: 1,
        price: 299,
      },
    ],
    subtotal: 299,
    tax: 23.92,
    total: 322.92,
    status: "delivered",
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: "ORD-002",
    userId: "user-2",
    userEmail: "sarah@example.com",
    userName: "Sarah Smith",
    items: [
      {
        productId: "2",
        productName: "E-commerce Website Package",
        quantity: 1,
        price: 1299,
      },
      {
        productId: "3",
        productName: "Digital Marketing Strategy",
        quantity: 1,
        price: 799,
      },
    ],
    subtotal: 2098,
    tax: 167.84,
    total: 2265.84,
    status: "processing",
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: "ORD-003",
    userId: "user-3",
    userEmail: "mike@example.com",
    userName: "Mike Johnson",
    items: [
      {
        productId: "4",
        productName: "Mobile App Development",
        quantity: 1,
        price: 2499,
      },
    ],
    subtotal: 2499,
    tax: 199.92,
    total: 2698.92,
    status: "shipped",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
]

export const adminService = {
  // Check if user is admin
  isAdmin(user: User | null): boolean {
    return user?.role === "admin"
  },

  // Get admin dashboard stats
  getAdminStats(): AdminStats {
    const users = authService.getUsers()
    const orders = this.getOrders()

    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
    const recentOrders = orders
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)

    // Calculate top products by sales
    const productSales = new Map<string, number>()
    orders.forEach((order) => {
      order.items.forEach((item) => {
        const current = productSales.get(item.productId) || 0
        productSales.set(item.productId, current + item.quantity)
      })
    })

    const topProducts = Array.from(productSales.entries())
      .map(([productId, sales]) => ({
        product: mockProducts.find((p) => p.id === productId)!,
        sales,
      }))
      .filter((item) => item.product)
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 5)

    return {
      totalUsers: users.length,
      totalProducts: mockProducts.length,
      totalOrders: orders.length,
      totalRevenue,
      recentOrders,
      topProducts,
    }
  },

  // User management
  getUsers(): User[] {
    return authService.getUsers()
  },

  deleteUser(userId: string): boolean {
    const users = authService.getUsers()
    const filteredUsers = users.filter((u) => u.id !== userId)
    authService.saveUsers(filteredUsers)
    return true
  },

  updateUserRole(userId: string, role: "user" | "admin"): boolean {
    const users = authService.getUsers()
    const userIndex = users.findIndex((u) => u.id === userId)
    if (userIndex !== -1) {
      users[userIndex].role = role
      authService.saveUsers(users)
      return true
    }
    return false
  },

  // Order management
  getOrders(): Order[] {
    // In a real app, this would fetch from a database
    return mockOrders
  },

  updateOrderStatus(orderId: string, status: Order["status"]): boolean {
    const orderIndex = mockOrders.findIndex((o) => o.id === orderId)
    if (orderIndex !== -1) {
      mockOrders[orderIndex].status = status
      mockOrders[orderIndex].updatedAt = new Date().toISOString()
      return true
    }
    return false
  },

  // Product management (extends existing product service)
  addProduct(product: Omit<Product, "id">): Product {
    const newProduct: Product = {
      ...product,
      id: `product-${Date.now()}`,
    }
    mockProducts.push(newProduct)
    return newProduct
  },

  updateProduct(productId: string, updates: Partial<Product>): boolean {
    const productIndex = mockProducts.findIndex((p) => p.id === productId)
    if (productIndex !== -1) {
      mockProducts[productIndex] = { ...mockProducts[productIndex], ...updates }
      return true
    }
    return false
  },

  deleteProduct(productId: string): boolean {
    const productIndex = mockProducts.findIndex((p) => p.id === productId)
    if (productIndex !== -1) {
      mockProducts.splice(productIndex, 1)
      return true
    }
    return false
  },
}
