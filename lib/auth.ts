// Mock authentication system
export type UserRole = "admin" | "user" | "specialist"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
}

// Mock user storage (in a real app, this would be in a database)
const users: User[] = [
  { id: "1", name: "Admin User", email: "admin@iln.ao", role: "admin" },
  { id: "2", name: "João Silva", email: "joao@iln.ao", role: "user" },
  { id: "3", name: "Maria Santos", email: "maria@iln.ao", role: "specialist" },
]

export function login(email: string, password: string): User | null {
  // Mock login - in production, verify password hash
  const user = users.find((u) => u.email === email)
  if (user && password === "password123") {
    return user
  }
  return null
}

export function register(name: string, email: string, password: string): User {
  const newUser: User = {
    id: String(users.length + 1),
    name,
    email,
    role: "user",
  }
  users.push(newUser)
  return newUser
}

export function getCurrentUser(): User | null {
  // In a real app, get from session/cookie
  if (typeof window !== "undefined") {
    const userStr = localStorage.getItem("currentUser")
    return userStr ? JSON.parse(userStr) : null
  }
  return null
}

export function setCurrentUser(user: User | null) {
  if (typeof window !== "undefined") {
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user))
    } else {
      localStorage.removeItem("currentUser")
    }
  }
}

export function logout() {
  setCurrentUser(null)
}
