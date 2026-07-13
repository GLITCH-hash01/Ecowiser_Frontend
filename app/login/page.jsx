"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { toast } from "react-toastify"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Loader2, Zap } from "lucide-react"
import { authService } from "@/lib/auth"
import { IS_DEMO } from "@/lib/demo-data"

export default function LoginPage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })
  const [loading, setLoading] = useState(false)
  const [demoLoading, setDemoLoading] = useState(false)
  const router = useRouter()

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleDemoLogin = async () => {
    setDemoLoading(true)
    await new Promise((r) => setTimeout(r, 600)) // brief visual delay
    authService.demoLogin()
    toast.success("🎉 Demo mode active! Exploring Ecowiser with sample data.", {
      autoClose: 4000,
    })
    router.push("/dashboard")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (IS_DEMO) {
      // In demo mode any login attempt goes straight to demo
      setDemoLoading(true)
      await new Promise((r) => setTimeout(r, 600))
      authService.demoLogin()
      toast.success("🎉 Demo mode active! Exploring Ecowiser with sample data.", {
        autoClose: 4000,
      })
      router.push("/dashboard")
      return
    }

    setLoading(true)
    try {
      await authService.login(formData.username, formData.password)
      toast.success("Login successful!")
      router.push("/dashboard")
    } catch (error) {
      toast.error(error.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Building2 className="h-8 w-8 text-green-600" />
            <span className="text-2xl font-bold">Ecowiser</span>
          </div>
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>Sign in to your account to continue</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">

          {/* ── Demo CTA ──────────────────────────────────────────── */}
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-center space-y-2">
            <p className="text-sm font-semibold text-amber-800">✨ Exploring Ecowiser?</p>
            <p className="text-xs text-amber-700">Jump straight in with our interactive demo — no account needed.</p>
            <Button
              id="demo-login-btn"
              type="button"
              onClick={handleDemoLogin}
              disabled={demoLoading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white"
            >
              {demoLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Zap className="mr-2 h-4 w-4" />
              )}
              Enter Demo
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground">or sign in</span>
            </div>
          </div>

          {/* ── Login form ────────────────────────────────────────── */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                type="text"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading || demoLoading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign In
            </Button>
          </form>

          <div className="mt-4 text-center text-sm">
            <span className="text-muted-foreground">Don&apos;t have an account? </span>
            <Link href="/signup" className="text-green-600 hover:underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
