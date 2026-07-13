import axios from "axios"
import { toast } from "react-toastify"
import {
  IS_DEMO,
  DEMO_PROJECTS,
  DEMO_RESOURCES,
  DEMO_CSV_FILES,
  DEMO_MEMBERS,
  DEMO_SUBSCRIPTION,
  DEMO_INVOICES,
  DEMO_TENANT,
  DEMO_USER,
} from "./demo-data"

// ---------------------------------------------------------------------------
// Helper to build a mock Axios-like response
// ---------------------------------------------------------------------------
function mockResponse(data, status = 200) {
  return Promise.resolve({
    data,
    status,
    statusText: "OK",
    headers: {},
    config: {},
  })
}

// ---------------------------------------------------------------------------
// Central demo request handler – matches URL patterns and returns demo data
// ---------------------------------------------------------------------------
function handleDemoRequest(config) {
  const method = (config.method || "get").toLowerCase()
  const url = config.url || ""

  // ── Auth / Users ──────────────────────────────────────────────────────────
  if (url.includes("/users/self/")) {
    if (method === "patch") {
      // Profile update – merge and return updated user
      const stored = typeof window !== "undefined" ? localStorage.getItem("user") : null
      const current = stored ? JSON.parse(stored) : DEMO_USER
      const body = config.data ? (typeof config.data === "string" ? JSON.parse(config.data) : config.data) : {}
      const updated = { ...current, ...body }
      if (typeof window !== "undefined") localStorage.setItem("user", JSON.stringify(updated))
      return mockResponse({ success: true, data: updated })
    }
    return mockResponse({ success: true, data: DEMO_USER })
  }

  // ── Tenants ───────────────────────────────────────────────────────────────
  if (url.includes("/tenants/manage/")) {
    if (method === "patch") return mockResponse({ success: true, data: DEMO_TENANT })
    if (method === "delete") return mockResponse({ success: true })
    return mockResponse({ success: true, data: DEMO_TENANT })
  }
  if (url.includes("/tenants/create/")) {
    return mockResponse({ success: true, data: DEMO_TENANT })
  }
  if (url.includes("/tenants/members/role/")) {
    return mockResponse({ success: true })
  }
  if (url.includes("/tenants/members/")) {
    if (method === "post") return mockResponse({ success: true })
    if (method === "delete") return mockResponse({ success: true })
    return mockResponse({
      success: true,
      data: DEMO_MEMBERS,
      pagination: { previous: null, next: null },
    })
  }
  if (url.includes("/tenants/generate-usage-report/")) {
    return mockResponse({ success: true })
  }

  // ── Projects ──────────────────────────────────────────────────────────────
  if (url.includes("/projects/create/")) {
    return mockResponse({ success: true, data: DEMO_PROJECTS[0] })
  }

  // Single project  /projects/<id>/
  const singleProjectMatch = url.match(/\/projects\/([^/]+)\/$/)
  if (singleProjectMatch) {
    const projectId = singleProjectMatch[1]
    const project = DEMO_PROJECTS.find((p) => p.id === projectId) || DEMO_PROJECTS[0]
    if (method === "patch") return mockResponse({ success: true, data: { ...project } })
    if (method === "delete") return mockResponse({ success: true })
    return mockResponse({ success: true, data: project })
  }

  // Project list  /projects/?page=n
  if (url.includes("/projects/")) {
    return mockResponse({
      success: true,
      data: DEMO_PROJECTS,
      pagination: { total_pages: 1, current_page: 1 },
    })
  }

  // ── Resources (media) ─────────────────────────────────────────────────────
  if (url.includes("/resources/upload/")) {
    return mockResponse({ success: true, data: {} })
  }
  if (url.includes("/resources/media/visibility/")) {
    return mockResponse({ success: true })
  }

  // Delete single media resource  /resources/media/<id>/
  const singleMediaDeleteMatch = url.match(/\/resources\/media\/([^/]+)\//)
  if (singleMediaDeleteMatch) {
    if (method === "delete") return mockResponse({ success: true })
    // Also handles download – but we skip blob in demo; just return ok
    if (method === "get") {
      // Find which project to pull from
      const resourceId = singleMediaDeleteMatch[1]
      for (const resources of Object.values(DEMO_RESOURCES)) {
        const found = resources.find((r) => r.id === resourceId)
        if (found) return mockResponse({ success: true, data: found })
      }
      return mockResponse({ success: true, data: {} })
    }
    return mockResponse({ success: true })
  }

  // Media list for project  /resources/media/<projectId>/
  if (url.includes("/resources/media/")) {
    const parts = url.split("/resources/media/")
    const projectId = parts[1]?.replace(/\/$/, "") || "proj-001"
    const resources = DEMO_RESOURCES[projectId] || []
    return mockResponse({ success: true, data: resources })
  }

  // CSV upload
  if (url === "/resources/csv/" && method === "post") {
    return mockResponse({ success: true, data: {} })
  }
  // CSV delete  /resources/csv/?id=<id>
  if (url.includes("/resources/csv/") && method === "delete") {
    return mockResponse({ success: true })
  }
  // CSV list  /resources/csv/?project_id=<id>
  if (url.includes("/resources/csv/")) {
    const projectIdMatch = url.match(/project_id=([^&]+)/)
    const projectId = projectIdMatch ? projectIdMatch[1] : "proj-001"
    const csvFiles = DEMO_CSV_FILES[projectId] || []
    return mockResponse({ success: true, data: csvFiles })
  }

  // ── Billing ───────────────────────────────────────────────────────────────
  if (url.includes("/billings/upgrade/")) {
    return mockResponse({ success: true })
  }
  if (url.includes("/billings/subscription/")) {
    return mockResponse({ success: true, data: DEMO_SUBSCRIPTION })
  }
  if (url.includes("/billings/invoices/")) {
    return mockResponse({
      success: true,
      data: DEMO_INVOICES,
      pagination: { total_pages: 1, current_page: 1, previous: null, next: null },
    })
  }

  // Default fallback – return empty success
  return mockResponse({ success: true, data: {} })
}

// ---------------------------------------------------------------------------
// Axios instance
// ---------------------------------------------------------------------------
const api = axios.create({
  baseURL: IS_DEMO ? "https://demo.ecowiser.io" : process.env.NEXT_PUBLIC_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // In demo mode – intercept every request and return mock data immediately
    if (IS_DEMO) {
      // We use a sentinel to signal the response interceptor to skip
      config._demoIntercepted = true
      config.adapter = () => handleDemoRequest(config)
      return config
    }

    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor – only for non-demo mode
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (IS_DEMO) return Promise.reject(error)

    if (error.response?.status === 401) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      window.location.href = "/login"
    }

    // Don't show toast for user fetch errors during login
    if (!error.config?.url?.includes("/users/self/")) {
      const message = error.response?.data?.message || "An error occurred"
      toast.error(message)
    }

    return Promise.reject(error)
  },
)

export default api
