import {
  IS_DEMO,
  DEMO_USER,
  DEMO_PROJECTS,
  DEMO_RESOURCES,
  DEMO_CSV_FILES,
  DEMO_MEMBERS,
  DEMO_SUBSCRIPTION,
  DEMO_INVOICES,
  DEMO_TENANT,
} from "./demo-data"
import api from "./axios"

export const authService = {
  async login(username, password) {
    if (IS_DEMO) {
      return this.demoLogin()
    }
    const response = await api.post("/users/login/", { username, password })
    if (response.data.success) {

      const { access } = response.data.data // Token is at response.data.data.access
      // console.log("Login successful, token:", access)
      localStorage.setItem("token", access)

      // Fetch user details separately
      try {
        const userResponse = await api.get("/users/self/", {
          headers: {
            Authorization: `Bearer ${access}`,
          },
        })

        if (userResponse.data.success) {
          const user = userResponse.data.data
          localStorage.setItem("user", JSON.stringify(user))
          return { token: access, user }
        }
      } catch (error) {
        console.error("Failed to fetch user details:", error)
        // Still return token even if user fetch fails
        return { token: access, user: null }
      }
    }
    throw new Error(response.data.message)
  },

  // Demo-only: instant login with dummy data
  demoLogin() {
    localStorage.setItem("token", "demo-token")
    localStorage.setItem("user", JSON.stringify(DEMO_USER))
    return { token: "demo-token", user: DEMO_USER }
  },

  async signup(userData) {
    if (IS_DEMO) {
      // In demo mode signup is a no-op; just return success
      return { success: true }
    }
    const response = await api.post("/users/sign-up/", userData)
    if (response.data.success) {
      return response.data.data
    }
    throw new Error(response.data.message)
  },

  async getCurrentUser() {
    if (IS_DEMO) {
      const stored = localStorage.getItem("user")
      const user = stored ? JSON.parse(stored) : DEMO_USER
      localStorage.setItem("user", JSON.stringify(user))
      return user
    }
    const response = await api.get("/users/self/")
    if (response.data.success) {
      const user = response.data.data
      localStorage.setItem("user", JSON.stringify(user))
      return user
    }
    throw new Error(response.data.message)
  },

  async updateProfile(userData) {
    if (IS_DEMO) {
      const stored = localStorage.getItem("user")
      const current = stored ? JSON.parse(stored) : DEMO_USER
      const updated = { ...current, ...userData }
      localStorage.setItem("user", JSON.stringify(updated))
      return updated
    }
    const response = await api.patch("/users/self/", userData)
    if (response.data.success) {
      const updatedUser = response.data.data
      localStorage.setItem("user", JSON.stringify(updatedUser))
      return updatedUser
    }
    throw new Error(response.data.message)
  },

  logout() {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    window.location.href = "/login"
  },

  getUser() {
    const user = localStorage.getItem("user")
    return user ? JSON.parse(user) : null
  },

  isAuthenticated() {
    const token = localStorage.getItem("token")
    return !!token
  },

  // Add method to refresh user data
  async refreshUserData() {
    try {
      const user = await this.getCurrentUser()
      return user
    } catch (error) {
      console.error("Failed to refresh user data:", error)
      return null
    }
  },
}
