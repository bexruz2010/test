export interface User {
  id: string
  email: string
  name: string
  role: "user" | "admin"
  createdAt: string
}

export interface AuthState {
  user: User | null
  isLoading: boolean
}

// Mock user storage using localStorage
const USERS_KEY = "app_users"
const CURRENT_USER_KEY = "current_user"

export const authService = {
  // Get all users from localStorage
  getUsers(): User[] {
    if (typeof window === "undefined") return []
    const users = localStorage.getItem(USERS_KEY)
    return users ? JSON.parse(users) : []
  },

  // Save users to localStorage
  saveUsers(users: User[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  },

  // Register new user
  async register(email: string, password: string, name: string): Promise<{ user: User | null; error: string | null }> {
    const users = this.getUsers()

    // Check if user already exists
    if (users.find((u) => u.email === email)) {
      return { user: null, error: "User already exists with this email" }
    }

    // Create new user
    const newUser: User = {
      id: crypto.randomUUID(),
      email,
      name,
      role: "user",
      createdAt: new Date().toISOString(),
    }

    // Save password separately (in real app, this would be hashed)
    const passwords = JSON.parse(localStorage.getItem("app_passwords") || "{}")
    passwords[email] = password
    localStorage.setItem("app_passwords", JSON.stringify(passwords))

    // Save user
    users.push(newUser)
    this.saveUsers(users)

    return { user: newUser, error: null }
  },

  // Login user
  async login(email: string, password: string): Promise<{ user: User | null; error: string | null }> {
    const users = this.getUsers()
    const user = users.find((u) => u.email === email)

    if (!user) {
      return { user: null, error: "User not found" }
    }

    // Check password
    const passwords = JSON.parse(localStorage.getItem("app_passwords") || "{}")
    if (passwords[email] !== password) {
      return { user: null, error: "Invalid password" }
    }

    // Set current user
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
    return { user, error: null }
  },

  // Get current user
  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null
    const user = localStorage.getItem(CURRENT_USER_KEY)
    return user ? JSON.parse(user) : null
  },

  // Logout
  logout(): void {
    if (typeof window === "undefined") return
    localStorage.removeItem(CURRENT_USER_KEY)
  },

  // Update user profile
  async updateProfile(
    userId: string,
    updates: Partial<Pick<User, "name" | "email">>,
  ): Promise<{ user: User | null; error: string | null }> {
    const users = this.getUsers()
    const userIndex = users.findIndex((u) => u.id === userId)

    if (userIndex === -1) {
      return { user: null, error: "User not found" }
    }

    // Update user
    users[userIndex] = { ...users[userIndex], ...updates }
    this.saveUsers(users)

    // Update current user if it's the same user
    const currentUser = this.getCurrentUser()
    if (currentUser && currentUser.id === userId) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(users[userIndex]))
    }

    return { user: users[userIndex], error: null }
  },
}
