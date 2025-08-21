"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { type User, type AuthState, authService } from "@/lib/auth"

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  updateProfile: (updates: Partial<Pick<User, "name" | "email">>) => Promise<{ success: boolean; error?: string }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
  })

  useEffect(() => {
    // Check for existing user on mount
    const user = authService.getCurrentUser()
    setAuthState({ user, isLoading: false })
  }, [])

  const login = async (email: string, password: string) => {
    setAuthState((prev) => ({ ...prev, isLoading: true }))

    const { user, error } = await authService.login(email, password)

    if (user) {
      setAuthState({ user, isLoading: false })
      return { success: true }
    } else {
      setAuthState({ user: null, isLoading: false })
      return { success: false, error: error || "Login failed" }
    }
  }

  const register = async (email: string, password: string, name: string) => {
    setAuthState((prev) => ({ ...prev, isLoading: true }))

    const { user, error } = await authService.register(email, password, name)

    if (user) {
      setAuthState({ user, isLoading: false })
      return { success: true }
    } else {
      setAuthState({ user: null, isLoading: false })
      return { success: false, error: error || "Registration failed" }
    }
  }

  const logout = () => {
    authService.logout()
    setAuthState({ user: null, isLoading: false })
  }

  const updateProfile = async (updates: Partial<Pick<User, "name" | "email">>) => {
    if (!authState.user) return { success: false, error: "No user logged in" }

    const { user, error } = await authService.updateProfile(authState.user.id, updates)

    if (user) {
      setAuthState((prev) => ({ ...prev, user }))
      return { success: true }
    } else {
      return { success: false, error: error || "Update failed" }
    }
  }

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
